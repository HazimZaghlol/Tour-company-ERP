import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface AccountEntryFormData {
  date: string;
  type: string;
  description: string;
  amount: string;
  category: string;
  reference: string;
  notes: string;
}

interface AccountEntryFormProps {
  entry?: any;
  onSubmit?: (data: AccountEntryFormData) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function AccountEntryForm({ entry, onSubmit, onClose, isLoading }: AccountEntryFormProps) {
  const form = useForm<AccountEntryFormData>({
    defaultValues: {
      date: entry?.date || "",
      type: entry?.type || "",
      description: entry?.description || "",
      amount: entry?.amount || "",
      category: entry?.category || "",
      reference: entry?.reference || "",
      notes: entry?.notes || "",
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
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع القيد</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع القيد" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="إيراد">إيراد</SelectItem>
                      <SelectItem value="مصروف">مصروف</SelectItem>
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
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الوصف</FormLabel>
              <FormControl>
                <Input {...field} placeholder="وصف القيد المحاسبي" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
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
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الفئة</FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الفئة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="حجوزات العمرة">حجوزات العمرة</SelectItem>
                      <SelectItem value="رحلات اليوم الواحد">رحلات اليوم الواحد</SelectItem>
                      <SelectItem value="النقل والمواصلات">النقل والمواصلات</SelectItem>
                      <SelectItem value="الإقامة والفنادق">الإقامة والفنادق</SelectItem>
                      <SelectItem value="رواتب الموظفين">رواتب الموظفين</SelectItem>
                      <SelectItem value="مصاريف إدارية">مصاريف إدارية</SelectItem>
                      <SelectItem value="تسويق وإعلان">تسويق وإعلان</SelectItem>
                      <SelectItem value="أخرى">أخرى</SelectItem>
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
          name="reference"
          render={({ field }) => (
            <FormItem>
              <FormLabel>رقم المرجع</FormLabel>
              <FormControl>
                <Input {...field} placeholder="رقم المرجع أو الفاتورة" />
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
            {isLoading ? "جاري الحفظ..." : entry ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
