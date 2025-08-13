import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AccountEntryForm } from "@/components/accounts/AccountEntryForm";

export const Route = createFileRoute("/dashboard/Accounts")({
  component: Accounts,
});
function Accounts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data for display
  const accountEntries = [
    {
      id: 1,
      date: "2024-01-15",
      description: "إيراد من حجز عمرة - محمد أحمد",
      type: "إيراد",
      amount: 8000,
      category: "حجوزات العمرة",
      reference: "UM001",
    },
    {
      id: 2,
      date: "2024-01-15",
      description: "مصروف وقود الحافلات",
      type: "مصروف",
      amount: 500,
      category: "النقل والمواصلات",
      reference: "EXP001",
    },
    {
      id: 3,
      date: "2024-01-14",
      description: "إيراد من رحلة يوم واحد",
      type: "إيراد",
      amount: 1200,
      category: "رحلات اليوم الواحد",
      reference: "DT001",
    },
  ];

  const totalIncome = accountEntries.filter((entry) => entry.type === "إيراد").reduce((sum, entry) => sum + entry.amount, 0);

  const totalExpenses = accountEntries.filter((entry) => entry.type === "مصروف").reduce((sum, entry) => sum + entry.amount, 0);

  const netProfit = totalIncome - totalExpenses;

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center ">
        <h1 className="text-3xl font-bold">الحسابات - نظرة عامة</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="ml-2 h-4 w-4" />
              إضافة قيد محاسبي
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>إضافة قيد محاسبي جديد</DialogTitle>
            </DialogHeader>
            <AccountEntryForm onClose={() => setIsAddDialogOpen(false)} />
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
            <p className="text-xs text-muted-foreground">+15% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المصروفات</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalExpenses.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">+8% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">صافي الربح</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netProfit >= 0 ? `text-green-600` : `text-red-600`}`}>{netProfit.toLocaleString()} جنيه</div>
            <p className="text-xs text-muted-foreground">+22% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المبالغ المستحقة</CardTitle>
            <CreditCard className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">45,000 ريال</div>
            <p className="text-xs text-muted-foreground">-5% من الشهر الماضي</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>آخر القيود المحاسبية</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="البحث في القيود..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>التاريخ</TableHead>
                <TableHead>الوصف</TableHead>
                <TableHead>النوع</TableHead>
                <TableHead>الفئة</TableHead>
                <TableHead>المبلغ</TableHead>
                <TableHead>المرجع</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accountEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.date}</TableCell>
                  <TableCell>{entry.description}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${entry.type === `إيراد` ? `bg-green-100 text-green-800` : `bg-red-100 text-red-800`}`}>
                      {entry.type}
                    </span>
                  </TableCell>
                  <TableCell>{entry.category}</TableCell>
                  <TableCell className={entry.type === "إيراد" ? "text-green-600" : "text-red-600"}>{entry.amount.toLocaleString()} ريال</TableCell>
                  <TableCell>{entry.reference}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
