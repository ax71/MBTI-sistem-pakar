import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Fungsi helper untuk kalkulasi MBTI
async function calculateMBTI(responseId: number) {
  const response = await prisma.response.findUnique({
    where: { id: responseId },
    include: { answers: true },
  });

  if (!response) return null;

  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const answer of response.answers) {
    const option = await prisma.option.findUnique({
      where: { id: answer.optionId },
    });

    if (option) {
      scores.E += option.scoreE;
      scores.I += option.scoreI;
      scores.S += option.scoreS;
      scores.N += option.scoreN;
      scores.T += option.scoreT;
      scores.F += option.scoreF;
      scores.J += option.scoreJ;
      scores.P += option.scoreP;
    }
  }

  const type =
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P");

  const totalEI = scores.E + scores.I || 1;
  const totalSN = scores.S + scores.N || 1;
  const totalTF = scores.T + scores.F || 1;
  const totalJP = scores.J + scores.P || 1;

  const percentages = {
    E: Math.round((scores.E / totalEI) * 100),
    I: Math.round((scores.I / totalEI) * 100),
    S: Math.round((scores.S / totalSN) * 100),
    N: Math.round((scores.N / totalSN) * 100),
    T: Math.round((scores.T / totalTF) * 100),
    F: Math.round((scores.F / totalTF) * 100),
    J: Math.round((scores.J / totalJP) * 100),
    P: Math.round((scores.P / totalJP) * 100),
  };

  const details = JSON.stringify({
    scores,
    percentages,
    totalAnswers: response.answers.length,
  });

  return { type, details };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { answers, userId, autoCalculate = true } = body;

    // Validasi input
    if (!answers || !Array.isArray(answers)) {
      return NextResponse.json(
        { success: false, message: "Jawaban tidak valid" },
        { status: 400 }
      );
    }

    for (const answer of answers) {
      if (!answer.questionId || !answer.optionId) {
        return NextResponse.json(
          { success: false, message: "Data jawaban tidak lengkap" },
          { status: 400 }
        );
      }
    }

    // Buat Response dengan Answers
    const response = await prisma.response.create({
      data: {
        userId: userId || null,
        answers: {
          create: answers.map((answer) => ({
            questionId: answer.questionId,
            optionId: answer.optionId,
          })),
        },
      },
      include: {
        answers: true,
      },
    });

    let result = null;

    // Auto calculate jika diminta
    if (autoCalculate) {
      const calculation = await calculateMBTI(response.id);

      if (calculation) {
        result = await prisma.result.create({
          data: {
            responseId: response.id,
            type: calculation.type,
            details: calculation.details,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Jawaban tersimpan" + (result ? " dan hasil dihitung" : ""),
      data: {
        responseId: response.id,
        totalAnswers: response.answers.length,
        result: result
          ? {
              type: result.type,
              details: JSON.parse(result.details || "{}"),
            }
          : null,
      },
    });
  } catch (error) {
    console.error("Error menyimpan jawaban:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menyimpan jawaban",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const responseId = searchParams.get("responseId");

    if (responseId) {
      const response = await prisma.response.findUnique({
        where: { id: parseInt(responseId) },
        include: {
          answers: true,
          result: true,
        },
      });

      if (!response) {
        return NextResponse.json(
          { success: false, message: "Response tidak ditemukan" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        data: {
          ...response,
          result: response.result
            ? {
                ...response.result,
                details: JSON.parse(response.result.details || "{}"),
              }
            : null,
        },
      });
    }

    if (userId) {
      const responses = await prisma.response.findMany({
        where: { userId: parseInt(userId) },
        include: {
          answers: true,
          result: true,
        },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({
        success: true,
        data: responses.map((r) => ({
          ...r,
          result: r.result
            ? {
                ...r.result,
                details: JSON.parse(r.result.details || "{}"),
              }
            : null,
        })),
      });
    }

    return NextResponse.json(
      {
        success: false,
        message: "Parameter userId atau responseId diperlukan",
      },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error mengambil data:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
