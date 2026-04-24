"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
<<<<<<< HEAD
import { useRef, useState, useCallback } from "react";
import { X, Quote, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
=======
import { useRef, useState } from "react";
import { Shield, Truck, Lock, X, Quote, ZoomIn } from "lucide-react";
import Image from "next/image";
>>>>>>> 0b933989326c66a497a9dcc48183974d69398934

const testimonials = [
  {
    name: "أحمد المحمدي",
    role: "مهندس — القاهرة",
    text: "سبحة الـ48 عقيق يمني وصلتني بعد 3 أيام بس. التغليف كان محترم جدًا والمسبحة نفسها أثقل من المتوقع، يعني خامة حقيقية مش بلاستيك مغشوش. أول مرة أشتري من وحد الله ومتأكد إني هكرر التجربة.",
    rating: 5,
    image: "/images/feedback1.jpg",
    product: "سبحة عقيق يمني 48",
  },
  {
    name: "محمد عبدالعزيز",
    role: "طبيب أسنان — الإسكندرية",
    text: "كنت خايف أطلب أونلاين لأن المسباحة غالية ومحتاج أشوفها بعيني. لكن لما وصلت لقيتها أحلى من الصور. العدد ذهب عيار 21 زي ما اتفقنا بالظبط، وكان في شهادة أصالة مع الطلب. شغل محترم.",
    rating: 5,
    image: "/images/feedback2.png",
    product: "سبحة فاتوران ألماني",
  },
  {
    name: "خالد السيد",
    role: "صاحب شركة — دبي",
    text: "طلبت 3 سبح لتوزيعات في عزا. الواحد كان متوقع تأخير بس وصلوا قبل المعاد بيوم. كل واحدة في علبة خشب منفصلة وكيس جلد. التفاصيل دي فرقت معايا لأنها كانت هدايا.",
    rating: 5,
    image: "/images/feedback3.png",
    product: "3x سبحة كهرمان بلطقي",
  },
  {
    name: "يوسف الهاشمي",
    role: "رجل أعمال — الرياض",
    text: "اشتريت سبحة الياقوت البورمي كهدية لوالدي. جودة الحجر واضحة بالعين المجردة، والأمانة في التعامل ظهرت من أول رسالة. الشهادة المرفقة أعطت الطمأنينة الكاملة. محل ثقة حقيقي.",
    rating: 5,
    image: "/images/feedback1.jpg",
    product: "سبحة ياقوت بورمي",
  },
];

export default function TrustSignals() {
  const ref = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<string>("");

  const handlePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const handleNext = useCallback(() => swiperRef.current?.slideNext(), []);

  const openModal = useCallback((image: string, name: string) => {
    setSelectedImage(image);
    setSelectedName(name);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedImage(null);
    setSelectedName("");
  }, []);

  return (
    <>
      {/* Testimonials Section */}
      <section className="relative pt-10 sm:pt-16 pb-20 sm:pb-28">
        <div className="section-divider mb-16" />

        <div
          ref={ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          {/* Section Header */}
          <div id="testimonials" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center mb-12"
            >
              <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
                ✦ أصداء الثقة ✦
              </span>
              <h2 className="font-amiri text-3xl sm:text-4xl font-bold mb-4">
                <span className="text-gold-gradient">شهادات</span>{" "}
                <span className="text-pearl">عملائنا</span>
              </h2>
            </motion.div>
          </div>

<<<<<<< HEAD
          {/* Horizontal Testimonials Slider */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative px-10 sm:px-12"
          >
            <Swiper
              modules={[Navigation, Autoplay, Pagination]}
              dir="rtl"
              slidesPerView={1}
              spaceBetween={24}
              loop={true}
              grabCursor={true}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                el: ".testimonial-pagination",
                bulletClass: "testimonial-bullet",
                bulletActiveClass: "testimonial-bullet-active",
              }}
              breakpoints={{
                640: { slidesPerView: 1.2, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 28 },
                1280: { slidesPerView: 3, spaceBetween: 32 },
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              className="pb-14!"
            >
              {testimonials.map((t, i) => (
                <SwiperSlide key={t.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                    className="glass rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300 h-full flex flex-col"
                  >
                    {/* Screenshot Image */}
                    <div
                      className="relative h-60 sm:h-64 cursor-pointer group overflow-hidden bg-black/20 flex-shrink-0"
                      onClick={() => openModal(t.image, t.name)}
                    >
                      <img
                        src={t.image}
                        alt={`صورة من ${t.name}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center">
                          <ZoomIn className="w-6 h-6 text-onyx" />
                        </div>
                      </div>
                      {/* Product Tag */}
                      <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-gold/90 text-onyx text-[10px] font-cairo font-semibold">
                        {t.product}
                      </div>
=======
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                className="glass rounded-2xl overflow-hidden hover:border-gold/20 transition-all duration-300"
              >
                {/* Screenshot Image with Full Display */}
                <div
                  className="relative h-64 sm:h-72 cursor-pointer group overflow-hidden bg-black/20"
                  onClick={() => {
                    setSelectedImage(t.image);
                    setSelectedName(t.name);
                  }}
                >
                  <Image
                    src={t.image}
                    alt={`صورة من ${t.name}`}
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-onyx" />
>>>>>>> 0b933989326c66a497a9dcc48183974d69398934
                    </div>

                    {/* Text Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <Quote className="w-6 h-6 text-gold/30 mb-2" />
                      <p className="text-pearl/80 text-sm font-cairo leading-relaxed mb-4 flex-1">
                        {t.text}
                      </p>

                      {/* Stars */}
                      <div className="flex gap-1 mb-3">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <span key={idx} className="text-gold text-sm">★</span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-gold font-cairo font-bold text-sm">
                            {t.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-pearl font-cairo font-semibold text-sm">
                            {t.name}
                          </p>
                          <p className="text-pearl-muted text-xs font-cairo">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              aria-label="السابق"
              className="absolute -right-2 sm:-right-4 top-[45%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-gold/10 border border-gold/30 hover:bg-gold/20 hover:border-gold/60 flex items-center justify-center cursor-pointer transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 text-gold" />
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              aria-label="التالي"
              className="absolute -left-2 sm:-left-4 top-[45%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-gold/10 border border-gold/30 hover:bg-gold/20 hover:border-gold/60 flex items-center justify-center cursor-pointer transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-gold" />
            </button>

            {/* Pagination */}
            <div className="testimonial-pagination flex items-center justify-center gap-2 mt-2" />
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gold/90 hover:bg-gold flex items-center justify-center z-50 cursor-pointer transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                closeModal();
              }}
            >
              <X className="w-6 h-6 text-onyx" />
            </motion.button>

            {/* Customer Name */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.1 }}
              className="absolute top-6 left-6 px-4 py-2 rounded-full bg-gold/20 border border-gold/30"
            >
              <span className="text-gold font-cairo font-semibold">
                صورة من {selectedName}
              </span>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar bg-onyx-medium rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[150vh]">
                <Image
                  src={selectedImage}
                  alt="صورة العميل"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>

            {/* Hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-6 text-pearl/50 text-sm font-cairo"
            >
              اضغط في أي مكان للإغلاق
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Testimonials Slider Styles */}
      <style>{`
        .testimonial-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(212, 175, 55, 0.3);
          border: 1px solid rgba(212, 175, 55, 0.4);
          cursor: pointer;
          display: inline-block;
          transition: all 0.3s ease;
        }
        .testimonial-bullet:hover {
          background: rgba(212, 175, 55, 0.5);
          transform: scale(1.2);
        }
        .testimonial-bullet-active {
          background: #D4AF37 !important;
          border-color: #D4AF37 !important;
          transform: scale(1.3) !important;
          box-shadow: 0 0 8px rgba(212, 175, 55, 0.5);
        }
      `}</style>
    </>
  );
}

