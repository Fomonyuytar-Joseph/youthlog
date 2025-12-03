import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// ✅ Instantiate Prisma Client
const prisma = new PrismaClient();

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const programId = params.id;
  const deletedProgram = await prisma.program.delete({
    where: { id: programId },
  });
  return NextResponse.json(deletedProgram);
}
