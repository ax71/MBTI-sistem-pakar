import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding data pertanyaan MBTI...");

  // Kosongkan dulu tabel agar tidak duplikat
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();

  const questions = [
    {
      order: 1,
      text: "Saya mendapatkan energi ketika berinteraksi dengan banyak orang.",
      options: [
        { text: "Sangat setuju", scoreE: 2 },
        { text: "Netral", scoreE: 0, scoreI: 0 },
        { text: "Tidak setuju", scoreI: 2 },
      ],
    },
    {
      order: 2,
      text: "Saya lebih suka fokus pada detail konkret daripada ide abstrak.",
      options: [
        { text: "Sangat setuju", scoreS: 2 },
        { text: "Netral", scoreS: 0, scoreN: 0 },
        { text: "Tidak setuju", scoreN: 2 },
      ],
    },
    {
      order: 3,
      text: "Saya lebih mengandalkan logika dibanding perasaan dalam mengambil keputusan.",
      options: [
        { text: "Sangat setuju", scoreT: 2 },
        { text: "Netral", scoreT: 0, scoreF: 0 },
        { text: "Tidak setuju", scoreF: 2 },
      ],
    },
    {
      order: 4,
      text: "Saya suka membuat rencana dan menepatinya.",
      options: [
        { text: "Sangat setuju", scoreJ: 2 },
        { text: "Netral", scoreJ: 0, scoreP: 0 },
        { text: "Tidak setuju", scoreP: 2 },
      ],
    },
    {
      order: 5,
      text: "Saya merasa nyaman ketika menjadi pusat perhatian.",
      options: [
        { text: "Sangat setuju", scoreE: 2 },
        { text: "Netral", scoreE: 0, scoreI: 0 },
        { text: "Tidak setuju", scoreI: 2 },
      ],
    },
    {
      order: 6,
      text: "Saya lebih mempercayai intuisi dibanding pengalaman nyata.",
      options: [
        { text: "Sangat setuju", scoreN: 2 },
        { text: "Netral", scoreN: 0, scoreS: 0 },
        { text: "Tidak setuju", scoreS: 2 },
      ],
    },
    {
      order: 7,
      text: "Saya lebih memilih keputusan yang masuk akal dibanding keputusan yang mempertimbangkan emosi.",
      options: [
        { text: "Sangat setuju", scoreT: 2 },
        { text: "Netral", scoreT: 0, scoreF: 0 },
        { text: "Tidak setuju", scoreF: 2 },
      ],
    },
    {
      order: 8,
      text: "Saya cenderung fleksibel dan spontan daripada terstruktur.",
      options: [
        { text: "Sangat setuju", scoreP: 2 },
        { text: "Netral", scoreJ: 0, scoreP: 0 },
        { text: "Tidak setuju", scoreJ: 2 },
      ],
    },
  ];

  // Simpan semua pertanyaan ke database
  for (const q of questions) {
    await prisma.question.create({
      data: {
        order: q.order,
        text: q.text,
        options: {
          create: q.options,
        },
      },
    });
  }

  console.log("✅ Seeding selesai! Data pertanyaan MBTI berhasil dimasukkan.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
