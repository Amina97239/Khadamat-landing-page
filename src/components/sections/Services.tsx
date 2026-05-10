"use client";

import { motion } from "framer-motion";
import { Droplet, Zap, Brush, Wind, Hammer, Home } from "lucide-react";

const services = [
  {
    title: "السباكة",
    description: "إصلاح التسريبات، تركيب الأدوات الصحية، وصيانة شاملة.",
    icon: Droplet,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "الكهرباء",
    description: "تركيب الإضاءة، إصلاح الأعطال، وتأسيس الشبكات الكهربائية.",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "التكييف",
    description: "تنظيف، شحن فريون، وصيانة جميع أنواع المكيفات.",
    icon: Wind,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "التنظيف",
    description: "تنظيف عميق للمنازل، الشقق، والواجهات الخارجية.",
    icon: Home,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "الدهان",
    description: "تجديد ألوان الجدران بلمسة احترافية وعصرية.",
    icon: Brush,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "النجارة والصيانة",
    description: "تصليح الأثاث، تركيب الأبواب، وأعمال النجارة العامة.",
    icon: Hammer,
    color: "bg-orange-100 text-orange-600",
  },
];

export const Services = () => {
  return (
    <section className="bg-white py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">خدماتنا المتميزة</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">نقدم مجموعة واسعة من الخدمات لتلبية جميع احتياجات منزلك بكفاءة واحترافية.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
