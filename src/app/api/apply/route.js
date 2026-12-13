import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Resend } from "resend";
import { validateApplication } from "../../../lib/application";
import { coaches } from "../../../lib/coaches";

const maxBodyBytes = 16 * 1024;
const submissionIdPattern = /^(?:[a-f0-9]{32}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i;

function getWorkerEnv() {
  try {
    return getCloudflareContext().env;
  } catch {
    // Plain Next.js development and Node servers read their own environment.
    return undefined;
  }
}

async function readApplication(request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return { error: "Send the application as JSON.", status: 415 };
  }

  if (!request.body) {
    return { error: "Enter your application details and try again.", status: 400 };
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;

      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        return { error: "Your application is too long. Shorten your answers and try again.", status: 413 };
      }
      text += decoder.decode(value, { stream: true });
    }

    return { body: JSON.parse(text + decoder.decode()) };
  } catch {
    return { error: "We couldn’t read your application. Please try again.", status: 400 };
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request) {
  const { body, error, status } = await readApplication(request);
  if (error) {
    return Response.json({ error }, { status });
  }

  const { application, error: validationError } = validateApplication(body);
  if (validationError) {
    return Response.json({ error: validationError }, { status: 400 });
  }

  const env = getWorkerEnv();
  const apiKey = env?.RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "The application form is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const submissionId = request.headers.get("x-application-id");
  const options = submissionIdPattern.test(submissionId ?? "")
    ? { idempotencyKey: `coaching-application/${submissionId}` }
    : undefined;
  const coach = coaches.find(({ id }) => id === application.coach);
  const emailLines = [
    "New coaching application received",
    "",
    `Coach requested: ${coach.name}`,
    `Name: ${application.fullName}`,
    `Email: ${application.emailAddress}`,
    `Mobile: ${application.mobileNumber}`,
    `Country: ${application.countryOfResidence}`,
  ];
  if (application.mainGoal) {
    emailLines.push(`Goal or package: ${application.mainGoal}`);
  }

  try {
    const ip = request.headers.get("cf-connecting-ip");
    if (ip && env?.APPLICATION_RATE_LIMITER) {
      const { success } = await env.APPLICATION_RATE_LIMITER.limit({ key: ip });
      if (!success) {
        return Response.json(
          { error: "Too many recent applications. Wait a minute and try again." },
          { status: 429, headers: { "Retry-After": "60" } },
        );
      }
    }

    const resend = new Resend(apiKey);
    const { error: emailError } = await resend.emails.send({
      from: "Iron Forged Physiques <applications@send.ironforgedphysiques.com>",
      to: [coach.email],
      replyTo: application.emailAddress,
      subject: "New Iron Forged Physiques coaching application",
      text: emailLines.join("\n"),
    }, options);

    if (!emailError) {
      return Response.json({ success: true });
    }
  } catch {
    // Keep applicant data and provider response bodies out of application logs.
  }

  console.error("Coaching application email could not be sent.");
  return Response.json(
    { error: "We couldn’t send your application. Your answers are still here. Please try again." },
    { status: 502 },
  );
}
