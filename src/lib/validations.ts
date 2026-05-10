import * as z from "zod";

export const customerSchema = z.object({
  name: z.string().min(2, { message: "الاسم يجب أن يكون أكثر من حرفين" }),
  phone: z.string().min(8, { message: "رقم الهاتف غير صحيح" }),
  city: z.string().min(2, { message: "يرجى اختيار المدينة" }),
  service_needed: z.string().min(2, { message: "يرجى اختيار الخدمة المطلوبة" }),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;

export const providerSchema = z.object({
  name: z.string().min(2, { message: "الاسم يجب أن يكون أكثر من حرفين" }),
  phone: z.string().min(8, { message: "رقم الهاتف غير صحيح" }),
  city: z.string().min(2, { message: "يرجى اختيار المدينة" }),
  service_type: z.string().min(2, { message: "يرجى اختيار نوع الخدمة" }),
  years_experience: z.coerce.number().min(0, { message: "يرجى إدخال عدد سنوات الخبرة" }),
});

export type ProviderFormValues = z.infer<typeof providerSchema>;
