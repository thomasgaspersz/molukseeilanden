/** Gedeelde validatie voor het contactformulier (client en server). */
export const contactTopics = ["Vraag over mijn reis", "Verblijf of ervaring aanmelden", "Correctie of aanvulling", "Iets anders"] as const;
export type ContactTopic = (typeof contactTopics)[number];

export type ContactInput = {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
  /** Honeypot: moet leeg blijven. */
  website: string;
  /** Tijdstip (ms) waarop het formulier werd geopend. */
  startedAt: number;
};

export type FieldErrors = Partial<Record<"name" | "email" | "topic" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 100, email: 254, message: 5000, minMessage: 10 } as const;

export function validateContact(input: Partial<Record<keyof ContactInput, unknown>>): {
  data?: ContactInput;
  errors: FieldErrors;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(input.name);
  const email = str(input.email);
  const topic = str(input.topic) as ContactTopic;
  const message = str(input.message);
  const errors: FieldErrors = {};

  if (!name) errors.name = "Vul je naam in.";
  else if (name.length > LIMITS.name) errors.name = `Gebruik maximaal ${LIMITS.name} tekens.`;

  if (!email) errors.email = "Vul je e-mailadres in.";
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) errors.email = "Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.";

  if (!contactTopics.includes(topic)) errors.topic = "Kies een onderwerp.";

  if (!message) errors.message = "Schrijf je bericht.";
  else if (message.length < LIMITS.minMessage) errors.message = `Je bericht is wat kort: gebruik minstens ${LIMITS.minMessage} tekens.`;
  else if (message.length > LIMITS.message) errors.message = `Gebruik maximaal ${LIMITS.message} tekens.`;

  if (Object.keys(errors).length) return { errors };
  return {
    errors,
    data: {
      name,
      email,
      topic,
      message,
      website: str(input.website),
      startedAt: typeof input.startedAt === "number" ? input.startedAt : Number(input.startedAt) || 0,
    },
  };
}
