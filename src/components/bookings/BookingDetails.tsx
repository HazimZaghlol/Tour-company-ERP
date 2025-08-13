import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Booking } from "@/types/Booking";
import { Calendar, User, Building, CreditCard, MapPin, Star, UserRound } from "lucide-react";

interface BookingDetailsProps {
  booking: Booking;
}

export function BookingDetails({ booking }: BookingDetailsProps) {
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      confirmed: { label: "مؤكد", variant: "default" as const },
      pending: { label: "في الانتظار", variant: "secondary" as const },
      cancelled: { label: "ملغي", variant: "destructive" as const },
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return config ? <Badge variant={config.variant}>{config.label}</Badge> : <Badge>{status}</Badge>;
  };

  const getPaymentStatusBadge = (status: string) => {
    const statusConfig = {
      confirmed: { label: "مدفوع", variant: "default" as const },
      pending: { label: "دفع جزئي", variant: "secondary" as const },
      cancelled: { label: "غير مدفوع", variant: "destructive" as const },
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return config ? <Badge variant={config.variant}>{config.label}</Badge> : <Badge>{status}</Badge>;
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">حجز رقم: {booking.id}</h2>
          <p className="text-muted-foreground">
            تاريخ إنشاء الحجز: {new Date(booking.updatedAt).toLocaleString("ar-EG", { year: "numeric", month: "numeric", day: "numeric" })} |{" "}
            {new Date(booking.updatedAt).toLocaleString("ar-EG", { hour: "numeric", minute: "numeric" })}
          </p>
        </div>
        <div className="flex gap-2">
          {getStatusBadge(booking.status)}
          {getPaymentStatusBadge(booking.status)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              معلومات العميل
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold">{booking.Client.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <UserRound className="h-4 w-4 text-muted-foreground" />
              <span>{booking.Client.idNumber}</span>
            </div>
            {booking.Client.city && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{booking.Client.city}</span>
              </div>
            )}
            {booking.Client.governorate && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{booking.Client.governorate}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Hotel Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              معلومات الفندق
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-y-6">
              <p className="font-semibold">{booking.Hotel.name}</p>
              <p className="text-sm text-muted-foreground">
                {booking.Hotel.city}, {booking.Hotel.governorate}
              </p>
              <p className="text-sm text-muted-foreground flex">
                <Star className="w-4 h-4 text-yellow-500 ml-1 fill-current" />
                {booking.Hotel.stars}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Booking Dates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              تواريخ الحجز
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">تاريخ الوصول</p>
              <p className="font-semibold">{booking.checkInDate}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">تاريخ المغادرة</p>
              <p className="font-semibold">{booking.checkOutDate}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground"> نوع الغرفة / مدة الإقامة</p>
              <p className="font-semibold">
                {booking.rooms.map((room) => (
                  <div key={room.id} className="flex gap-5">
                    <p>نوع الغرفة : {room.roomType}</p>
                    <p>عدد الليالي : {room.nightsCount}</p>
                  </div>
                ))}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              معلومات الدفع
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">طريقة الدفع</p>
              <p className="font-semibold">{booking.paymentMethod}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">المبلغ الإجمالي</p>
              <p className="font-semibold text-lg">{booking.totalSellingPrice} جنيه</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">المبلغ المدفوع</p>
              <div className="flex gap-5">
                <p className="font-semibold text-green-600">{booking.totalPaid} جنيه</p>
                <p className="text-muted-foreground">تاريخ الدفع: {new Date(booking.updatedAt).toLocaleString("ar-EG", { year: "numeric", month: "numeric", day: "numeric" })}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground ">المبلغ المتبقي</p>
              <p className="font-semibold text-red-600">{booking.remainingAmount} جنيه</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>معلومات إضافية</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {booking.Company && (
              <div>
                <p className="text-sm text-muted-foreground">الشركة</p>
                <p className="font-semibold">{booking.Company.name}</p>
              </div>
            )}
            {booking.transportation.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground">وسائل النقل</p>
                <ul className="list-disc pl-4">
                  {booking.transportation.map((item) => (
                    <li key={item.id} className="font-semibold">
                      {item.transportationType}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {booking.notes && (
              <div>
                <p className="text-sm text-muted-foreground">ملاحظات</p>
                <p className="font-semibold">{booking.notes}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
