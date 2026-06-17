import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Bitte geben Sie Ihren Namen ein." })
    .max(80, { message: "Der Name ist zu lang." }),

  phone: z
    .string()
    .trim()
    .min(6, { message: "Bitte geben Sie eine Telefonnummer ein." })
    .max(30, { message: "Die Telefonnummer ist zu lang." })
    .regex(/^[+0-9\s\-()\/]+$/, {
      message: "Bitte geben Sie eine gültige Telefonnummer ein.",
    }),

  email: z
    .string()
    .trim()
    .min(1, { message: "Bitte geben Sie Ihre E-Mail-Adresse ein." })
    .email({ message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),

  moveDate: z
    .string()
    .trim()
    .min(1, { message: "Bitte wählen Sie ein Umzugsdatum aus." })
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: "Bitte geben Sie ein gültiges Datum ein.",
    }),

  fromCity: z
    .string()
    .trim()
    .min(2, { message: "Bitte geben Sie den Startort ein." })
    .max(80, { message: "Der Startort ist zu lang." }),

  toCity: z
    .string()
    .trim()
    .min(2, { message: "Bitte geben Sie den Zielort ein." })
    .max(80, { message: "Der Zielort ist zu lang." }),

  moveSize: z
    .string()
    .trim()
    .min(1, { message: "Bitte wählen Sie eine Umzugsgröße aus." }),

  serviceType: z
    .string()
    .trim()
    .min(1, { message: "Bitte wählen Sie eine Leistung aus." }),

  notes: z
    .string()
    .trim()
    .max(1000, {
      message: "Die Nachricht darf maximal 1000 Zeichen lang sein.",
    })
    .optional()
    .or(z.literal("")),

  captchaToken: z
    .string()
    .trim()
    .min(1, { message: "Bitte bestätigen Sie die Sicherheitsprüfung." }),
});

export type BookingInput = z.infer<typeof bookingSchema>;

/*import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Bitte geben Sie Ihren Namen ein." })
    .max(80, { message: "Der Name ist zu lang." }),

  phone: z
    .string()
    .trim()
    .min(6, { message: "Bitte geben Sie eine Telefonnummer ein." })
    .max(30, { message: "Die Telefonnummer ist zu lang." })
    .regex(/^[+0-9\s\-()\/]+$/, {
      message: "Bitte geben Sie eine gültige Telefonnummer ein.",
    }),

  email: z
    .string()
    .trim()
    .min(1, { message: "Bitte geben Sie Ihre E-Mail-Adresse ein." })
    .email({ message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),

  moveDate: z
    .string()
    .trim()
    .min(1, { message: "Bitte wählen Sie ein Umzugsdatum aus." })
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: "Bitte geben Sie ein gültiges Datum ein.",
    }),

  fromCity: z
    .string()
    .trim()
    .min(2, { message: "Bitte geben Sie den Startort ein." })
    .max(80, { message: "Der Startort ist zu lang." }),

  toCity: z
    .string()
    .trim()
    .min(2, { message: "Bitte geben Sie den Zielort ein." })
    .max(80, { message: "Der Zielort ist zu lang." }),

  moveSize: z
    .string()
    .trim()
    .min(1, { message: "Bitte wählen Sie eine Umzugsgröße aus." }),

  serviceType: z
    .string()
    .trim()
    .min(1, { message: "Bitte wählen Sie eine Leistung aus." }),

  notes: z
    .string()
    .trim()
    .max(1000, {
      message: "Die Nachricht darf maximal 1000 Zeichen lang sein.",
    })
    .optional()
    .or(z.literal("")),
});

export type BookingInput = z.infer<typeof bookingSchema>;
*/
