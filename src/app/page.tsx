"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 shadow-sm border border-purple-100">
            <span className="text-sm font-medium text-purple-600">
              Temukan Kepribadian Sejatimu
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6 leading-tight">
            Apa{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Tipe MBTI
            </span>{" "}
            Kamu?
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Tes kepribadian Myers-Briggs (MBTI) membantumu memahami cara
            berpikir, mengambil keputusan, dan berinteraksi dengan dunia. Hanya
            dalam 5–10 menit, temukan tipe kepribadianmu dari 16 kemungkinan!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push("/test")}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              Mulai Tes Sekarang
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-purple-600 text-2xl">🧠</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Berdasarkan Psikologi
              </h3>
              <p className="text-gray-600">
                Dikembangkan oleh Katharine Briggs dan Isabel Myers berdasarkan
                teori Carl Jung.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-blue-600 text-2xl">⏱️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Cepat & Gratis
              </h3>
              <p className="text-gray-600">
                Hanya butuh 20 pertanyaan (~5 menit). Tidak perlu registrasi,
                100% gratis.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-pink-600 text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Hasil Mendalam
              </h3>
              <p className="text-gray-600">
                Dapatkan tipe MBTI, deskripsi lengkap, kekuatan, dan area
                pengembangan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-white/50 backdrop-blur-sm border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 mb-4">
            Sudah tahu tipe MBTI-mu? Bagikan ke teman atau coba lagi!
          </p>
          <button
            onClick={() => router.push("/test")}
            className="text-purple-600 font-semibold hover:text-purple-800 underline"
          >
            Mulai Tes Lagi →
          </button>
        </div>
      </div>
    </div>
  );
}
