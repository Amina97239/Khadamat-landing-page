"use client";

import { motion } from "framer-motion";
import { Search, CalendarCheck, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "تصفح الخدمات",
    description: "اختر الخدمة التي تحتاجها من قائمة خدماتنا المتنوعة.",
    icon: Search,
  },
  {
    title: "احجز موعدك",
    description: "حدد الوقت المناسب لك وأدخل تفاصيل طلبك بسهولة.",
    icon: CalendarCheck,
  },
  {
    title: "استلم الخدمة",
    description: "سيصلك فني متخصص لتنفيذ المهمة بأعلى جودة.",
    icon: CheckCircle2,
  },
];

export const HowItWorks = () => {
  return (
    <section className="bg-blue-600 py-24 text-white">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">كيف يعمل "خدمات"؟</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">ثلاث خطوات بسيطة تفصلك عن الحصول على أفضل خدمة صيانة لمنزلك.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="text-center relative"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6 border border-white/30">
                <step.icon size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-blue-100 leading-relaxed">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[-20%] w-full h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
