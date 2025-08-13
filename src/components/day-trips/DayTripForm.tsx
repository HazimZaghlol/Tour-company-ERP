import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface DayTripFormData {
  bookingNumber: string;
  customerName: string;
  customerPhone: string;
  destination: string;
  tripDate: string;
  numberOfPeople: string;
  totalAmount: string;
  paidAmount: string;
  paymentMethod: string;
  pickupLocation: string;
  pickupTime: string;
  specialRequests: string;
}

interface DayTripFormProps {
  trip?: any;
  onSubmit?: (data: DayTripFormData) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function DayTripForm({ trip, onSubmit, onClose, isLoading }: DayTripFormProps) {
  const form = useForm<DayTripFormData>({
    defaultValues: {
      bookingNumber: trip?.bookingNumber || "",
      customerName: trip?.customerName || "",
      customerPhone: trip?.customerPhone || "",
      destination: trip?.destination || "",
      tripDate: trip?.tripDate || "",
      numberOfPeople: trip?.numberOfPeople || "",
      totalAmount: trip?.totalAmount || "",
      paidAmount: trip?.paidAmount || "",
      paymentMethod: trip?.paymentMethod || "",
      pickupLocation: trip?.pickupLocation || "",
      pickupTime: trip?.pickupTime || "",
      specialRequests: trip?.specialRequests || "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit!)} className="space-y-4" dir="rtl">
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
            name="customerPhone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رقم الهاتف</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="رقم الهاتف" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الوجهة</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الوجهة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="مدائن صالح">مدائن صالح</SelectItem>
                      <SelectItem value="العلا">العلا</SelectItem>
                      <SelectItem value="الطائف">الطائف</SelectItem>
                      <SelectItem value="أبها">أبها</SelectItem>
                      <SelectItem value="الباحة">الباحة</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tripDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تاريخ الرحلة</FormLabel>
                <FormControl>
                  <Input {...field} type="date" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="numberOfPeople"
            render={({ field }) => (
              <FormItem>
                <FormLabel>عدد الأشخاص</FormLabel>
                <FormControl>
                  <Input {...field} type="number" placeholder="عدد الأشخاص" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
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
          <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
              <FormItem>
                <FormLabel>طريقة الدفع</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر طريقة الدفع" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="نقدي">نقدي</SelectItem>
                      <SelectItem value="بطاقة ائتمان">بطاقة ائتمان</SelectItem>
                      <SelectItem value="تحويل بنكي">تحويل بنكي</SelectItem>
                      <SelectItem value="مدى">مدى</SelectItem>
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
            name="pickupLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نقطة الانطلاق</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="نقطة الانطلاق" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pickupTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>وقت الانطلاق</FormLabel>
                <FormControl>
                  <Input {...field} type="time" />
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
            {isLoading ? "جاري الحفظ..." : trip ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
