import { ApartmentFormData } from "@/schemas/apartment.schema";
import { RiLineChartLine } from "react-icons/ri";

type Props = {
  apartments: ApartmentFormData[];
};

const AverageApartmentArea = ({ apartments }: Props) => {
  const qtnOfApartments = apartments.length;
  const areaOfApartments = apartments.reduce(
    (acc, apartment) => acc + apartment.apartmentArea,
    0,
  );
  const averageApartmentArea = areaOfApartments / qtnOfApartments;

  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div>
        <p className="text-sm text-muted font-semibold tracking-tight">
          Średnia powierzchnia mieszkania
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">
          {averageApartmentArea} m²
        </p>
      </div>
      <RiLineChartLine className="text-accent text-3xl" />{" "}
    </div>
  );
};

export default AverageApartmentArea;
