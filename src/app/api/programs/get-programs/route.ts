import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const programs = await prisma.program.findMany();
  return NextResponse.json(programs);
}
