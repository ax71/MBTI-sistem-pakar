"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

interface MBTIScores {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

interface MBTIResult {
  type: string;
  details: {
    scores: MBTIScores;
    percentages: MBTIScores;
    totalAnswers: number;
  };
  description: {
    name: string;
    description: string;
  };
}

const MBTI_DESCRIPTIONS: Record<
  string,
  {
    name: string;
    description: string;
    strengths: string[];
    weaknesses: string[];
  }
> = {
  INTJ: {
    name: "The Architect",
    description:
      "Pemikir strategis dengan imajinasi tinggi. Selalu punya rencana untuk segala sesuatu.",
    strengths: ["Strategis", "Independen", "Analitis", "Visioner"],
    weaknesses: ["Terlalu kritis", "Kurang ekspresif", "Perfeksionis"],
  },
  INTP: {
    name: "The Logician",
    description:
      "Inovator yang penuh rasa ingin tahu dengan kehausan akan pengetahuan.",
    strengths: ["Logis", "Kreatif", "Objektif", "Analitis"],
    weaknesses: ["Pelupa", "Tidak sensitif", "Sulit fokus"],
  },
  ENTJ: {
    name: "The Commander",
    description: "Pemimpin yang berani, imajinatif, dan berkemauan keras.",
    strengths: ["Leadership", "Efisien", "Strategis", "Tegas"],
    weaknesses: ["Dominan", "Tidak sabar", "Kurang empati"],
  },
  ENTP: {
    name: "The Debater",
    description: "Pemikir cerdas yang suka tantangan intelektual.",
    strengths: ["Inovatif", "Cerdas", "Fleksibel", "Karismatik"],
    weaknesses: ["Argumentatif", "Tidak konsisten", "Kurang detail"],
  },
  INFJ: {
    name: "The Advocate",
    description:
      "Idealis tenang namun inspiratif. Selalu berusaha membuat perbedaan.",
    strengths: ["Empatik", "Visioner", "Inspiratif", "Idealis"],
    weaknesses: ["Terlalu sensitif", "Perfeksionis", "Tertutup"],
  },
  INFP: {
    name: "The Mediator",
    description:
      "Penyair yang selalu mencari kebaikan dalam diri orang lain dan peristiwa.",
    strengths: ["Kreatif", "Empatik", "Idealis", "Open-minded"],
    weaknesses: ["Terlalu idealis", "Sulit praktis", "Terlalu personal"],
  },
  ENFJ: {
    name: "The Protagonist",
    description:
      "Pemimpin karismatik dan inspiratif yang mampu memotivasi orang lain.",
    strengths: ["Karismatik", "Altruistik", "Natural leader", "Komunikatif"],
    weaknesses: [
      "Terlalu idealis",
      "Terlalu selfless",
      "Sensitif terhadap kritik",
    ],
  },
  ENFP: {
    name: "The Campaigner",
    description:
      "Antusias, kreatif, dan sosial. Selalu menemukan alasan untuk tersenyum.",
    strengths: ["Enthusiastic", "Kreatif", "Sosial", "Optimis"],
    weaknesses: ["Kurang fokus", "Overthinking", "Mudah stress"],
  },
  ISTJ: {
    name: "The Logistician",
    description:
      "Praktis dan berorientasi pada fakta. Dapat diandalkan dan bertanggung jawab.",
    strengths: ["Bertanggung jawab", "Praktis", "Jujur", "Terorganisir"],
    weaknesses: ["Keras kepala", "Tidak fleksibel", "Sulit ekspresif"],
  },
  ISFJ: {
    name: "The Defender",
    description:
      "Pelindung yang hangat dan setia. Selalu siap membela orang yang dicintai.",
    strengths: ["Supportif", "Reliable", "Patient", "Praktis"],
    weaknesses: ["Terlalu altruistik", "Sulit berubah", "Kurang assertive"],
  },
  ESTJ: {
    name: "The Executive",
    description:
      "Administrator yang sangat baik dalam mengelola hal-hal atau orang.",
    strengths: ["Organized", "Dedicated", "Strong-willed", "Honest"],
    weaknesses: ["Tidak fleksibel", "Kurang empati", "Sulit relax"],
  },
  ESFJ: {
    name: "The Consul",
    description:
      "Sangat peduli, sosial, dan populer. Selalu bersedia membantu.",
    strengths: ["Caring", "Sosial", "Loyal", "Praktis"],
    weaknesses: ["Terlalu altruistik", "Butuh approval", "Sulit dengan kritik"],
  },
  ISTP: {
    name: "The Virtuoso",
    description:
      "Eksperimentalis yang berani dan praktis. Ahli dalam berbagai tools.",
    strengths: ["Praktis", "Fleksibel", "Kreatif", "Spontan"],
    weaknesses: ["Keras kepala", "Tidak sensitif", "Mudah bosan"],
  },
  ISFP: {
    name: "The Adventurer",
    description:
      "Seniman yang fleksibel dan menawan. Selalu siap menjelajah dan mencoba hal baru.",
    strengths: ["Charming", "Sensitif", "Artistic", "Curious"],
    weaknesses: ["Terlalu sensitif", "Kurang planning", "Mudah stress"],
  },
  ESTP: {
    name: "The Entrepreneur",
    description:
      "Cerdas, energetik, dan sangat perseptif. Menikmati hidup di jalur cepat.",
    strengths: ["Bold", "Praktis", "Sosial", "Perceptive"],
    weaknesses: ["Tidak sensitif", "Impulsif", "Mudah bosan"],
  },
  ESFP: {
    name: "The Entertainer",
    description:
      "Spontan, energetik, dan antusias. Hidup tidak pernah membosankan di sekitar mereka.",
    strengths: ["Bold", "Original", "Praktis", "Observant"],
    weaknesses: ["Sensitif", "Mudah bosan", "Kurang fokus"],
  },
};

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const responseId = searchParams.get("responseId");

  const [result, setResult] = useState<MBTIResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (responseId) {
      fetchResult();
    } else {
      setError("Response ID tidak ditemukan");
      setLoading(false);
    }
  }, [responseId]);

  const fetchResult = async () => {
    try {
      const res = await fetch(`/api/calculate?responseId=${responseId}`);
      const data = await res.json();

      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Gagal memuat hasil");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Menghitung hasil Anda...
          </p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => router.push("/test")}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Kembali ke Tes
          </button>
        </div>
      </div>
    );
  }

  const mbtiInfo = MBTI_DESCRIPTIONS[result.type];
  const { percentages } = result.details;

  const dimensions = [
    {
      name: "Mind",
      primary: {
        letter: result.type[0],
        label: result.type[0] === "E" ? "Extraversion" : "Introversion",
        percent: result.type[0] === "E" ? percentages.E : percentages.I,
      },
      secondary: {
        letter: result.type[0] === "E" ? "I" : "E",
        label: result.type[0] === "E" ? "Introversion" : "Extraversion",
        percent: result.type[0] === "E" ? percentages.I : percentages.E,
      },
    },
    {
      name: "Energy",
      primary: {
        letter: result.type[1],
        label: result.type[1] === "S" ? "Sensing" : "Intuition",
        percent: result.type[1] === "S" ? percentages.S : percentages.N,
      },
      secondary: {
        letter: result.type[1] === "S" ? "N" : "S",
        label: result.type[1] === "S" ? "Intuition" : "Sensing",
        percent: result.type[1] === "S" ? percentages.N : percentages.S,
      },
    },
    {
      name: "Nature",
      primary: {
        letter: result.type[2],
        label: result.type[2] === "T" ? "Thinking" : "Feeling",
        percent: result.type[2] === "T" ? percentages.T : percentages.F,
      },
      secondary: {
        letter: result.type[2] === "T" ? "F" : "T",
        label: result.type[2] === "T" ? "Feeling" : "Thinking",
        percent: result.type[2] === "T" ? percentages.F : percentages.T,
      },
    },
    {
      name: "Tactics",
      primary: {
        letter: result.type[3],
        label: result.type[3] === "J" ? "Judging" : "Perceiving",
        percent: result.type[3] === "J" ? percentages.J : percentages.P,
      },
      secondary: {
        letter: result.type[3] === "J" ? "P" : "J",
        label: result.type[3] === "J" ? "Perceiving" : "Judging",
        percent: result.type[3] === "J" ? percentages.P : percentages.J,
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-white rounded-full px-6 py-2 shadow-lg mb-4">
            <span className="text-sm text-gray-600 font-medium">
              Hasil Tes Kepribadian
            </span>
          </div>
          <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-4">
            {result.type}
          </h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {mbtiInfo.name}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {mbtiInfo.description}
          </p>
        </div>

        {/* Dimensions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Dimensi Kepribadian Anda
          </h3>
          <div className="space-y-6">
            {dimensions.map((dim, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-600">
                    {dim.name}
                  </span>
                  <div className="flex gap-4 text-sm">
                    <span className="font-semibold text-purple-600">
                      {dim.primary.letter} {dim.primary.percent}%
                    </span>
                    <span className="text-gray-400">
                      {dim.secondary.letter} {dim.secondary.percent}%
                    </span>
                  </div>
                </div>
                <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="absolute left-0 h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-1000"
                    style={{ width: `${dim.primary.percent}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                  <span>{dim.primary.label}</span>
                  <span>{dim.secondary.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">💪</span>
              <h3 className="text-2xl font-bold text-gray-800">Kekuatan</h3>
            </div>
            <ul className="space-y-2">
              {mbtiInfo.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-2">✓</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">🎯</span>
              <h3 className="text-2xl font-bold text-gray-800">
                Area Pengembangan
              </h3>
            </div>
            <ul className="space-y-2">
              {mbtiInfo.weaknesses.map((weakness, idx) => (
                <li key={idx} className="flex items-center text-gray-700">
                  <span className="text-orange-500 mr-2">→</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push("/test")}
            className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold border-2 border-purple-600 hover:bg-purple-50 transition shadow-lg"
          >
            Ulangi Tes
          </button>
          <button
            onClick={() => window.print()}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition"
          >
            Cetak Hasil
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
