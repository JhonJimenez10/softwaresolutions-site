// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const payload = Object.fromEntries(form.entries());

  // Aquí podrías integrar un correo (Resend, Sendgrid) o guardar en DB.
  console.log("📨 Nuevo contacto:", payload);

  return NextResponse.json({ ok: true });
}
