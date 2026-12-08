import { NextResponse } from "next/server";
import { daftarProyek } from "@/app/lib/proyek";

export async function GET() {
  return NextResponse.json(daftarProyek);
}
