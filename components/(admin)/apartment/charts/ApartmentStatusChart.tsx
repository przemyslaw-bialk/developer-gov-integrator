"use client";
import { ResponsiveContainer, PieChart, Pie } from "recharts";

import { ApartmentFormData } from "@/schemas/apartment.schema";

type Props = {
  apartments: ApartmentFormData[];
};

const ApartmentStatusChart = ({ apartments }: Props) => {
  const statusCounts = {
    AVAILABLE: 0,
    RESERVED: 0,
    SOLD: 0,
  };

  apartments.forEach((apartment) => {
    statusCounts[apartment.status]++;
  });

  const data = [
    { name: "Dostępne", value: statusCounts.AVAILABLE },
    { name: "Zarezerwowane", value: statusCounts.RESERVED },
    { name: "Sprzedane", value: statusCounts.SOLD },
  ];
  return (
    <div style={{ width: "100%", height: 290 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie dataKey="value" data={data} label />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ApartmentStatusChart;
