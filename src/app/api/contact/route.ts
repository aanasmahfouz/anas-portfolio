import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let payload: Record<string, string> = {};

    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else {
      const form = await request.formData();
      form.forEach((value, key) => {
        if (typeof value === "string") payload[key] = value.trim();
      });
    }

    if (payload.nr_hp) {
      return NextResponse.json({ ok: true });
    }

    const name = (payload.name || "").trim();
    const phone = (payload.phone || "").trim();
    const message = (payload.message || "").trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { ok: false, error: "required" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
      reference: `AM-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "failed" }, { status: 500 });
  }
}
