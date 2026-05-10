"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, HeartHandshake, Lock } from "lucide-react";

const features = [
  {
    title: "مقدمو خدمات موثوقون",
    description: "نقوم بفحص ومراجعة جميع الفنيين لضمان تقديم أفضل خدمة لك.",
    icon: ShieldCheck,
  },
  {
    title: "حجز سهل وسريع",
    description: "واجهة مستخدم بسيطة تمكنك من طلب الخدمة في أقل من دقيقة.",
    icon: Clock,
  },
  {
    title: "دعم فني متواصل",
    description: "فريقنا متواجد دائماً لمساعدتك وضمان رضاك التام عن الخدمة.",
    icon: HeartHandshake,
  },
  {
    title: "تجربة آمنة",
    description: "نحن نضمن لك الشفافية والأمان في كل تعاملاتك عبر المنصة.",
    icon: Lock,
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="bg-gray-50 py-24">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">لماذا تختار منصة "خدمات" لصيانة منزلك؟</h2>
            <p className="text-gray-600 mb-8 text-lg">نحن نهتم بأدق التفاصيل لنوفر لك راحة البال وجودة العمل التي تستحقها.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-blue-600 border border-gray-100">
                      <feature.icon size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-blue-100 rounded-3xl rotate-3 absolute inset-0 -z-10" />
            <div className="aspect-square bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex items-center justify-center p-12">
               <div className="text-center">
                 <div className="text-6xl font-black text-blue-600 mb-4">+500</div>
                 <div className="text-xl font-bold text-gray-900 mb-2">فني متخصص موثوق</div>
                 <div className="text-gray-500 italic">مستعدون لخدمتكم في أي وقت</div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
