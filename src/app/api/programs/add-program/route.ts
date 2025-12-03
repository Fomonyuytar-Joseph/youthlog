import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// ✅ Instantiate Prisma Client
const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  const { name, status, date, description, review, totalAttendance } =
    await request.json();
  const newProgram = await prisma.program.create({
    data: {
      name,
      status,
      date,
      description,
      review,
      totalAttendance,
    },
  });
  return NextResponse.json(newProgram);
}
