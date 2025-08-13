import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { Company, CreateCompanyBody } from "@/types/Companies";
import { companySchema } from "@/lib/validator";
import { Combobox } from "../ui/combobox";
import { useCitiesQuery, useGovernoratesQuery } from "@/hooks/useGovernate";

interface CompanyFormProps {
  company?: Company | null;
  onSubmit: (data: CreateCompanyBody) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function CompanyForm({ company, onSubmit,  isLoading }: CompanyFormProps) {
  const form = useForm<CreateCompanyBody>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: company?.name || "",
      phones: company?.phones?.map((p) => p.number) || [""],
      email: company?.email || "",
      address: company?.address || "",
      governorate: company?.governorate || "",
      city: company?.city || "",
    },
  });

  const handleSubmit = (data: CreateCompanyBody) => {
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
                <FormLabel>اسم الشركة</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="اسم الشركة" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
        </div>

        <div className="grid grid-cols-2 gap-4">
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

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>البريد الإلكتروني</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="البريد الإلكتروني" type="email" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>العنوان</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="العنوان الكامل" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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

        <div className="flex justify-end gap-2 pt-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "جاري الحفظ..." : company ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
