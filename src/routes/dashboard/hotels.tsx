import { useMemo, useState } from "react";
import { Plus, Edit, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HotelForm } from "@/components/hotels/HotelForm";
// import { HotelDetails } from "@/components/hotels/HotelDetails";
import { DeleteConfirmDialog } from "@/components/shared/DeleteConfirmDialog";
import { createFileRoute } from "@tanstack/react-router";
import { useCreateHotelMutation, useDeleteHotelMutation, useGetAllHotels, useUpdateHotelMutation } from "@/hooks/useHotels";
import { GridData } from "@/components/ui/ag-grid-table";
import type { CreateHotelBody, Hotel } from "@/types/hotels";

export const Route = createFileRoute("/dashboard/hotels")({
  component: Hotels,
});

function Hotels() {
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  // const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { data } = useGetAllHotels();

  const hotels = useMemo(() => {
    return (
      data?.hotels.map((hotel) => ({
        ...hotel,
        phonesText: hotel.phones.map((p) => p.number).join(" / "),
        address: `${hotel.governorate} - ${hotel.city}`,
      })) ?? []
    );
  }, [data]);

  const { mutate: createHotel, isPending: isCreating } = useCreateHotelMutation(() => {
    setIsFormOpen(false);
  });

  const { mutate: updateHotel, isPending: isUpdating } = useUpdateHotelMutation(() => {
    setIsFormOpen(false);
    setSelectedHotel(null);
  });

  const { mutate: deleteHotel, isPending: isDeleting } = useDeleteHotelMutation(() => {
    setIsDeleteOpen(false);
    setSelectedHotel(null);
  });

  const handleEdit = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setIsFormOpen(true);
  };

  const handleDelete = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = (data: CreateHotelBody) => {
    if (selectedHotel) {
      updateHotel({ id: selectedHotel.id, data });
    } else {
      createHotel(data);
    }
  };

  
  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">إدارة الفنادق</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedHotel(null)}>
              <Plus className="w-4 h-4 ml-2" />
              إضافة فندق جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedHotel ? "تعديل بيانات الفندق" : "إضافة فندق جديد"}</DialogTitle>
            </DialogHeader>
            <HotelForm hotel={selectedHotel} onSubmit={handleFormSubmit} isLoading={isCreating || isUpdating} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة الفنادق</CardTitle>
        </CardHeader>
        <CardContent>
          <GridData
            enableCellTextSelection
            columnDefs={[
              { field: "name", headerName: "اسم الفندق", filter: true, floatingFilter: true },
              { field: "phonesText", headerName: "الهاتف", filter: true, floatingFilter: true },
              { field: "address", headerName: "العنوان", filter: true, floatingFilter: true },
              {
                field: "stars",
                headerName: "التقييم",
                filter: true,
                floatingFilter: true,
                cellRenderer: (params: any) => {
                  const stars = params.value;
                  return (
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500 ml-1 fill-current" />
                      {stars}
                    </div>
                  );
                },
              },
              { field: "email", headerName: "البريد الإلكتروني", filter: true, floatingFilter: true },
              {
                field: "actions",
                headerName: "الإجراءات",
                cellRenderer: (params: any) => {
                  const hotel = params.data;
                  return (
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(hotel)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(hotel)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  );
                },
                sortable: false,
                filter: false,
              },
            ]}
            rowData={hotels}
          />
        </CardContent>
      </Card>

      {/* <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الفندق</DialogTitle>
          </DialogHeader>
          {selectedHotel && <HotelDetails hotel={selectedHotel} />}
        </DialogContent>
      </Dialog> */}

      <DeleteConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={() => selectedHotel && deleteHotel(selectedHotel.id)}
        title="حذف الفندق"
        description={`هل أنت متأكد من حذف الفندق ؟ `}
        isLoading={isDeleting}
      />
    </div>
  );
}
