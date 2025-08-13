import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface IncomeFormData {
  date: string;
  amount: string;
  description: string;
  category: string;
  paymentMethod: string;
  customer: string;
  reference: string;
  agent: string;
  notes: string;
}

interface IncomeFormProps {
  income?: any;
  onSubmit?: (data: IncomeFormData) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function IncomeForm({ income, onSubmit, onClose, isLoading }: IncomeFormProps) {
  const form = useForm<IncomeFormData>({
    defaultValues: {
      date: income?.date || "",
      amount: income?.amount || "",
      description: income?.description || "",
      category: income?.category || "",
      paymentMethod: income?.paymentMethod || "",
      customer: income?.customer || "",
      reference: income?.reference || "",
      agent: income?.agent || "",
      notes: income?.notes || "",
    },
  });

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit!)} dir="rtl">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>التاريخ</FormLabel>
                <FormControl>
                  <Input {...field} type="date" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المبلغ</FormLabel>
                <FormControl>
                  <Input {...field} type="number" placeholder="المبلغ بالريال" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>وصف الإيراد</FormLabel>
              <FormControl>
                <Input {...field} placeholder="اكتب وصف الإيراد" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الفئة</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر فئة الإيراد" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="حجوزات العمرة">حجوزات العمرة</SelectItem>
                      <SelectItem value="رحلات اليوم الواحد">رحلات اليوم الواحد</SelectItem>
                      <SelectItem value="خدمات إضافية">خدمات إضافية</SelectItem>
                      <SelectItem value="رسوم إلغاء">رسوم إلغاء</SelectItem>
                      <SelectItem value="رسوم تعديل">رسوم تعديل</SelectItem>
                      <SelectItem value="عمولات">عمولات</SelectItem>
                      <SelectItem value="أخرى">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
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
                      <SelectItem value="شيك">شيك</SelectItem>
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
            name="customer"
            render={({ field }) => (
              <FormItem>
                <FormLabel>العميل</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="اسم العميل" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="reference"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رقم المرجع</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="رقم الحجز أو المرجع" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="agent"
          render={({ field }) => (
            <FormItem>
              <FormLabel>المندوب المسؤول</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المندوب" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="فاطمة علي">فاطمة علي</SelectItem>
                    <SelectItem value="محمد السالم">محمد السالم</SelectItem>
                    <SelectItem value="أحمد محمد">أحمد محمد</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ملاحظات</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="ملاحظات إضافية" />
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
            {isLoading ? "جاري الحفظ..." : income ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
