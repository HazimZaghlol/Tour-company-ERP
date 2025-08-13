import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Phone, Mail, Bed } from "lucide-react";
import type { HotelDetailsProps } from "@/types/hotels";

export function HotelDetails({ hotel }: HotelDetailsProps) {
  return (
    <div className="space-y-6" dir="rtl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {hotel.name}
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 ml-1" />
              {hotel.rating}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span>{hotel.location}</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span>{hotel.contact}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>{hotel.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Bed className="w-4 h-4 text-muted-foreground" />
            <span>
              الغرف المتاحة: {hotel.availableRooms} من أصل {hotel.totalRooms}
            </span>
          </div>

          <div>
            <h4 className="font-medium mb-2">السعر</h4>
            <Badge variant="secondary">{hotel.price} ريال/ليلة</Badge>
          </div>

          <div>
            <h4 className="font-medium mb-2">الوصف</h4>
            <p className="text-muted-foreground">{hotel.description}</p>
          </div>

          <div>
            <h4 className="font-medium mb-2">المرافق والخدمات</h4>
            <div className="flex flex-wrap gap-2">
              {hotel.amenities.map((amenity, index) => (
                <Badge key={index} variant="outline">
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
