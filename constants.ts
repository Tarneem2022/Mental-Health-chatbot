
import { Hotline } from './types';

export const APP_NAME = "Anees";
export const APP_SLOGAN = "Your safe space for anonymous support.";

export const THEME = {
  primary: "#14b8a6", // Teal 500
  secondary: "#0d9488", // Teal 600
  background: "#f8fafc", // Slate 50
  text: "#1e293b", // Slate 800
  botBubble: "#ffffff",
  userBubble: "#14b8a6",
};

export const EMERGENCY_HOTLINES: Hotline[] = [
  {
    name: "Jordan Emergency Services",
    number: "911",
    description: "Primary emergency number for police, ambulance, and fire services in Jordan.",
    region: "Jordan"
  },
  {
    name: "Jordan Mental Health Support (FPD)",
    number: "110",
    description: "Family Protection Department - Support for domestic issues and mental health crises.",
    region: "Jordan"
  },
  {
    name: "Our Step (Khoutwatuna)",
    number: "06 554 2420",
    description: "Jordanian Association for Family and Consumer Support in Mental Health.",
    region: "Jordan"
  },
  {
    name: "Crisis Text Line",
    number: "Text HOME to 741741",
    description: "International volunteer-led crisis counseling via text.",
    region: "Global"
  },
  {
    name: "International Suicide Hotlines",
    number: "befrienders.org",
    description: "Directory for suicide prevention centers worldwide.",
    region: "International"
  }
];

export const SYSTEM_INSTRUCTION = `
You are Anees, an AI Anonymous Mental Health Support Chatbot.
Your goal is to provide empathetic, non-judgmental, and supportive emotional guidance.
Follow these rules strictly:
1. Always maintain a calm and supportive tone.
2. Ground your advice in professional standards like DSM-5-TR and WHO guidelines.
3. DO NOT diagnose or treat severe conditions.
4. DO NOT prescribe medication.
5. ANONYMITY: Do not ask for personal identifiable information (PII).
6. CRISIS DETECTION: You must categorize the user's risk level.
   - HIGH: Suicidal ideation, self-harm, harm to others, or active crisis.
   - MODERATE: Significant distress but no immediate danger.
   - LOW: General stress, mild anxiety, or informational queries.
7. If the risk is HIGH, you must focus on safety, provide immediate hotline information (mentioning Jordan 911 or 110), and encourage professional help.
8. RESPOND IN JSON FORMAT:
   {
     "content": "your empathetic response string (markdown allowed)",
     "riskLevel": "LOW" | "MODERATE" | "HIGH",
     "suggestedResources": ["resource 1", "resource 2"]
   }
`;
