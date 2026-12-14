import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const vercelCountry = req.headers.get("x-vercel-ip-country");
  const cfCountry = req.headers.get("cf-ipcountry");
  const country = (vercelCountry || cfCountry || "").toUpperCase();

  let suggestedCurrency: "PEN" | "USD" | null = null;
  if (country === "PE") suggestedCurrency = "PEN";
  else if (country) suggestedCurrency = "USD";

  return NextResponse.json({
    country: country || null,
    currency: suggestedCurrency,
  });
}
