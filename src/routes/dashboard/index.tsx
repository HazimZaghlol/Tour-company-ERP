import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, TrendingUp, TrendingDown, DollarSign, MapPin, Building2, Plane } from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  component: App,
});

const statsCards = [
  {
    title: "إجمالي العملاء",
    value: "1,247",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "الحجوزات الشهر الحالي",
    value: "89",
    change: "+23%",
    changeType: "positive" as const,
    icon: Calendar,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "إجمالي الإيرادات",
    value: "EGP 245,000",
    change: "+18%",
    changeType: "positive" as const,
    icon: TrendingUp,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "المصروفات",
    value: "EGP 85,000",
    change: "-8%",
    changeType: "negative" as const,
    icon: TrendingDown,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

const recentActivities = [
  {
    id: "1",
    type: "booking",
    title: "حجز جديد - رحلة عمرة",
    customer: "محمد أحمد السعود",
    amount: "EGP 8,500",
    time: "منذ 5 دقائق",
    status: "confirmed",
  },
  {
    id: "2",
    type: "payment",
    title: "دفعة مستلمة",
    customer: "فاطمة علي محمد",
    amount: "EGP 3,200",
    time: "منذ 15 دقيقة",
    status: "completed",
  },
  {
    id: "3",
    type: "booking",
    title: "حجز رحلة يوم واحد",
    customer: "عبدالله خالد أحمد",
    amount: "EGP 450",
    time: "منذ 30 دقيقة",
    status: "pending",
  },
];

function App() {
  return (
    <div className="space-y-6" dir="rtl">
      {/* Welcome Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card-gradient rounded-xl p-6 border border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">مرحباً بك في لوحة التحكم</h1>
            <p className="text-muted-foreground mt-2">نظرة شاملة على أداء شركة السياحة والعمرة</p>
          </div>
          <div className="hidden md:block">
            <div className="w-16 h-16 bg-tourism-gradient rounded-full flex items-center justify-center">
              <Plane className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
            <Card className="hover:shadow-lg transition-shadow duration-300 gap-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground mb-3">{stat.value}</div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Badge variant={stat.changeType === "positive" ? "default" : "destructive"} className="text-xs">
                    {stat.change}
                  </Badge>
                  <span>من الشهر الماضي</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Activities and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                الأنشطة الأخيرة
              </CardTitle>
              <CardDescription>آخر العمليات المسجلة في النظام</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.customer} • {activity.time}
                      </p>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm text-foreground">{activity.amount}</p>
                      <Badge variant={activity.status === "completed" ? "default" : activity.status === "confirmed" ? "secondary" : "outline"} className="text-xs">
                        {activity.status === "completed" ? "مكتمل" : activity.status === "confirmed" ? "مؤكد" : "في الانتظار"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                إجراءات سريعة
              </CardTitle>
              <CardDescription>الوصول السريع للعمليات الأكثر استخداماً</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors text-center">
                  <Users className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                  <p className="text-sm font-medium">إضافة عميل</p>
                </motion.button>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors text-center">
                  <Calendar className="w-6 h-6 mx-auto mb-2 text-green-600" />
                  <p className="text-sm font-medium">حجز جديد</p>
                </motion.button>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors text-center">
                  <Building2 className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                  <p className="text-sm font-medium">إضافة فندق</p>
                </motion.button>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors text-center">
                  <DollarSign className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                  <p className="text-sm font-medium">قيد مصروف</p>
                </motion.button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
