import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Edit, Trash2, CreditCard, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { OutstandingForm } from "@/components/outstanding/OutstandingForm";

export const Route = createFileRoute("/dashboard/Outstanding")({
  component: Outstanding,
});
function Outstanding() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data for display
  const outstandingAmounts = [
    {
      id: 1,
      customerName: "محمد أحمد السالم",
      bookingNumber: "UM001",
      bookingType: "حجز عمرة",
      totalAmount: 8000,
      paidAmount: 4000,
      remainingAmount: 4000,
      dueDate: "2024-02-01",
      daysOverdue: 0,
      status: "مستحق",
      lastPaymentDate: "2024-01-15",
      contactPhone: "+966501234567",
    },
    {
      id: 2,
      customerName: "أحمد محمد علي",
      bookingNumber: "DT001",
      bookingType: "رحلة يوم واحد",
      totalAmount: 1200,
      paidAmount: 600,
      remainingAmount: 600,
      dueDate: "2024-01-20",
      daysOverdue: 5,
      status: "متأخر",
      lastPaymentDate: "2024-01-10",
      contactPhone: "+966502345678",
    },
    {
      id: 3,
      customerName: "سارة محمد",
      bookingNumber: "UM002",
      bookingType: "حجز عمرة",
      totalAmount: 16000,
      paidAmount: 8000,
      remainingAmount: 8000,
      dueDate: "2024-02-15",
      daysOverdue: 0,
      status: "مستحق",
      lastPaymentDate: "2024-01-20",
      contactPhone: "+966503456789",
    },
  ];

  const totalOutstanding = outstandingAmounts.reduce((sum, amount) => sum + amount.remainingAmount, 0);
  const overdueAmounts = outstandingAmounts.filter((amount) => amount.daysOverdue > 0);
  const totalOverdue = overdueAmounts.reduce((sum, amount) => sum + amount.remainingAmount, 0);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">المبالغ المستحقة للشركة</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="ml-2 h-4 w-4" />
              إضافة متابعة مبلغ
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>إضافة متابعة مبلغ مستحق</DialogTitle>
            </DialogHeader>
            <OutstandingForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المبالغ المستحقة</CardTitle>
            <CreditCard className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{totalOutstanding.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">جميع المبالغ المستحقة</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المبالغ المتأخرة</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalOverdue.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">{overdueAmounts.length} عميل متأخر</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">عدد العملاء المدينين</CardTitle>
            <CreditCard className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{outstandingAmounts.length}</div>
            <p className="text-xs text-muted-foreground">عملاء لديهم مبالغ مستحقة</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">متوسط المبلغ المستحق</CardTitle>
            <CreditCard className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{Math.round(totalOutstanding / outstandingAmounts.length).toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">لكل عميل</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المبالغ المستحقة</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="البحث في المبالغ المستحقة..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم العميل</TableHead>
                <TableHead>رقم الحجز</TableHead>
                <TableHead>نوع الحجز</TableHead>
                <TableHead>المبلغ الإجمالي</TableHead>
                <TableHead>المبلغ المدفوع</TableHead>
                <TableHead>المبلغ المستحق</TableHead>
                <TableHead>تاريخ الاستحقاق</TableHead>
                <TableHead>أيام التأخير</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>رقم الهاتف</TableHead>
                <TableHead>الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {outstandingAmounts.map((amount) => (
                <TableRow key={amount.id}>
                  <TableCell className="font-medium">{amount.customerName}</TableCell>
                  <TableCell>{amount.bookingNumber}</TableCell>
                  <TableCell>{amount.bookingType}</TableCell>
                  <TableCell>{amount.totalAmount.toLocaleString()} جنيه</TableCell>
                  <TableCell className="text-green-600">{amount.paidAmount.toLocaleString()} جنيه</TableCell>
                  <TableCell className="text-orange-600 font-medium">{amount.remainingAmount.toLocaleString()} جنيه</TableCell>
                  <TableCell>{amount.dueDate}</TableCell>
                  <TableCell className={amount.daysOverdue > 0 ? "text-red-600 font-medium" : ""}>{amount.daysOverdue > 0 ? `${amount.daysOverdue} يوم` : "-"}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${amount.status === `مستحق` ? `bg-orange-100 text-orange-800` : `bg-red-100 text-red-800`}`}
                    >
                      {amount.status}
                    </span>
                  </TableCell>
                  <TableCell>{amount.contactPhone}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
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
