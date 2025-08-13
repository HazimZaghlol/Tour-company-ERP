import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface ExpenseFormData {
  date: string;
  amount: string;
  description: string;
  category: string;
  paymentMethod: string;
  vendor: string;
  receipt: string;
  approvedBy: string;
  notes: string;
}

interface ExpenseFormProps {
  expense?: any;
  onSubmit?: (data: ExpenseFormData) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function ExpenseForm({ expense, onSubmit, onClose, isLoading }: ExpenseFormProps) {
  const form = useForm<ExpenseFormData>({
    defaultValues: {
      date: expense?.date || "",
      amount: expense?.amount || "",
      description: expense?.description || "",
      category: expense?.category || "",
      paymentMethod: expense?.paymentMethod || "",
      vendor: expense?.vendor || "",
      receipt: expense?.receipt || "",
      approvedBy: expense?.approvedBy || "",
      notes: expense?.notes || "",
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
              <FormLabel>وصف المصروف</FormLabel>
              <FormControl>
                <Input {...field} placeholder="اكتب وصف المصروف" />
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
                      <SelectValue placeholder="اختر فئة المصروف" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="النقل والمواصلات">النقل والمواصلات</SelectItem>
                      <SelectItem value="رواتب الموظفين">رواتب الموظفين</SelectItem>
                      <SelectItem value="الصيانة والإصلاح">الصيانة والإصلاح</SelectItem>
                      <SelectItem value="الإقامة والفنادق">الإقامة والفنادق</SelectItem>
                      <SelectItem value="مصاريف إدارية">مصاريف إدارية</SelectItem>
                      <SelectItem value="تسويق وإعلان">تسويق وإعلان</SelectItem>
                      <SelectItem value="مصاريف تشغيلية">مصاريف تشغيلية</SelectItem>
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
            name="vendor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المورد/الجهة</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="اسم المورد أو الجهة" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="receipt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رقم الفاتورة/الإيصال</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="رقم الفاتورة" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="approvedBy"
          render={({ field }) => (
            <FormItem>
              <FormLabel>اعتمد بواسطة</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر من اعتمد المصروف" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="محمد أحمد">محمد أحمد</SelectItem>
                    <SelectItem value="فاطمة علي">فاطمة علي</SelectItem>
                    <SelectItem value="أحمد محمود">أحمد محمود</SelectItem>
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
            {isLoading ? "جاري الحفظ..." : expense ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
