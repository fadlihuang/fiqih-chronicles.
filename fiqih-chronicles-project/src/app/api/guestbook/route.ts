import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (name.length < 1 || name.length > 60) return NextResponse.json({error:"Name must be 1–60 characters."},{status:400});
    if (message.length < 5 || message.length > 1200) return NextResponse.json({error:"Message must be 5–1200 characters."},{status:400});
    if (email.length > 120) return NextResponse.json({error:"Email is too long."},{status:400});
    if (!url || !key) return NextResponse.json({error:"Community backend is not configured yet. Add Supabase environment variables."},{status:503});

    const supabase = createClient(url, key, {auth:{persistSession:false}});
    const { error } = await supabase.from("guestbook_submissions").insert({
      display_name:name, message, email:email || null, status:"pending"
    });
    if (error) throw error;
    return NextResponse.json({ok:true});
  } catch (error) {
    console.error("Guestbook submission error:", error);
    return NextResponse.json({error:"Unable to submit right now. Please try again later."},{status:500});
  }
}