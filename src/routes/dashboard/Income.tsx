import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Edit, Trash2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { IncomeForm } from "@/components/income/IncomeForm";

export const Route = createFileRoute("/dashboard/Income")({
  component: Income,
});

function Income() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data for display
  const incomes = [
    {
      id: 1,
      date: "2024-01-15",
      description: "حجز عمرة - محمد أحمد السالم",
      category: "حجوزات العمرة",
      amount: 8000,
      paymentMethod: "تحويل بنكي",
      customer: "محمد أحمد السالم",
      reference: "UM001",
      agent: "فاطمة علي",
    },
    {
      id: 2,
      date: "2024-01-15",
      description: "رحلة يوم واحد - العلا",
      category: "رحلات اليوم الواحد",
      amount: 1200,
      paymentMethod: "نقدي",
      customer: "أحمد محمد علي",
      reference: "DT001",
      agent: "محمد السالم",
    },
    {
      id: 3,
      date: "2024-01-14",
      description: "حجز فندق إضافي",
      category: "خدمات إضافية",
      amount: 2500,
      paymentMethod: "بطاقة ائتمان",
      customer: "سارة محمد",
      reference: "ADD001",
      agent: "أحمد محمد",
    },
  ];

  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);
  const monthlyIncome = incomes.filter((inc) => inc.date.startsWith("2024-01")).reduce((sum, income) => sum + income.amount, 0);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">قيد الواردات</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="ml-2 h-4 w-4" />
              إضافة إيراد جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>إضافة إيراد جديد</DialogTitle>
            </DialogHeader>
            <IncomeForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الإيرادات</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalIncome.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">جميع الإيرادات</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إيرادات الشهر</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{monthlyIncome.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">+15% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">حجوزات العمرة</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {incomes
                .filter((i) => i.category === "حجوزات العمرة")
                .reduce((sum, i) => sum + i.amount, 0)
                .toLocaleString()}{" "}
              جنيه
            </div>
            <p className="text-xs text-muted-foreground">أكبر مصدر إيرادات</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">رحلات اليوم الواحد</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {incomes
                .filter((i) => i.category === "رحلات اليوم الواحد")
                .reduce((sum, i) => sum + i.amount, 0)
                .toLocaleString()}{" "}
              جنيه
            </div>
            <p className="text-xs text-muted-foreground">نمو مستمر</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة الإيرادات</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="البحث في الإيرادات..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>التاريخ</TableHead>
                <TableHead>الوصف</TableHead>
                <TableHead>الفئة</TableHead>
                <TableHead>المبلغ</TableHead>
                <TableHead>طريقة الدفع</TableHead>
                <TableHead>العميل</TableHead>
                <TableHead>المرجع</TableHead>
                <TableHead>المندوب</TableHead>
                <TableHead>الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incomes.map((income) => (
                <TableRow key={income.id}>
                  <TableCell>{income.date}</TableCell>
                  <TableCell>{income.description}</TableCell>
                  <TableCell>{income.category}</TableCell>
                  <TableCell className="text-green-600 font-medium">{income.amount.toLocaleString()} جنيه</TableCell>
                  <TableCell>{income.paymentMethod}</TableCell>
                  <TableCell>{income.customer}</TableCell>
                  <TableCell>{income.reference}</TableCell>
                  <TableCell>{income.agent}</TableCell>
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
