import z from "zod";

export const InvestmentSchema = z.object({
  name: z.string().min(3, "co najmniej 3 znaki!"),
  lat: z.coerce.number("podaj liczbe!"),
  lng: z.coerce.number("podaj liczbe!"),
  address: z.string().min(5, "podaj adres!"),
  prospectus: z.string(),
});

export type InvestmentFormData = z.infer<typeof InvestmentSchema>;

export type InvestmentType = InvestmentFormData & {
  _id: string;
  userId: string;
};
