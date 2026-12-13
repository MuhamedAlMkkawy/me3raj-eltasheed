import * as yup from "yup";

export const useContactSchema = () => {
  return yup.object({
    name: yup
      .string()
      .trim()
      .required("يرجى إدخال الاسم الكريم")
      .min(3, "يجب أن لا يقل الاسم عن 3 أحرف")
      .max(60, "يجب أن لا يتجاوز الاسم 60 حرفاً"),

    phone: yup
      .string()
      .trim()
      .required("يرجى إدخال رقم الجوال")
      .matches(/^[0-9+\-\s()]{8,20}$/, "يرجى إدخال رقم جوال صحيح"),

    email: yup
      .string()
      .trim()
      .nullable()
      .transform((v) => (v === "" ? null : v))
      .email("يرجى إدخال بريد إلكتروني صحيح"),

    subject: yup
      .string()
      .trim()
      .required("يرجى إدخال موضوع الطلب أو الخدمة")
      .min(3, "يجب أن لا يقل الموضوع عن 3 أحرف")
      .max(120, "يجب أن لا يتجاوز الموضوع 120 حرفاً"),

    message: yup
      .string()
      .trim()
      .required("يرجى كتابة تفاصيل الاستفسار أو نطاق العمل")
      .min(10, "يجب أن لا تقل التفاصيل عن 10 أحرف")
      .max(2000, "يجب أن لا تتجاوز التفاصيل 2000 حرف"),
  });
};
