import z from "zod";

export const customerSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون أكثر من حرفين"),
  idNumber: z.string().min(14, "رقم الهوية يجب أن يكون 6 أحرف على الأقل"),
  city: z.string().min(3, "المدينة مطلوبة"),
  governorate: z.string().min(2, "المحافظة مطلوبة"),
  phones: z.array(z.string().min(11, "رقم الهاتف يجب أن يكون 11 أرقام على الأقل")).min(1, "يجب إدخال رقم هاتف واحد على الأقل"),
  addresses: z.array(z.string().min(5, "العنوان يجب أن يكون أكثر من 5 أحرف")).min(1, "يجب إدخال عنوان واحد على الأقل"),
});

export const hotelSchema = z.object({
  name: z.string().min(2, "اسم الفندق يجب أن يكون أكثر من حرفين"),
  governorate: z.string().min(2, "المحافظة مطلوبة"),
  city: z.string().min(2, "المدينة مطلوبة"),
  stars: z.string().regex(/^[1-5]$/, "عدد النجوم يجب أن يكون من 1 إلى 5"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  phones: z.array(z.string().min(10, "رقم الهاتف يجب أن يكون 10 أرقام على الأقل")).min(1, "يجب إدخال رقم هاتف واحد على الأقل"),
});

export const companySchema = z.object({
  name: z.string().min(1, "الاسم مطلوب"),
  email: z.string().email("البريد الإلكتروني غير صالح"),
  governorate: z.string().min(1, "المحافظة مطلوبة"),
  city: z.string().min(1, "المدينة مطلوبة"),
  address: z.string().min(1, "العنوان مطلوب"),
  phones: z.array(z.string().min(10, "رقم الهاتف يجب أن يكون 10 أرقام على الأقل")).min(1, "يجب إدخال رقم هاتف واحد على الأقل"),
});

export const bookingSchema = z
  .object({
    customerName: z.string().min(2, "اسم العميل يجب أن يكون أكثر من حرفين"),
    customerPhone: z.string().min(10, "رقم الهاتف يجب أن يكون 10 أرقام على الأقل"),
    customerEmail: z.string().email("البريد الإلكتروني غير صحيح").optional().or(z.literal("")),
    hotel: z.string().min(2, "اسم الفندق مطلوب"),
    roomType: z.string().min(1, "نوع الغرفة مطلوب"),
    checkIn: z.date().refine((date) => date !== undefined, {
      message: "تاريخ الوصول مطلوب",
    }),
    checkOut: z.date().refine((date) => date !== undefined, {
      message: "تاريخ المغادرة مطلوب",
    }),
    numberOfGuests: z.number().min(1, "عدد النزلاء يجب أن يكون 1 على الأقل"),
    numberOfRooms: z.number().min(1, "عدد الغرف يجب أن يكون 1 على الأقل"),
    totalAmount: z.number().min(0, "المبلغ الإجمالي يجب أن يكون أكبر من صفر"),
    paidAmount: z.number().min(0, "المبلغ المدفوع يجب أن يكون أكبر من أو يساوي صفر"),
    status: z.enum(["confirmed", "pending", "cancelled"]),
    paymentStatus: z.enum(["paid", "partial", "pending"]),
    specialRequests: z.string().optional(),
    bookingSource: z.string().min(1, "مصدر الحجز مطلوب"),
    agentName: z.string().optional(),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: "تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول",
    path: ["checkOut"],
  })
  .refine((data) => data.paidAmount <= data.totalAmount, {
    message: "المبلغ المدفوع لا يمكن أن يكون أكبر من المبلغ الإجمالي",
    path: ["paidAmount"],
  });

export const umrahAgentSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  city: z.string().min(3, "المدينة مطلوبة"),
  governorate: z.string().min(1, "المحافظة مطلوبة"),
  phones: z.array(z.string().min(6, "رقم الهاتف غير صحيح")).min(1, "يجب إدخال رقم هاتف واحد على الأقل"),
});
