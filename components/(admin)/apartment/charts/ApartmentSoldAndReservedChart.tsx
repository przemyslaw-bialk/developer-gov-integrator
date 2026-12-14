"use client";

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

const ApartmentSoldAndReservedChart = () => {
  const data = [
    { month: "Styczeń", sold: 21, reserved: 10 },
    { month: "Luty", sold: 13, reserved: 15 },
    { month: "Marzec", sold: 31, reserved: 8 },
    { month: "Kwiecień", sold: 21, reserved: 12 },
    { month: "Maj", sold: 18, reserved: 14 },
    { month: "Czerwiec", sold: 25, reserved: 11 },
    { month: "Lipiec", sold: 16, reserved: 9 },
    { month: "Sierpień", sold: 28, reserved: 13 },
    { month: "Wrzesień", sold: 22, reserved: 7 },
    { month: "Październik", sold: 19, reserved: 16 },
    { month: "Listopad", sold: 27, reserved: 12 },
    { month: "Grudzień", sold: 30, reserved: 18 },
  ];

  return (
    <div>
      <p className="mb-4">Sprzedaż i rezerwacje mieszkań</p>
      <div className="h-[350px] w-full ">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -30, bottom: 5 }}
            barGap={4}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10 }} />
            <YAxis />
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
