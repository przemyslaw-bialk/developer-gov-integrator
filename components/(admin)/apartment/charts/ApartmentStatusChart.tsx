"use client";

import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell } from "recharts";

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
    { name: "Dostępne", value: statusCounts.AVAILABLE, color: "#30483d" },
    { name: "Zarezerwowane", value: statusCounts.RESERVED, color: "#b89b6a" },
    { name: "Sprzedane", value: statusCounts.SOLD, color: "#9ca39b" },
  ];

  const totalApartments = apartments.length;

  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-text">Status mieszkań</h3>
        <p className="mt-1 text-sm text-muted">
          Podział mieszkań według statusu
        </p>
      </div>

      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <div className="relative h-55 w-full sm:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="70%"
                outerRadius="88%"
                paddingAngle={3}
                stroke="none"
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e5e7e3",
                  zIndex: 50,
                  opacity: 100,
                  backgroundColor: "white",
                  color: "black",
                }}
                offset={-20}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
            <span className="text-3xl font-semibold text-text">
              {totalApartments}
            </span>
            <span className="text-xs text-muted">Wszystkie</span>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 sm:w-1/2">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <p className="text-sm">{item.name}</p>
                </div>
                <p className="text-muted text-sm">
                  {totalApartments > 0
                    ? `${((item.value / totalApartments) * 100).toFixed(2)}%`
                    : "0%"}
                </p>
              </div>
              <span className="text-sm text-muted">({item.value})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ApartmentStatusChart;
