import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT = "sofia@vividhealth.ai";

interface ContactFormData {
  name: string;
  organization: string;
  email: string;
  role: string;
  products: string[];
  message: string;
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    console.log("Resend API key loaded:", apiKey ? `${apiKey.slice(0, 8)}...${apiKey.slice(-4)} (${apiKey.length} chars)` : "MISSING");

    const body: ContactFormData = await request.json();

    if (!body.name || !body.organization || !body.email || !body.role) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    const productInterest =
      body.products.length > 0 ? body.products.join(", ") : "Not specified";

    const { data, error } = await resend.emails.send({
      from: "Vivid Health Website <onboarding@resend.dev>",
      to: RECIPIENT,
      replyTo: body.email,
      subject: `New Contact Form Submission — ${body.name} (${body.organization})`,
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr>
            <td style="padding:8px 12px;font-weight:bold;vertical-align:top;border-bottom:1px solid #eee;">Name</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${body.name}</td>
          </tr>
          <tr>
            <td style="padding:8px 12px;font-weight:bold;vertical-align:top;border-bottom:1px solid #eee;">Organization</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${body.organization}</td>
          </tr>
          <tr>
            <td style="padding:8px 12px;font-weight:bold;vertical-align:top;border-bottom:1px solid #eee;">Email</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;"><a href="mailto:${body.email}">${body.email}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 12px;font-weight:bold;vertical-align:top;border-bottom:1px solid #eee;">Role</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${body.role}</td>
          </tr>
          <tr>
            <td style="padding:8px 12px;font-weight:bold;vertical-align:top;border-bottom:1px solid #eee;">Product Interest</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${productInterest}</td>
          </tr>
          ${
            body.message
              ? `<tr>
            <td style="padding:8px 12px;font-weight:bold;vertical-align:top;border-bottom:1px solid #eee;">Message</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${body.message.replace(/\n/g, "<br>")}</td>
          </tr>`
              : ""
          }
        </table>
      `,
    });

    if (error) {
      console.error("Resend error:", JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: "Failed to send email. Please try again." },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data?.id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
