import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    console.log("Fetching questions from database...");

    const questions = await prisma.question.findMany({
      include: {
        options: {
          orderBy: {
            id: "asc",
          },
        },
      },
      orderBy: {
        order: "asc",
      },
    });

    console.log(`Found ${questions.length} questions`);

    if (questions.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Belum ada pertanyaan. Silakan jalankan seed terlebih dahulu: npm run seed",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: questions,
      total: questions.length,
    });
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil pertanyaan",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
