"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { providerSchema, type ProviderFormValues } from "@/lib/validations";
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

const serviceTypes = [
  { value: "سباكة", label: "سباكة" },
  { value: "كهرباء", label: "كهرباء" },
  { value: "تنظيف", label: "تنظيف" },
  { value: "تكييف", label: "تكييف" },
  { value: "دهانات", label: "دهانات" },
  { value: "أخرى", label: "أخرى" },
];

export const ServiceProviderForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(providerSchema),
  });

  const onSubmit = async (data: ProviderFormValues) => {
    setIsLoading(true);
    try {
      const { error } = await supabase.from("providers").insert([data]);

      if (error) throw error;

      toast.success("شكراً لانضمامك! سنقوم بمراجعة طلبك والتواصل معك.");
      reset();
    } catch (error: any) {
      console.error("Error submitting provider form:", error);
      toast.error("عذراً، حدث خطأ أثناء التسجيل. يرجى المحاولة لاحقاً.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        label="الاسم الكامل"
        placeholder="أدخل اسمك أو اسم الشركة"
        {...register("name")}
        error={errors.name?.message as string}
      />
      <Input
        label="رقم الهاتف"
        placeholder="مثال: 05XXXXXXXX"
        {...register("phone")}
        error={errors.phone?.message as string}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="المدينة"
          options={cities}
          {...register("city")}
          error={errors.city?.message as string}
        />
        <Select
          label="نوع الخدمة المقدمة"
          options={serviceTypes}
          {...register("service_type")}
          error={errors.service_type?.message as string}
        />
      </div>
      <Input
        label="سنوات الخبرة"
        type="number"
        placeholder="مثال: 5"
        {...register("years_experience")}
        error={errors.years_experience?.message as string}
      />
      <Button type="submit" variant="secondary" className="w-full" isLoading={isLoading}>
        تقديم الطلب
      </Button>
    </form>
  );
};
