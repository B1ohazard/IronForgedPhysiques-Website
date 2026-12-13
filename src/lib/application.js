import { coaches } from "./coaches";

export const applicationSections = [
  {
    title: "Contact details",
    fields: [
      { name: "fullName", label: "Full name", autoComplete: "name", required: true, maxLength: 120 },
      { name: "emailAddress", label: "Email address", type: "email", autoComplete: "email", required: true, maxLength: 254 },
      { name: "mobileNumber", label: "Mobile number", type: "tel", autoComplete: "tel", required: true, maxLength: 40, hint: "Include your country code." },
      { name: "countryOfResidence", label: "Country of residence", autoComplete: "country-name", required: true, maxLength: 100 },
    ],
  },
  {
    title: "Coaching preference",
    fields: [
      {
        name: "coach",
        label: "Who would you like to coach you?",
        options: coaches.map(({ id, name }) => ({ value: id, label: name })),
        required: true,
      },
      {
        name: "mainGoal",
        label: "Goal or package you’re interested in",
        maxLength: 400,
      },
    ],
  },
];

export function validateApplication(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Enter your application details and try again." };
  }

  const application = {};

  for (const { fields } of applicationSections) {
    for (const { name, label, required, options, maxLength } of fields) {
      const rawValue = body[name] ?? "";
      if (typeof rawValue !== "string") {
        return { error: `Enter a valid answer for “${label}”.` };
      }

      const value = rawValue.trim();
      if (required && !value) {
        return { error: `Complete the “${label}” field.` };
      }
      if (value && ((options && !options.some((option) => option.value === value)) || (maxLength && value.length > maxLength))) {
        return { error: `Enter a valid answer for “${label}”.` };
      }
      application[name] = value;
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.emailAddress)) {
    return { error: "Enter a valid email address." };
  }

  return { application };
}
