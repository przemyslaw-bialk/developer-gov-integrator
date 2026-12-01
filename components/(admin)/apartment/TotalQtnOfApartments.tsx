import { ApartmentFormData } from "@/schemas/apartment.schema";
import { BsHouses } from "react-icons/bs";

type Props = {
  apartments: ApartmentFormData[];
};

const TotalQtnOfApartments = ({ apartments }: Props) => {
  const qtnOfApartments = apartments.length;

  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div className="flex flex-col ">
        <p className="text-sm text-muted font-semibold tracking-tight">
          Liczba mieszkań
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">
          {qtnOfApartments}
        </p>
      </div>
      <BsHouses className="text-accent text-3xl" />
    </div>
  );
};

export default TotalQtnOfApartments;
