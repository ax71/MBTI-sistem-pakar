import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Deskripsi setiap tipe MBTI
const MBTI_DESCRIPTIONS: Record<string, { name: string; description: string }> =
  {
    INTJ: {
      name: "The Architect",
      description:
        "Pemikir strategis dengan imajinasi tinggi. Selalu punya rencana untuk segala sesuatu.",
    },
    INTP: {
      name: "The Logician",
      description:
        "Inovator yang penuh rasa ingin tahu dengan kehausan akan pengetahuan.",
    },
    ENTJ: {
      name: "The Commander",
      description: "Pemimpin yang berani, imajinatif, dan berkemauan keras.",
    },
    ENTP: {
      name: "The Debater",
      description: "Pemikir cerdas yang suka tantangan intelektual.",
    },
    INFJ: {
      name: "The Advocate",
      description:
        "Idealis tenang namun inspiratif. Selalu berusaha membuat perbedaan.",
    },
    INFP: {
      name: "The Mediator",
      description:
        "Penyair yang selalu mencari kebaikan dalam diri orang lain dan peristiwa.",
    },
    ENFJ: {
      name: "The Protagonist",
      description:
        "Pemimpin karismatik dan inspiratif yang mampu memotivasi orang lain.",
    },
    ENFP: {
      name: "The Campaigner",
      description:
        "Antusias, kreatif, dan sosial. Selalu menemukan alasan untuk tersenyum.",
    },
    ISTJ: {
      name: "The Logistician",
      description:
        "Praktis dan berorientasi pada fakta. Dapat diandalkan dan bertanggung jawab.",
    },
    ISFJ: {
      name: "The Defender",
      description:
        "Pelindung yang hangat dan setia. Selalu siap membela orang yang dicintai.",
    },
    ESTJ: {
      name: "The Executive",
      description:
        "Administrator yang sangat baik dalam mengelola hal-hal atau orang.",
    },
    ESFJ: {
      name: "The Consul",
      description:
        "Sangat peduli, sosial, dan populer. Selalu bersedia membantu.",
    },
    ISTP: {
      name: "The Virtuoso",
      description:
        "Eksperimentalis yang berani dan praktis. Ahli dalam berbagai tools.",
    },
    ISFP: {
      name: "The Adventurer",
      description:
        "Seniman yang fleksibel dan menawan. Selalu siap menjelajah dan mencoba hal baru.",
    },
    ESTP: {
      name: "The Entrepreneur",
      description:
        "Cerdas, energetik, dan sangat perseptif. Menikmati hidup di jalur cepat.",
    },
    ESFP: {
      name: "The Entertainer",
      description:
        "Spontan, energetik, dan antusias. Hidup tidak pernah membosankan di sekitar mereka.",
    },
  };

interface CalculateParams {
  responseId: number;
}

export async function POST(req: Request) {
  try {
    const body: CalculateParams = await req.json();
    const { responseId } = body;

    if (!responseId) {
      return NextResponse.json(
        { success: false, message: "responseId diperlukan" },
        { status: 400 }
      );
    }

    // Ambil response beserta answers
    const response = await prisma.response.findUnique({
      where: { id: responseId },
      include: {
        answers: true,
      },
    });

    if (!response) {
      return NextResponse.json(
        { success: false, message: "Response tidak ditemukan" },
        { status: 404 }
      );
    }

    // Cek apakah sudah ada result
    const existingResult = await prisma.result.findUnique({
      where: { responseId },
    });

    if (existingResult) {
      return NextResponse.json({
        success: true,
        message: "Hasil sudah dihitung sebelumnya",
        data: {
          ...existingResult,
          details: JSON.parse(existingResult.details || "{}"),
          description: MBTI_DESCRIPTIONS[existingResult.type],
        },
      });
    }

    // Inisialisasi skor
    const scores = {
      E: 0,
      I: 0,
      S: 0,
      N: 0,
      T: 0,
      F: 0,
      J: 0,
      P: 0,
    };

    // Hitung skor dari setiap jawaban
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

    // Tentukan tipe berdasarkan skor tertinggi di setiap dimensi
    const type =
      (scores.E >= scores.I ? "E" : "I") +
      (scores.S >= scores.N ? "S" : "N") +
      (scores.T >= scores.F ? "T" : "F") +
      (scores.J >= scores.P ? "J" : "P");

    // Hitung persentase untuk setiap dimensi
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

    // Simpan hasil ke database
    const details = JSON.stringify({
      scores,
      percentages,
      totalAnswers: response.answers.length,
    });

    const result = await prisma.result.create({
      data: {
        responseId,
        type,
        details,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Hasil berhasil dihitung",
      data: {
        type,
        description: MBTI_DESCRIPTIONS[type],
        scores,
        percentages,
        totalAnswers: response.answers.length,
        resultId: result.id,
      },
    });
  } catch (error) {
    console.error("Error menghitung hasil:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menghitung hasil",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// GET untuk mengambil hasil berdasarkan responseId
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const responseId = searchParams.get("responseId");

    if (!responseId) {
      return NextResponse.json(
        { success: false, message: "responseId diperlukan" },
        { status: 400 }
      );
    }

    const result = await prisma.result.findUnique({
      where: { responseId: parseInt(responseId) },
      include: {
        response: {
          include: {
            user: true,
            answers: true,
          },
        },
      },
    });

    if (!result) {
      return NextResponse.json(
        { success: false, message: "Hasil tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        ...result,
        details: JSON.parse(result.details || "{}"),
        description: MBTI_DESCRIPTIONS[result.type],
      },
    });
  } catch (error) {
    console.error("Error mengambil hasil:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
