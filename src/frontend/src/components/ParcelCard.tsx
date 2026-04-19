import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Maximize2 } from "lucide-react";
import type { LandParcel } from "../types";
import { PriceDisplay } from "./PriceDisplay";
import { StatusBadge } from "./StatusBadge";

interface ParcelCardProps {
  parcel: LandParcel;
  index?: number;
}

export function ParcelCard({ parcel, index = 0 }: ParcelCardProps) {
  return (
    <Link
      to="/land/$id"
      params={{ id: parcel.id.toString() }}
      data-ocid={`parcel.item.${index + 1}`}
      className="block animate-slide-up"
      style={{ animationDelay: `${index * 0.08}s`, animationFillMode: "both" }}
    >
      <Card className="tile-land group overflow-hidden">
        {/* Thumbnail */}
        <div className="relative h-40 overflow-hidden bg-muted">
          {parcel.imageUrl ? (
            <img
              src={parcel.imageUrl}
              alt={parcel.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <MapPin className="w-8 h-8 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <StatusBadge status={parcel.status} />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/40 to-transparent" />
          <span className="absolute bottom-2 left-3 font-mono text-xs text-white font-semibold">
            {parcel.title}
          </span>
        </div>

        {/* Body */}
        <CardContent className="p-4 space-y-2">
          <h3 className="font-display font-semibold text-foreground text-sm leading-tight line-clamp-1">
            {parcel.locationDescription}
          </h3>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3 h-3" />
              {parcel.sizeAcres} acres
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {parcel.latitude.toFixed(3)}°N
            </span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <PriceDisplay amount={parcel.price} size="md" />
            <span className="flex items-center gap-1 text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-smooth">
              View <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
