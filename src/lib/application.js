const sexOptions = ["Male", "Female"];
const goalOptions = [
  "Fat loss",
  "Muscle gain",
  "Body recomposition",
  "Competition prep",
  "Lifestyle transformation",
];

export const applicationSections = [
  {
    title: "Basic details",
    fields: [
      { name: "fullName", label: "Full name", autoComplete: "name", required: true, maxLength: 120 },
      { name: "emailAddress", label: "Email address", type: "email", autoComplete: "email", required: true, maxLength: 254 },
      { name: "mobileNumber", label: "Mobile number", type: "tel", autoComplete: "tel", required: true, maxLength: 40 },
      { name: "countryOfResidence", label: "Country of residence", autoComplete: "country-name", required: true, maxLength: 100 },
      { name: "age", label: "Age", inputMode: "numeric", maxLength: 10 },
      { name: "sex", label: "Sex", options: sexOptions, required: true },
    ],
  },
  {
    title: "Current position",
    fields: [
      { name: "bodyWeight", label: "Current bodyweight (kg)", inputMode: "decimal", maxLength: 20 },
      { name: "height", label: "Height (m)", inputMode: "decimal", maxLength: 20 },
      {
        name: "trainingExperience",
        label: "What is your current training experience?",
        options: [
          "Complete beginner - little to no structured training",
          "Beginner - less than 1 year of consistent training",
          "Novice - 1 to 2 years of consistent training",
          "Intermediate - 2 to 5 years of consistent training",
          "Advanced - 5+ years of serious structured training",
          "Competitive athlete - currently competing or preparing to compete",
        ],
      },
      { name: "nutritionApproach", label: "What is your current nutrition approach?", multiline: true, maxLength: 1000 },
      {
        name: "coachingExperience",
        label: "Have you worked with a coach before?",
        options: ["Yes, currently", "Yes, previously", "No"],
      },
    ],
  },
  {
    title: "Goals",
    fields: [
      { name: "mainGoal", label: "What is your main goal?", options: goalOptions, required: true },
      { name: "timeline", label: "What is your desired timeline?", maxLength: 160 },
      { name: "biggestStruggle", label: "What is your biggest struggle currently?", multiline: true, maxLength: 1000 },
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
      if (value && ((options && !options.includes(value)) || (maxLength && value.length > maxLength))) {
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
