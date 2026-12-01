import { ApartmentFormData } from "@/schemas/apartment.schema";
import { BsHouseAdd } from "react-icons/bs";
type Props = {
  apartments: ApartmentFormData[];
};
const AvailableApartments = ({ apartments }: Props) => {
  const availableApartments = apartments.filter(
    (apartment) => apartment.status === "AVAILABLE",
  ).length;
  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div>
        <p className="text-sm text-muted font-semibold tracking-tight">
          Dostępne mieszkania
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">
          {availableApartments}
        </p>
      </div>
      <BsHouseAdd className="text-accent text-3xl" />
    </div>
  );
};

export default AvailableApartments;
