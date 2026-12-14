export async function POST(request: Request) {
  try {
    const { naam, email, telefoon, bericht } =
      await request.json();

    if (!naam || !email || !bericht) {
      return Response.json(
        { error: "Vul alle verplichte velden in." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "E-mailinstelling ontbreekt." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: Bearer ${apiKey},
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL,
          to: ["contact@passie-automotive.nl"],
          reply_to: email,
          subject: Nieuw contactformulier: ${naam},
          text: Naam: ${naam}\nE-mail: ${email}\nTelefoon: ${telefoon || "-"}\n\nBericht:\n${bericht},
        }),
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: "E-mail kon niet worden verstuurd." },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "Er ging iets mis." },
      { status: 500 }
    );
  }
}
