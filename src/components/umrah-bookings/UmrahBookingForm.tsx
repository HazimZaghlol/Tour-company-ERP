import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface UmrahBookingFormData {
  bookingNumber: string;
  customerName: string;
  agentName: string;
  packageType: string;
  departureDate: string;
  returnDate: string;
  numberOfPilgrims: string;
  totalAmount: string;
  paidAmount: string;
  flightNumber: string;
  hotelName: string;
  roomType: string;
  visaStatus: string;
  transportationType: string;
  specialRequests: string;
}

interface UmrahBookingFormProps {
  booking?: any;
  onSubmit?: (data: UmrahBookingFormData) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function UmrahBookingForm({ booking, onSubmit, onClose, isLoading }: UmrahBookingFormProps) {
  const form = useForm<UmrahBookingFormData>({
    defaultValues: {
      bookingNumber: booking?.bookingNumber || "",
      customerName: booking?.customerName || "",
      agentName: booking?.agentName || "",
      packageType: booking?.packageType || "",
      departureDate: booking?.departureDate || "",
      returnDate: booking?.returnDate || "",
      numberOfPilgrims: booking?.numberOfPilgrims || "",
      totalAmount: booking?.totalAmount || "",
      paidAmount: booking?.paidAmount || "",
      flightNumber: booking?.flightNumber || "",
      hotelName: booking?.hotelName || "",
      roomType: booking?.roomType || "",
      visaStatus: booking?.visaStatus || "",
      transportationType: booking?.transportationType || "",
      specialRequests: booking?.specialRequests || "",
    },
  });

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit!)} dir="rtl">
        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="bookingNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رقم الحجز</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="رقم الحجز" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="customerName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>اسم العميل</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="اسم العميل" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="agentName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المندوب</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر المندوب" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="فاطمة علي">فاطمة علي</SelectItem>
                      <SelectItem value="أحمد محمد">أحمد محمد</SelectItem>
                      <SelectItem value="محمد السالم">محمد السالم</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="packageType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع الباقة</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع الباقة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="عمرة 3 أيام">عمرة 3 أيام</SelectItem>
                      <SelectItem value="عمرة 7 أيام">عمرة 7 أيام</SelectItem>
                      <SelectItem value="عمرة 10 أيام">عمرة 10 أيام</SelectItem>
                      <SelectItem value="عمرة 14 يوم">عمرة 14 يوم</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="departureDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تاريخ المغادرة</FormLabel>
                <FormControl>
                  <Input {...field} type="date" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="returnDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تاريخ العودة</FormLabel>
                <FormControl>
                  <Input {...field} type="date" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="numberOfPilgrims"
            render={({ field }) => (
              <FormItem>
                <FormLabel>عدد المعتمرين</FormLabel>
                <FormControl>
                  <Input {...field} type="number" placeholder="عدد المعتمرين" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="totalAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المبلغ الإجمالي</FormLabel>
                <FormControl>
                  <Input {...field} type="number" placeholder="المبلغ الإجمالي" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="paidAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المبلغ المدفوع</FormLabel>
                <FormControl>
                  <Input {...field} type="number" placeholder="المبلغ المدفوع" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="flightNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رقم الرحلة</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="رقم رحلة الطيران" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="hotelName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>اسم الفندق</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="اسم الفندق" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="roomType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع الغرفة</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع الغرفة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="مفرد">مفرد</SelectItem>
                      <SelectItem value="مزدوج">مزدوج</SelectItem>
                      <SelectItem value="ثلاثي">ثلاثي</SelectItem>
                      <SelectItem value="رباعي">رباعي</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="visaStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel>حالة التأشيرة</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر حالة التأشيرة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="تحت المراجعة">تحت المراجعة</SelectItem>
                      <SelectItem value="موافقة مبدئية">موافقة مبدئية</SelectItem>
                      <SelectItem value="صادرة">صادرة</SelectItem>
                      <SelectItem value="مرفوضة">مرفوضة</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="transportationType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع النقل</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع النقل" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="حافلة">حافلة</SelectItem>
                      <SelectItem value="سيارة خاصة">سيارة خاصة</SelectItem>
                      <SelectItem value="قطار الحرمين">قطار الحرمين</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="specialRequests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>طلبات خاصة</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="طلبات خاصة أو ملاحظات" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "جاري الحفظ..." : booking ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
