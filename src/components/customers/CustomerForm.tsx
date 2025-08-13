import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { customerSchema } from "@/lib/validator";
import type { CustomerFormData } from "@/types";
import type { Client } from "@/types/customers";
import { useCitiesQuery, useGovernoratesQuery } from "@/hooks/useGovernate";
import { Combobox } from "../ui/combobox";

interface CustomerFormProps {
  client?: Client | null;
  onSubmit: (data: CustomerFormData) => void;
  isLoading?: boolean;
}

export function CustomerForm({ client, onSubmit, isLoading }: CustomerFormProps) {
  const form = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: client?.name || "",
      idNumber: client?.idNumber || "",
      city: client?.city || "",
      governorate: client?.governorate || "",
      phones: client?.phones?.map((p) => p.number) || [],
      addresses: client?.addresses?.map((a) => a.address) || [],
    },
  });

  const handleSubmit = (data: CustomerFormData) => {
    onSubmit(data);
  };

  const { data: governorates = [] } = useGovernoratesQuery();
  const { data: cities = [] } = useCitiesQuery(form.watch("governorate"));

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4" dir="rtl">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الاسم الكامل</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="أدخل الاسم الكامل" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="idNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الرقم القومي</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="أدخل الرقم القومي" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="governorate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المحافظة</FormLabel>
                <FormControl>
                  <Combobox
                    options={governorates.map((g) => ({
                      label: g,
                      value: g,
                    }))}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="اختر المحافظة"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => {
              const selectedGovernorate = form.watch("governorate");
              const isDisabled = !selectedGovernorate;

              return (
                <FormItem>
                  <FormLabel>المدينة</FormLabel>
                  <FormControl>
                    <Combobox
                      options={cities.map((city) => ({
                        label: city,
                        value: city,
                      }))}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="اختر المدينة"
                      disabled={isDisabled}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />
        </div>

        <FormField
          control={form.control}
          name="phones"
          render={({ field }) => (
            <FormItem>
              <FormLabel>أرقام التواصل</FormLabel>
              <FormControl>
                <div className="space-y-2">
                  {field.value.map((phone, index) => (
                    <Input
                      key={index}
                      value={phone}
                      onChange={(e) => {
                        const updatedPhones = [...field.value];
                        updatedPhones[index] = e.target.value;
                        field.onChange(updatedPhones);
                      }}
                      placeholder={`رقم ${index + 1}`}
                    />
                  ))}
                  <Button type="button" variant="outline" onClick={() => field.onChange([...field.value, ""])}>
                    + إضافة رقم
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="addresses"
          render={({ field }) => (
            <FormItem>
              <FormLabel>العناوين (مفصولة بفاصلة)</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="أدخل العناوين مثل: عنوان1, عنوان2" onChange={(e) => field.onChange(e.target.value.split(",").map((a) => a.trim()))} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "جاري الحفظ..." : client ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
