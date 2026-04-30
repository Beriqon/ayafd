import { NextResponse } from "next/server"
import { Resend } from "resend"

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

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "E-mailservice is niet geconfigureerd." },
        { status: 500 }
      )
    }

    if (!process.env.CONTACT_TO_EMAIL) {
      return NextResponse.json(
        { error: "Ontvangeradres ontbreekt in de configuratie." },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const phoneLine = phone ? phone : "Niet opgegeven"

    const { error } = await resend.emails.send({
      from: "AYA Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Nieuw contactbericht van ${name}`,
      text: [
        "Nieuw contactbericht via ayafd.nl",
        "",
        `Naam: ${name}`,
        `E-mail: ${email}`,
        `Telefoon: ${phoneLine}`,
        "",
        "Bericht:",
        message,
      ].join("\n"),
      html: `
        <h2>Nieuw contactbericht via ayafd.nl</h2>
        <p><strong>Naam:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Telefoon:</strong> ${phoneLine}</p>
        <p><strong>Bericht:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    })

    if (error) {
      return NextResponse.json(
        { error: "Versturen mislukt. Probeer het later opnieuw." },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: "Er ging iets mis. Probeer het later opnieuw." },
      { status: 500 }
    )
  }
}
