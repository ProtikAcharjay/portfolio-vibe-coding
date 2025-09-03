"use server";

import { suggestContactFieldsAndPhishingCheck } from "@/ai/flows/suggest-contact-fields-and-phishing-check";

export async function suggestAndCheckFields(fields: string[]) {
  try {
    const result = await suggestContactFieldsAndPhishingCheck({
      userSuppliedFields: fields,
    });
    return result;
  } catch (error) {
    console.error("AI action failed:", error);
    throw new Error("Failed to get suggestions from AI.");
  }
}
