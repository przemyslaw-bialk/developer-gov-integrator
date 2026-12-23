import fs from "node:fs/promises";
import path from "node:path";

import { getInvestmentApartments } from "@/services/apartment.service";

type Props = {
  investments: {
    _id: string;
    name: string;
  }[];
};

const escapeCSV = (value: string | number) => {
  const stringValue = String(value ?? "");
  return `"${stringValue.replace(/"/g, '""')}"`;
};

export const generateCSV = async ({ investments }: Props) => {
  const date = new Date().toISOString().slice(0, 10);

  for (const investment of investments) {
    const apartments = await getInvestmentApartments(investment._id);

    if (apartments.length === 0) continue;

    const directory = path.join(process.cwd(), "public", "csv", investment._id);

    await fs.mkdir(directory, { recursive: true });

    const fileName = `ceny-ofertowe-mieszkan-${date}.csv`;

    const filePath = path.join(directory, fileName);

    const headers = [
      "apartmentNumber",
      "priceOfApartment",
      "pricePerMeterSquare",
      "apartmentArea",
      "status",
      "updatedAt",
    ];

    const rows = apartments.map((apartment) =>
      [
        apartment.apartmentNumber,
        apartment.priceOfApartment,
        apartment.pricePerMeterSquare,
        apartment.apartmentArea,
        apartment.status,
        apartment.updatedAt.toISOString().slice(0, 10),
      ]
        .map(escapeCSV)
        .join(";"),
    );

    const csvContent = [headers.join(";"), ...rows].join("\n");

    await fs.writeFile(filePath, `\uFEFF${csvContent}`, "utf-8");

    console.log(`Wygenerowano CSV: ${filePath}`);
  }
};
