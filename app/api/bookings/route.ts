import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { bookingSchema } from "@/lib/validations/booking";

const appUrl = process.env.NEXT_PUBLIC_APP_URL;

function getTurnstileSecretKey() {
  const key = process.env.TURNSTILE_SECRET_KEY;

  if (!key) {
    throw new Error("Missing TURNSTILE_SECRET_KEY environment variable.");
  }

  return key;
}

type TurnstileResponse = {
  success: boolean;
  hostname?: string;
  challenge_ts?: string;
  "error-codes"?: string[];
};

async function verifyTurnstile(token: string, ip?: string | null) {
  const formData = new FormData();
  formData.append("secret", getTurnstileSecretKey());
  formData.append("response", token);

  if (ip) {
    formData.append("remoteip", ip);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: formData,
      cache: "no-store",
    },
  );

  return response.json() as Promise<TurnstileResponse>;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      return NextResponse.json(
        { error: "Ungültiges Anfrageformat." },
        { status: 415 },
      );
    }

    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Bitte prüfen Sie Ihre Eingaben.",
          issues: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() ?? null;

    const captchaToken = parsed.data.captchaToken;

    if (!captchaToken) {
      return NextResponse.json({ error: "Captcha fehlt." }, { status: 400 });
    }

    const captchaResult = await verifyTurnstile(captchaToken, ip);

    if (!captchaResult.success) {
      return NextResponse.json(
        {
          error: "Captcha-Prüfung fehlgeschlagen.",
          details: captchaResult["error-codes"] ?? [],
        },
        { status: 400 },
      );
    }

    if (appUrl) {
      const expectedHostname = new URL(appUrl).hostname;

      if (
        captchaResult.hostname &&
        captchaResult.hostname !== expectedHostname &&
        captchaResult.hostname !== "localhost"
      ) {
        return NextResponse.json(
          { error: "Ungültiger Captcha-Host." },
          { status: 400 },
        );
      }
    }

    const supabase = createAdminClient();

    const { error } = await supabase.from("bookings").insert({
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      move_date: parsed.data.moveDate,
      from_city: parsed.data.fromCity,
      to_city: parsed.data.toCity,
      move_size: parsed.data.moveSize,
      service_type: parsed.data.serviceType,
      notes: parsed.data.notes || null,
      status: "pending",
    });

    if (error) {
      console.error("Supabase insert error:", error);

      return NextResponse.json(
        { error: "Die Anfrage konnte nicht gespeichert werden." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Ihre Anfrage wurde erfolgreich gesendet.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Booking route error:", error);

    return NextResponse.json(
      { error: "Beim Senden ist ein Fehler aufgetreten." },
      { status: 500 },
    );
  }
}

/*import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations/booking";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Bitte prüfen Sie Ihre Eingaben.",
          issues: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    const { error } = await supabase.from("bookings").insert({
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      move_date: parsed.data.moveDate,
      from_city: parsed.data.fromCity,
      to_city: parsed.data.toCity,
      move_size: parsed.data.moveSize,
      service_type: parsed.data.serviceType,
      notes: parsed.data.notes || null,
      status: "pending",
    });

    if (error) {
      return NextResponse.json(
        { error: "Die Anfrage konnte nicht gespeichert werden." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Ihre Anfrage wurde erfolgreich gesendet.",
    });
  } catch {
    return NextResponse.json(
      { error: "Beim Senden ist ein Fehler aufgetreten." },
      { status: 500 },
    );
  }
}
*/
