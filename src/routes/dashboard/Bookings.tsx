import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BookingForm } from "@/components/bookings/BookingForm";
import { BookingDetails } from "@/components/bookings/BookingDetails";
import { DeleteConfirmDialog } from "@/components/shared/DeleteConfirmDialog";
import { GridData } from "@/components/ui/ag-grid-table";
import type { Booking } from "@/types/Booking";
import { useGetAllBookingsQuery } from "@/hooks/useBokking";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/dashboard/Bookings")({
  component: Bookings,
});

function Bookings() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { data } = useGetAllBookingsQuery();

  const bookings = useMemo(() => {
    console.log(data?.bookings);
    return (
      data?.bookings.map((booking) => ({
        ...booking,
        customerName: booking.Client.name,
        hotelName: booking.Hotel.name,
        totalAmount: booking.totalSellingPrice,
        paymentStatus: +booking.remainingAmount === 0 ? "مدفوع" : "غير مدفوع",
      })) ?? []
    );
  }, [data]);

  const handleViewBooking = (data: Booking) => {
    setSelectedBooking(data);
    setIsDetailsDialogOpen(true);
  };

  const handleEditBooking = (data: any) => {};

  const handleDeleteBooking = (data: any) => {};

  // const handleFormSubmit = (data: Booking) => {
  //   if (selectedBooking) {
  //     updateClient({ id: selectedBooking.id, data });
  //   } else {
  //     createClient(data);
  //   }
  // };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">إدارة الحجوزات</h1>
          <p className="text-muted-foreground">إدارة حجوزات الفنادق والرحلات السياحية</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={() => setSelectedBooking(null)}>
              <Plus className="h-4 w-4" />
              إضافة حجز جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>إضافة حجز جديد</DialogTitle>
            </DialogHeader>
            {/* <BookingForm onSubmit={handleFormSubmit} isLoading={addBookingMutation.isPending} /> */}
          </DialogContent>
        </Dialog>
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>قائمة الحجوزات </CardTitle>
        </CardHeader>
        <CardContent>
          <GridData
            enableCellTextSelection={true}
            columnDefs={[
              {
                field: "id",
                headerName: "رقم الحجز",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "Client.name",
                headerName: "اسم العميل",
                valueGetter: (params: any) => params.data.Client?.name,
                filter: true,
                floatingFilter: true,
              },
              {
                field: "Hotel.name",
                headerName: "اسم الفندق",
                valueGetter: (params: any) => params.data.Hotel?.name,
                filter: true,
                floatingFilter: true,
              },
              {
                field: "totalSellingPrice",
                headerName: "المبلغ الإجمالي",
                filter: true,
                floatingFilter: true,
              },
              {
                field: "status",
                headerName: "حالة الحجز",
                cellRenderer: (params: any) => {
                  const status = params.data.status;

                  const statusMap: Record<string, { text: string; className: string }> = {
                    confirmed: {
                      text: "مؤكد",
                      className: "bg-green-600/10 dark:bg-green-600/20 text-green-600 hover:bg-green-600/10",
                    },
                    pending: {
                      text: "قيد الانتظار",
                      className: "bg-amber-600/10 dark:bg-amber-600/20 text-amber-600 hover:bg-amber-600/10",
                    },
                    cancelled: {
                      text: "ملغي",
                      className: "bg-red-600/10 dark:bg-red-600/20 text-red-600 hover:bg-red-600/10",
                    },
                  };

                  const badge = statusMap[status] || {
                    text: status,
                    className: "bg-gray-500/10 dark:bg-gray-500/20 text-gray-500 hover:bg-gray-500/10",
                  };

                  return <Badge className={`shadow-none rounded-full ${badge.className}`}>{badge.text}</Badge>;
                },
                sortable: false,
                filter: true,
                floatingFilter: false,
              },
              {
                field: "actions",
                headerName: "الإجراءات",
                cellRenderer: (params: any) => {
                  const booking = params.data;
                  return (
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleViewBooking(booking)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleEditBooking(booking)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteBooking(booking)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  );
                },
                sortable: false,
                filter: false,
              },
            ]}
            rowData={bookings}
          />
        </CardContent>
      </Card>

      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل الحجز</DialogTitle>
          </DialogHeader>
          {selectedBooking && <BookingDetails booking={selectedBooking} />}
        </DialogContent>
      </Dialog>

      {/* <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleDeleteBooking}
        title="حذف الحجز"
        description={`هل أنت متأكد من حذف حجز ${selectedBooking?.customerName}؟ لا يمكن التراجع عن هذا الإجراء.`}
        isLoading={deleteBookingMutation.isPending}
      /> */}
    </div>
  );
}
