"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-onyx relative overflow-hidden" dir="rtl">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-onyx/80 via-onyx to-onyx/90" />
        <div className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-gold via-gold/60 to-gold/30 blur-[100px] opacity-20" />
        <div className="absolute bottom-1/4 right-5 w-56 h-56 rounded-full bg-gradient-to-tl from-emerald-deep via-emerald-deep/50 to-transparent blur-[120px] opacity-15" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-[120px] sm:text-[150px] leading-none font-amiri font-bold text-transparent bg-clip-text bg-gradient-to-b from-gold to-gold/20 mb-4 drop-shadow-2xl">
            404
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2 className="text-3xl sm:text-4xl font-amiri font-bold text-pearl mb-6">
            عذراً، الصفحة غير موجودة
          </h2>
          <p className="text-pearl/60 font-cairo text-lg mb-10 max-w-md mx-auto">
            يبدو أنك تائه في عالم التسبيح! الصفحة التي تبحث عنها غير متوفرة أو تم نقلها إلى مسار آخر.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-cairo font-bold bg-gradient-to-r from-gold to-gold-light text-onyx hover:text-onyx transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] hover:scale-105 w-full sm:w-auto justify-center"
            >
              <Home className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </Link>
            
            <button
              onClick={() => router.back()}
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-cairo font-medium text-gold border border-gold/30 hover:border-gold hover:bg-gold/10 transition-all duration-300 w-full sm:w-auto"
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span>الرجوع للخلف</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
