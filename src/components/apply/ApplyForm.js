"use client";

import { useState } from "react";

export default function ApplyForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;

    setIsSubmitting(true);
    setMessage("");
    console.log("submit fired");

    const formData = new FormData(e.currentTarget);

    const payload = {
      fullName: formData.get("fullName"),
      emailAddress: formData.get("emailAddress"),
      mobileNumber: formData.get("mobileNumber"),
      countryOfResidence: formData.get("countryOfResidence"),
      age: formData.get("age"),
      sex: formData.get("sex"),
      bodyWeight: formData.get("bodyWeight"),
      height: formData.get("height"),
      trainingExperience: formData.get("trainingExperience"),
      nutritionApproach: formData.get("nutritionApproach"),
      coachingExperience: formData.get("coachingExperience"),
      mainGoal: formData.get("mainGoal"),
      timeline: formData.get("timeline"),
      biggestStruggle: formData.get("biggestStruggle"),
    };

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const rawResponse = await response.text();
      console.log("raw response:", rawResponse);

      let data = {};

      try {
        data = rawResponse ? JSON.parse(rawResponse) : {};
      } catch {
        data = { error: rawResponse };
      }

      if (!response.ok) {
        setMessage(data.error || "Something went wrong");
        return;
      }

      if (!response.ok) {
        setMessage(data.error || "Something went wrong");
        return;
      }

      setMessage("Application submitted successfully");
      form.reset();
    } catch (error) {
      console.error("Frontend submit error:", error);
      setMessage("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        {/* Basic Information Block */}
        <h3 className="mb-4 text-xl font-medium">Basic Details</h3>
        <label
          htmlFor="fullName"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Full Name
        </label>

        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Enter your full name"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          required
        />

        <label
          htmlFor="emailAddress"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Email Address
        </label>

        <input
          id="emailAddress"
          name="emailAddress"
          type="email"
          placeholder="Enter your email address"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          required
        />

        <label
          htmlFor="mobileNumber"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Mobile Number
        </label>

        <input
          id="mobileNumber"
          name="mobileNumber"
          type="tel"
          placeholder="Enter your mobile number"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          required
        />

        <label
          htmlFor="countryOfResidence"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Country of residence
        </label>

        <input
          id="countryOfResidence"
          name="countryOfResidence"
          type="text"
          placeholder="Enter your country of residence"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          required
        />

        <label
          htmlFor="age"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Age
        </label>

        <input
          id="age"
          name="age"
          type="text"
          placeholder="Enter your age"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        />

        <label
          htmlFor="sex"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Sex
        </label>

        <select
          id="sex"
          name="sex"
          type="text"
          placeholder="Enter your sex"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          required
        >
          <option value="">Select an option</option>
          <option value="">Male</option>
          <option value="">Female</option>
        </select>
      </div>

      {/* Current Position Block */}
      <div>
        <h3 className="mt-4 mb-4 text-xl font-medium">Current Position</h3>
        <label
          htmlFor="bodyWeight"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Current Bodyweight (Kg)
        </label>

        <input
          id="bodyWeight"
          name="bodyWeight"
          type="text"
          placeholder="Enter your current bodyweight"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        />

        <label
          htmlFor="height"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Height (M)
        </label>

        <input
          id="height"
          name="height"
          type="text"
          placeholder="Enter your height"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        />

        <label
          htmlFor="trainingExperience"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Enter your current training experience
        </label>

        <select
          id="trainingExperience"
          name="trainingExperience"
          type="text"
          placeholder="Enter your training experience"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        >
          <option value="">Select your training experience</option>
          <option value="Complete beginner - little to no structured training">
            Complete beginner - little to no structured training
          </option>
          <option value="Beginner - less than 1 year of consistent training">
            Beginner - less than 1 year of consistent training
          </option>
          <option value="Novice - 1 to 2 years of consistent training">
            Novice - 1 to 2 years of consistent training
          </option>
          <option value="Intermediate - 2 to 5 years of consistent training">
            Intermediate - 2 to 5 years of consistent training
          </option>
          <option value="Advanced - 5+ years of serious structured training">
            Advanced - 5+ years of serious structured training
          </option>
          <option value="Competitive athlete - currently competing or preparing to compete">
            Competitive athlete - currently competing or preparing to compete
          </option>
        </select>

        <label
          htmlFor="nutritionApproach"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Enter your current nutrition approach
        </label>

        <input
          id="nutritionApproach"
          name="nutritionApproach"
          type="text"
          placeholder="Enter your current nutrition approach"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        />

        <label
          htmlFor="coachingExperience"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          Have you worked with a coach before?
        </label>

        <select
          id="coachingExperience"
          name="coachingExperience"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        >
          <option value="">Select an option</option>
          <option value="yes-currently">Yes, currently</option>
          <option value="yes-previously">Yes, previously</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Goals Block */}
      <div>
        <h3 className="mt-4 mb-4 text-xl font-medium">Goals</h3>

        <label
          htmlFor="mainGoal"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          What is your main goal?
        </label>

        <select
          id="mainGoal"
          name="mainGoal"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          required
        >
          <option value="">Select your main goal</option>
          <option value="Fat goss">Fat loss</option>
          <option value="Muscle gain">Muscle gain</option>
          <option value="Body recomposition">Body recomposition</option>
          <option value="Competition prep">Competition prep</option>
          <option value="Lifestlye transformation">
            Lifestyle transformation
          </option>
        </select>

        <label
          htmlFor="timeline"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          What is your desired timeline?
        </label>

        <input
          id="timeline"
          name="timeline"
          type="text"
          placeholder="Enter your expected timeline"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        />

        <label
          htmlFor="biggestStruggle"
          className="mt-4 mb-2 block text-sm font-medium text-left"
        >
          What is your biggest struggle currently?
        </label>

        <input
          id="biggestStruggle"
          name="biggestStruggle"
          type="text"
          placeholder="Enter your biggest struggle currently"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-6 rounded-xl bg-red-900 px-6 py-3 font-medium"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </button>
      {message && <p className="mt-4 text-sm text-zinc-300">{message}</p>}
    </form>
  );
}
