"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CustomerForm } from "./CustomerForm";
import { ServiceProviderForm } from "./ServiceProviderForm";
import { User, Briefcase } from "lucide-react";

export const RegistrationSection = () => {
  const [activeTab, setActiveTab] = useState<"customer" | "provider">("customer");

  return (
    <section id="register" className="py-24 bg-white">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ابدأ معنا اليوم</h2>
            <p className="text-gray-600">اختر نوع التسجيل المناسب لك وكن جزءاً من منصتنا</p>
          </div>

          <div className="bg-gray-50 p-2 rounded-2xl flex mb-12 shadow-inner">
            <button
              onClick={() => setActiveTab("customer")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl transition-all ${
                activeTab === "customer"
                  ? "bg-white text-blue-600 shadow-sm font-bold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <User size={20} />
              سجل كعميل
            </button>
            <button
              onClick={() => setActiveTab("provider")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl transition-all ${
                activeTab === "provider"
                  ? "bg-white text-blue-600 shadow-sm font-bold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Briefcase size={20} />
              انضم كمقدم خدمة
            </button>
          </div>

          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {activeTab === "customer" ? (
                <motion.div
                  key="customer-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <CustomerForm />
                </motion.div>
              ) : (
                <motion.div
                  key="provider-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ServiceProviderForm />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
