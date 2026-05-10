"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerSchema, type CustomerFormValues } from "@/lib/validations";
import { supabase } from "@/lib/supabase";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";

const cities = [
  { value: "الرياض", label: "الرياض" },
  { value: "جدة", label: "جدة" },
  { value: "الدمام", label: "الدمام" },
  { value: "مكة المكرمة", label: "مكة المكرمة" },
  { value: "المدينة المنورة", label: "المدينة المنورة" },
];

const services = [
  { value: "سباكة", label: "سباكة" },
  { value: "كهرباء", label: "كهرباء" },
  { value: "تنظيف", label: "تنظيف" },
  { value: "تكييف", label: "تكييف" },
  { value: "دهانات", label: "دهانات" },
  { value: "أخرى", label: "أخرى" },
];

export const CustomerForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
  });

  const onSubmit = async (data: CustomerFormValues) => {
    setIsLoading(true);
    try {
      const { error } = await supabase.from("customers").insert([data]);

      if (error) throw error;

      toast.success("تم تسجيل طلبك بنجاح! سنتواصل معك قريباً.");
      reset();
    } catch (error: any) {
      console.error("Error submitting customer form:", error);
      toast.error("عذراً، حدث خطأ أثناء التسجيل. يرجى المحاولة لاحقاً.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        label="الاسم الكامل"
        placeholder="أدخل اسمك هنا"
        {...register("name")}
        error={errors.name?.message}
      />
      <Input
        label="رقم الهاتف"
        placeholder="مثال: 05XXXXXXXX"
        {...register("phone")}
        error={errors.phone?.message}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="المدينة"
          options={cities}
          {...register("city")}
          error={errors.city?.message}
        />
        <Select
          label="الخدمة المطلوبة"
          options={services}
          {...register("service_needed")}
          error={errors.service_needed?.message}
        />
      </div>
      <Button type="submit" className="w-full" isLoading={isLoading}>
        إرسال الطلب
      </Button>
    </form>
  );
};
