import { NextResponse } from "next/server";
import { z } from "zod";

const Schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10)
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    Schema.parse(json);

    // OPTION A: integrate Resend/Postmark/Mailgun/etc. to send email.
    // OPTION B: store leads in a database (Supabase/Airtable/etc.).
    // This default implementation returns OK so the project deploys immediately.
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
