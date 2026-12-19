"use client";

import { ApartmentFormData } from "@/schemas/apartment.schema";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

type Props = {
  apartments: (ApartmentFormData & {
    updatedAt: string;
  })[];
};

const ApartmentSoldAndReservedChart = ({ apartments }: Props) => {
  const months = [
    "Styczeń",
    "Luty",
    "Marzec",
    "Kwiecień",
    "Maj",
    "Czerwiec",
    "Lipiec",
    "Sierpień",
    "Wrzesień",
    "Październik",
    "Listopad",
    "Grudzień",
  ];

  const apartmentsData = months.map((month) => ({
    month,
    sold: 0,
    reserved: 0,
  }));

  apartments.forEach((apartment) => {
    const date = new Date(apartment.updatedAt);
    const monthIndex = date.getMonth();

    if (apartment.status === "SOLD") {
      apartmentsData[monthIndex].sold++;
    }

    if (apartment.status === "RESERVED") {
      apartmentsData[monthIndex].reserved++;
    }
  });

  return (
    <div className="flex-1">
      <p className="mb-4">Sprzedaż i rezerwacje mieszkań</p>

      <div className="h-[330px] ">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={apartmentsData}
            margin={{ top: 10, right: 10, left: -30, bottom: 5 }}
            barGap={4}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 10]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="sold" name="Sprzedane" fill="#30483d" />
            <Bar dataKey="reserved" name="Zarezerwowane" fill="#b89b6a" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ApartmentSoldAndReservedChart;
