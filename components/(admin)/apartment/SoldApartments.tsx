import { ApartmentFormData } from "@/schemas/apartment.schema";
import { PiHandshakeLight } from "react-icons/pi";

type Props = {
  apartments: ApartmentFormData[];
};

const SoldApartments = ({ apartments }: Props) => {
  const soldApartments = [];
  apartments.forEach((apartment) => {
    const status = apartment.status;

    if (status === "SOLD") {
      soldApartments.push(apartment);
    }
  });
  const soldApartmentsQtn = soldApartments.length;

  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div>
        <p className="text-sm text-muted font-semibold tracking-tight">
          Sprzedane mieszkania
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">
          {soldApartmentsQtn}
        </p>
      </div>
      <PiHandshakeLight className="text-accent text-3xl" />
    </div>
  );
};

export default SoldApartments;
