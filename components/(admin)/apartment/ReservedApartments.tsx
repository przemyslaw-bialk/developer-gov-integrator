import { ApartmentFormData } from "@/schemas/apartment.schema";
import { RiCalendarScheduleLine } from "react-icons/ri";
type Props = {
  apartments: ApartmentFormData[];
};

const ReservedApartments = ({ apartments }: Props) => {
  const reservedApartments = [];

  apartments.forEach((apartment) => {
    if (apartment.status === "RESERVED") {
      reservedApartments.push(apartment);
    }
  });

  const qtnOfReservedApartments = reservedApartments.length;

  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div>
        <p className="text-sm text-muted font-semibold tracking-tight">
          Zarezerwowane mieszkania
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">
          {qtnOfReservedApartments}
        </p>
      </div>
      <RiCalendarScheduleLine className="text-accent text-3xl" />
    </div>
  );
};

export default ReservedApartments;
