import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Client } from "@/types/customers";

import { User, Mail, Phone, Globe, CreditCard, Calendar, ShoppingBag, DollarSign } from "lucide-react";

interface CustomerDetailsProps {
  customer: Client;
}

export function CustomerDetails({ customer }: CustomerDetailsProps) {
  return (
    <div className="space-y-6" dir="rtl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            المعلومات الشخصية
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                الاسم الكامل
              </div>
              <p className="font-medium">{customer.name}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                البريد الإلكتروني
              </div>
              <p className="font-medium">{customer.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                رقم الهاتف
              </div>
              <p className="font-medium">{customer.phone}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="w-4 h-4" />
                الجنسية
              </div>
              <p className="font-medium">{customer.nationality}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CreditCard className="w-4 h-4" />
              رقم الجواز
            </div>
            <p className="font-medium">{customer.passportNumber}</p>
          </div>

          <div className="space-y-2">
            <div className="text-sm text-muted-foreground">العنوان</div>
            <p className="font-medium">{customer.address}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            إحصائيات العميل
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                تاريخ التسجيل
              </div>
              <Badge variant="outline">{customer.createdAt}</Badge>
            </div>

            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <ShoppingBag className="w-4 h-4" />
                عدد الحجوزات
              </div>
              <Badge variant="secondary">{customer.totalBookings}</Badge>
            </div>

            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="w-4 h-4" />
                إجمالي الإنفاق
              </div>
              <Badge variant="default">{customer.totalSpent.toLocaleString()} ريال</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
