import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { CreateHotelBody } from "@/types/hotels";
import { hotelSchema } from "@/lib/validator";
import type { Hotel } from "@/types/hotels";
import { Combobox } from "../ui/combobox";
import { useCitiesQuery, useGovernoratesQuery } from "@/hooks/useGovernate";

interface HotelFormProps {
  hotel?: Hotel | null;
  onSubmit: (data: CreateHotelBody) => void;
  isLoading?: boolean;
}

export function HotelForm({ hotel, onSubmit, isLoading }: HotelFormProps) {
  const form = useForm<CreateHotelBody>({
    resolver: zodResolver(hotelSchema),
    defaultValues: {
      name: hotel?.name || "",
      governorate: hotel?.governorate || "",
      city: hotel?.city || "",
      stars: hotel?.stars?.toString() || "1",
      email: hotel?.email || "",
      phones: hotel?.phones?.map((p) => p.number) || [],
    },
  });

  const handleSubmit = (data: CreateHotelBody) => {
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
                <FormLabel>اسم الفندق</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="أدخل اسم الفندق" />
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
            name="stars"
            render={({ field }) => (
              <FormItem>
                <FormLabel>عدد النجوم</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر عدد النجوم" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <SelectItem key={star} value={star.toString()}>
                        {star} نجوم
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>البريد الإلكتروني</FormLabel>
              <FormControl>
                <Input {...field} type="email" placeholder="أدخل البريد الإلكتروني" />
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

        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "جاري الحفظ..." : hotel ? "تحديث" : "إضافة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
