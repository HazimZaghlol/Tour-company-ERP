import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Edit, Trash2, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";

export const Route = createFileRoute("/dashboard/Expenses")({
  component: Expenses,
});
function Expenses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data for display
  const expenses = [
    {
      id: 1,
      date: "2024-01-15",
      description: "وقود الحافلات",
      category: "النقل والمواصلات",
      amount: 1500,
      paymentMethod: "نقدي",
      vendor: "محطة الوقود الذهبية",
      receipt: "INV-001",
      approvedBy: "محمد أحمد",
    },
    {
      id: 2,
      date: "2024-01-14",
      description: "راتب السائقين",
      category: "رواتب الموظفين",
      amount: 8000,
      paymentMethod: "تحويل بنكي",
      vendor: "الموظفين",
      receipt: "PAY-001",
      approvedBy: "فاطمة علي",
    },
    {
      id: 3,
      date: "2024-01-13",
      description: "صيانة المركبات",
      category: "الصيانة والإصلاح",
      amount: 2500,
      paymentMethod: "بطاقة ائتمان",
      vendor: "ورشة الصيانة المتقدمة",
      receipt: "SRV-001",
      approvedBy: "محمد أحمد",
    },
  ];

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const monthlyExpenses = expenses.filter((exp) => exp.date.startsWith("2024-01")).reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">قيد المصروفات</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="ml-2 h-4 w-4" />
              إضافة مصروف جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>إضافة مصروف جديد</DialogTitle>
            </DialogHeader>
            <ExpenseForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المصروفات</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalExpenses.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">جميع المصروفات</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مصروفات الشهر</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{monthlyExpenses.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">+8% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">النقل والمواصلات</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {expenses
                .filter((e) => e.category === "النقل والمواصلات")
                .reduce((sum, e) => sum + e.amount, 0)
                .toLocaleString()}{" "}
              جنيه
            </div>
            <p className="text-xs text-muted-foreground">أكبر فئة مصروفات</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الرواتب</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {expenses
                .filter((e) => e.category === "رواتب الموظفين")
                .reduce((sum, e) => sum + e.amount, 0)
                .toLocaleString()}{" "}
              جنيه
            </div>
            <p className="text-xs text-muted-foreground">ثابت شهرياً</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المصروفات</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="البحث في المصروفات..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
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
                <TableHead>المورد</TableHead>
                <TableHead>رقم الفاتورة</TableHead>
                <TableHead>اعتمد بواسطة</TableHead>
                <TableHead>الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell>{expense.description}</TableCell>
                  <TableCell>{expense.category}</TableCell>
                  <TableCell className="text-red-600 font-medium">{expense.amount.toLocaleString()} جنيه</TableCell>
                  <TableCell>{expense.paymentMethod}</TableCell>
                  <TableCell>{expense.vendor}</TableCell>
                  <TableCell>{expense.receipt}</TableCell>
                  <TableCell>{expense.approvedBy}</TableCell>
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
