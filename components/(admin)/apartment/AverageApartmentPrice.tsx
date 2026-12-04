import { ApartmentFormData } from "@/schemas/apartment.schema";
import { RiLineChartLine } from "react-icons/ri";

type Props = {
  apartments: ApartmentFormData[];
};

const AverageApartmentPrice = ({ apartments }: Props) => {
  const qtnOfApartments = apartments.length;
  const valueOfApartments = apartments.reduce(
    (acc, apartment) => acc + apartment.priceOfApartment,
    0,
  );
  const averageApartmentPrice = valueOfApartments / qtnOfApartments;

  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div>
        <p className="text-sm text-muted font-semibold tracking-tight">
          Średnia cena mieszkania
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">
          {averageApartmentPrice.toFixed(2)} zł
        </p>
      </div>
      <RiLineChartLine className="text-accent text-3xl" />{" "}
    </div>
  );
};

export default AverageApartmentPrice;
