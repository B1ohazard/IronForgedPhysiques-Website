import { Resend } from "resend";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function POST(request) {
  try {
    const cloudflareEnv = getCloudflareContext().env;

    console.log("process env has key:", !!process.env.RESEND_API_KEY);
    console.log("cloudflare env keys:", Object.keys(cloudflareEnv || {}));
    console.log("cloudflare env has key:", !!cloudflareEnv?.RESEND_API_KEY);

    const resendApiKey =
      process.env.RESEND_API_KEY || cloudflareEnv?.RESEND_API_KEY;

    if (!resendApiKey) {
      console.error("Missing RESEND_API_KEY at runtime");

      return Response.json(
        { error: "Email service not configured" },
        { status: 500 },
      );
    }

    const resend = new Resend(resendApiKey);

    const body = await request.json();

    console.log("New app received");

    // Retrieve Values
    const {
      fullName,
      emailAddress,
      mobileNumber,
      countryOfResidence,
      age,
      sex,
      bodyWeight,
      height,
      trainingExperience,
      nutritionApproach,
      coachingExperience,
      mainGoal,
      timeline,
      biggestStruggle,
    } = body;

    // Validation
    if (!fullName || !emailAddress || !mobileNumber || !countryOfResidence) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Cleaned Object
    const applicationForm = {
      fullName: fullName.trim(),
      emailAddress: emailAddress.trim().toLowerCase(),
      mobileNumber: mobileNumber?.trim() || "",
      countryOfResidence: countryOfResidence.trim(),
      age: age?.trim() || "",
      sex: sex?.trim(),
      bodyWeight: bodyWeight?.trim() || "",
      height: height?.trim() || "",
      trainingExperience: trainingExperience?.trim(),
      nutritionApproach: nutritionApproach?.trim(),
      coachingExperience: coachingExperience?.trim(),
      mainGoal: mainGoal?.trim(),
      timeline: timeline?.trim(),
      biggestStruggle: biggestStruggle?.trim(),
    };

    console.log("New Application", applicationForm);

    console.log("About to build emailText", applicationForm.fullName);

    const emailText = `
New coaching application received

BASIC DETAILS
Full Name: ${applicationForm.fullName}
Email Address: ${applicationForm.emailAddress}
Mobile Number: ${applicationForm.mobileNumber}
Country of Residence: ${applicationForm.countryOfResidence}
Age: ${applicationForm.age}
Sex: ${applicationForm.sex}

CURRENT POSITION
Bodyweight: ${applicationForm.bodyWeight}
Height: ${applicationForm.height}
Training Experience: ${applicationForm.trainingExperience}
Nutrition Approach: ${applicationForm.nutritionApproach}
Coaching Experience: ${applicationForm.coachingExperience}

GOALS
Main Goal: ${applicationForm.mainGoal}
Timeline: ${applicationForm.timeline}
Biggest Struggle: ${applicationForm.biggestStruggle}
`;

    const { data, error } = await resend.emails.send({
      from: "Iron Forged Physiques <applications@send.ironforgedphysiques.com>",
      to: ["sean@ironforgedphysiques.com", "cay@ironforgedphysiques.com"],
      replyTo: applicationForm.emailAddress,
      subject: `New Coaching Application - ${applicationForm.fullName}`,
      text: emailText,
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json({ error: "Email failed to send" }, { status: 500 });
    }

    console.log("Email sent:", data);

    return Response.json({ success: true });
  } catch (error) {
    console.error("Apply route error:", error);
    return Response.json(
      { error: "Failed to process request" },
      { status: 500 },
    );
  }
}
