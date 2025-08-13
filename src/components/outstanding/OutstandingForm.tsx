import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface OutstandingFormData {
  customerName: string;
  contactPhone: string;
  bookingNumber: string;
  bookingType: string;
  totalAmount: string;
  paidAmount: string;
  remainingAmount: string;
  dueDate: string;
  lastPaymentDate: string;
  status: string;
  followUpNotes: string;
}

interface OutstandingFormProps {
  outstanding?: any;
  onSubmit?: (data: OutstandingFormData) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function OutstandingForm({ outstanding, onSubmit, onClose, isLoading }: OutstandingFormProps) {
  const form = useForm<OutstandingFormData>({
    defaultValues: {
      customerName: outstanding?.customerName || "",
      contactPhone: outstanding?.contactPhone || "",
      bookingNumber: outstanding?.bookingNumber || "",
      bookingType: outstanding?.bookingType || "",
      totalAmount: outstanding?.totalAmount || "",
      paidAmount: outstanding?.paidAmount || "",
      remainingAmount: outstanding?.remainingAmount || "",
      dueDate: outstanding?.dueDate || "",
      lastPaymentDate: outstanding?.lastPaymentDate || "",
      status: outstanding?.status || "مستحق",
      followUpNotes: outstanding?.followUpNotes || "",
    },
  });

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit!)} dir="rtl">
        <div className="grid grid-cols-2 gap-4">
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
            name="contactPhone"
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

        <div className="grid grid-cols-2 gap-4">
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
            name="bookingType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع الحجز</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع الحجز" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="حجز عمرة">حجز عمرة</SelectItem>
                      <SelectItem value="رحلة يوم واحد">رحلة يوم واحد</SelectItem>
                      <SelectItem value="خدمات إضافية">خدمات إضافية</SelectItem>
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
            name="remainingAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المبلغ المستحق</FormLabel>
                <FormControl>
                  <Input {...field} type="number" placeholder="المبلغ المستحق" readOnly className="bg-gray-50" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="dueDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تاريخ الاستحقاق</FormLabel>
                <FormControl>
                  <Input {...field} type="date" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastPaymentDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>آخر دفعة</FormLabel>
                <FormControl>
                  <Input {...field} type="date" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الحالة</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="مستحق">مستحق</SelectItem>
                    <SelectItem value="متأخر">متأخر</SelectItem>
                    <SelectItem value="تحت المتابعة">تحت المتابعة</SelectItem>
                    <SelectItem value="تم التسوية">تم التسوية</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="followUpNotes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ملاحظات المتابعة</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="ملاحظات المتابعة والتواصل مع العميل" />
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
            {isLoading ? "جاري الحفظ..." : outstanding ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
