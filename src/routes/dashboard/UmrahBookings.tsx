import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Edit, Trash2, Eye, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UmrahBookingForm } from "@/components/umrah-bookings/UmrahBookingForm";

export const Route = createFileRoute("/dashboard/UmrahBookings")({
  component: UmrahBookings,
});
function UmrahBookings() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data for display
  const umrahBookings = [
    {
      id: 1,
      bookingNumber: "UM001",
      customerName: "محمد أحمد السالم",
      agentName: "فاطمة علي",
      packageType: "عمرة 7 أيام",
      departureDate: "2024-02-15",
      returnDate: "2024-02-22",
      numberOfPilgrims: 2,
      totalAmount: 8000,
      paidAmount: 4000,
      remainingAmount: 4000,
      status: "مؤكد",
      paymentStatus: "دفع جزئي",
    },
    {
      id: 2,
      bookingNumber: "UM002",
      customerName: "سارة محمد",
      agentName: "أحمد محمد",
      packageType: "عمرة 10 أيام",
      departureDate: "2024-03-01",
      returnDate: "2024-03-11",
      numberOfPilgrims: 4,
      totalAmount: 16000,
      paidAmount: 16000,
      remainingAmount: 0,
      status: "مؤكد",
      paymentStatus: "مدفوع",
    },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">حجوزات العمرة</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="ml-2 h-4 w-4" />
              إضافة حجز عمرة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>إضافة حجز عمرة جديد</DialogTitle>
            </DialogHeader>
            <UmrahBookingForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الحجوزات</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">+12% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الحجوزات المؤكدة</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78</div>
            <p className="text-xs text-muted-foreground">+8% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الإيرادات</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">890,000 جنيه</div>
            <p className="text-xs text-muted-foreground">+18% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المبالغ المستحقة</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125,000 جنيه</div>
            <p className="text-xs text-muted-foreground">-3% من الشهر الماضي</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة حجوزات العمرة</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="البحث عن حجز..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>رقم الحجز</TableHead>
                <TableHead>اسم العميل</TableHead>
                <TableHead>المندوب</TableHead>
                <TableHead>نوع الباقة</TableHead>
                <TableHead>تاريخ المغادرة</TableHead>
                <TableHead>تاريخ العودة</TableHead>
                <TableHead>عدد المعتمرين</TableHead>
                <TableHead>المبلغ الإجمالي</TableHead>
                <TableHead>المبلغ المدفوع</TableHead>
                <TableHead>المبلغ المتبقي</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {umrahBookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.bookingNumber}</TableCell>
                  <TableCell>{booking.customerName}</TableCell>
                  <TableCell>{booking.agentName}</TableCell>
                  <TableCell>{booking.packageType}</TableCell>
                  <TableCell>{booking.departureDate}</TableCell>
                  <TableCell>{booking.returnDate}</TableCell>
                  <TableCell>{booking.numberOfPilgrims}</TableCell>
                  <TableCell>{booking.totalAmount} ريال</TableCell>
                  <TableCell>{booking.paidAmount} ريال</TableCell>
                  <TableCell>{booking.remainingAmount} ريال</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        booking.status === "مؤكد" ? "bg-green-100 text-green-800" : booking.status === "في الانتظار" ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
