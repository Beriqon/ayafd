import { NextResponse } from "next/server"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitize(str: unknown, max: number): string {
  if (typeof str !== "string") return ""
  return str.trim().slice(0, max)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = sanitize(body.name, 200)
    const email = sanitize(body.email, 320)
    const phone = sanitize(body.phone, 40)
    const message = sanitize(body.message, 8000)

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Vul een geldige naam in." },
        { status: 400 }
      )
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Vul een geldig e-mailadres in." },
        { status: 400 }
      )
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Schrijf een korte toelichting (minimaal 10 tekens)." },
        { status: 400 }
      )
    }

    // In productie: koppel aan e-mail (Resend, SendGrid) of CRM-webhook.
    console.info("[contact]", { name, email, phone, messageLength: message.length })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: "Er ging iets mis. Probeer het later opnieuw." },
      { status: 500 }
    )
  }
}
