export interface MBTIScores {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

export interface MBTIPercentages {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

export interface MBTIResult {
  type: string;
  scores: MBTIScores;
  percentages: MBTIPercentages;
  description: {
    name: string;
    description: string;
  };
}

export const MBTI_DESCRIPTIONS: Record<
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

export function calculateMBTIType(scores: MBTIScores): string {
  return (
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P")
  );
}

export function calculatePercentages(scores: MBTIScores): MBTIPercentages {
  const totalEI = scores.E + scores.I || 1;
  const totalSN = scores.S + scores.N || 1;
  const totalTF = scores.T + scores.F || 1;
  const totalJP = scores.J + scores.P || 1;

  return {
    E: Math.round((scores.E / totalEI) * 100),
    I: Math.round((scores.I / totalEI) * 100),
    S: Math.round((scores.S / totalSN) * 100),
    N: Math.round((scores.N / totalSN) * 100),
    T: Math.round((scores.T / totalTF) * 100),
    F: Math.round((scores.F / totalTF) * 100),
    J: Math.round((scores.J / totalJP) * 100),
    P: Math.round((scores.P / totalJP) * 100),
  };
}

export function getDimensionLabel(dimension: string): string {
  const labels: Record<string, string> = {
    E: "Extraversion (Ekstrovert)",
    I: "Introversion (Introvert)",
    S: "Sensing (Sensing)",
    N: "Intuition (Intuisi)",
    T: "Thinking (Pemikir)",
    F: "Feeling (Perasa)",
    J: "Judging (Terstruktur)",
    P: "Perceiving (Fleksibel)",
  };
  return labels[dimension] || dimension;
}

export function getDimensionPair(
  type: string
): Array<{ dimension: string; primary: string; secondary: string }> {
  return [
    {
      dimension: "Mind",
      primary: type[0],
      secondary: type[0] === "E" ? "I" : "E",
    },
    {
      dimension: "Energy",
      primary: type[1],
      secondary: type[1] === "S" ? "N" : "S",
    },
    {
      dimension: "Nature",
      primary: type[2],
      secondary: type[2] === "T" ? "F" : "T",
    },
    {
      dimension: "Tactics",
      primary: type[3],
      secondary: type[3] === "J" ? "P" : "J",
    },
  ];
}
