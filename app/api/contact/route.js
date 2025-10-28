// app/api/contact/route.js
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const emailRe = /^\S+@\S+\.\S+$/;

export async function POST(request) {
  try {
    const data = await request.json().catch(() => null);
    if (!data) {
      return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
    }

    // Accept fields from BOTH forms:
    // - Main contact page: { name, email, phone, service, isNewClient, message }
    // - Sidebar form:      { fullName, email, phone, message }
    let {
      name,
      fullName,
      email,
      phone,
      service,
      isNewClient,
      message,
    } = data;

    // Normalize for sidebar
    if (!name && fullName) name = fullName;
    if (!service) service = "General Inquiry";
    if (!isNewClient) isNewClient = "N/A";

    // Validate required
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { message: "Name, Email, and Message are required." },
        { status: 400 }
      );
    }
    if (!emailRe.test(email)) {
      return NextResponse.json({ message: "Invalid email format." }, { status: 400 });
    }

    // Light sanitation
    name = String(name).slice(0, 200).replace(/[\r\n]/g, " ").trim();
    email = String(email).slice(0, 200).replace(/[\r\n]/g, " ").trim();
    phone = String(phone || "").slice(0, 50).replace(/[\r\n]/g, " ").trim();
    service = String(service).slice(0, 100).replace(/[\r\n]/g, " ").trim();
    isNewClient = String(isNewClient).slice(0, 10).replace(/[\r\n]/g, " ").trim();
    message = String(message).slice(0, 5000);

    // Gmail transport (use a Gmail App Password)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,   // e.g. violencescan@gmail.com
        pass: process.env.GMAIL_PASS,   // 16-char Gmail App Password
      },
    });

    const html = `
      <h3>New Contact Submission</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || "N/A"}</p>
      <p><strong>Service:</strong> ${service}</p>
      <p><strong>New Client:</strong> ${isNewClient}</p>
      <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
      <hr/>
      <small>Sent from wisefin-clone</small>
    `;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,   
      to: process.env.GMAIL_USER,     
      replyTo: email,
      subject: `New Contact from ${name}`,
      html,
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ message: "Error sending email" }, { status: 500 });
  }
}
