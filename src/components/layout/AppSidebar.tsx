import {
  Users,
  UserCheck,
  Building2,
  Calendar,
  MapPin,
  Plane,
  Building,
  Calculator,
  TrendingUp,
  TrendingDown,
  CreditCard,
  FileText,
  Home,
  FolderKanban,
  Briefcase,
  Layers,
  FileBarChart2,
} from "lucide-react";
import { Sidebar, SidebarContent, useSidebar } from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";

const navigationItems = [
  {
    title: "الرئيسية",
    url: "/dashboard",
    icon: Home,
  },
  {
    group: "إدارة البيانات",
    icon: FolderKanban,
    items: [
      {
        title: "بيانات العملاء",
        url: "/dashboard/customers",
        icon: Users,
      },
      {
        title: "مناديب العمرة",
        url: "/dashboard/umrah-agents",
        icon: UserCheck,
      },
      {
        title: "بيانات الفنادق",
        url: "/dashboard/hotels",
        icon: Building2,
      },
      {
        title: "بيانات الشركات",
        url: "/dashboard/Companies",
        icon: Building,
      },
    ],
  },
  {
    group: "الحجوزات",
    icon: Briefcase,
    items: [
      {
        title: "الحجوزات العادية",
        url: "/dashboard/Bookings",
        icon: Calendar,
      },
      {
        title: "حجوزات اليوم الواحد",
        url: "/dashboard/DayTrips",
        icon: MapPin,
      },
      {
        title: "حجوزات العمرة",
        url: "/dashboard/UmrahBookings",
        icon: Plane,
      },
    ],
  },
  {
    group: "الحسابات",
    icon: Layers,
    items: [
      {
        title: "نظرة عامة",
        url: "/dashboard/Accounts",
        icon: Calculator,
      },
      {
        title: "قيد المصروفات",
        url: "/dashboard/Expenses",
        icon: TrendingDown,
      },
      {
        title: "قيد الواردات",
        url: "/dashboard/Income",
        icon: TrendingUp,
      },
      {
        title: "المبالغ المستحقة",
        url: "/dashboard/Outstanding",
        icon: CreditCard,
      },
    ],
  },
  {
    group: "التقارير",
    icon: FileBarChart2,
    items: [
      {
        title: "تقارير العملاء",
        url: "/reports/customers",
        icon: FileText,
      },
      {
        title: "تقارير الحجوزات",
        url: "/reports/bookings",
        icon: FileText,
      },
      {
        title: "التقارير المالية",
        url: "/reports/financial",
        icon: FileText,
      },
      {
        title: "تقارير الموظفين",
        url: "/reports/employees",
        icon: FileText,
      },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" side="right">
      <div className="p-4 border-b border-border " dir="rtl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-tourism-gradient  rounded-lg flex items-center justify-center">
            <Plane className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="font-bold text-lg text-foreground">سياحة المدينة</h2>
              <p className="text-xs text-muted-foreground">لوحة التحكم</p>
            </div>
          )}
        </div>
      </div>

      <SidebarContent>
        <NavMain items={navigationItems} />
      </SidebarContent>
    </Sidebar>
  );
}
