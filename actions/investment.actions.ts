"use server";

import requireAdmin from "@/lib/auth/require-admin";
import { InvestmentSchema } from "@/schemas/investment.schema";
import {
  createInvestment,
  deleteInvestment,
} from "@/services/investment.service";
import { revalidatePath } from "next/cache";
import z from "zod";

export const createInvestmentAction = async (data: unknown) => {
  const user = await requireAdmin();
  const validatedData = InvestmentSchema.safeParse(data);

  if (!validatedData.success) {
    return {
      success: false,
      errors: z.flattenError(validatedData.error).fieldErrors,
    };
  }

  try {
    await createInvestment({
      ...validatedData.data,
      userId: user.id,
    });

    return {
      success: true,
      message: "dodano",
    };
  } catch (error) {
    console.error("failed to create investment", error);

    return {
      success: false,
      message: "nie udało się utworzyć inwestycji!",
    };
  }
};

export const deleteInvestmentAction = async (investmentId: string) => {
  const user = await requireAdmin();

  const deletedInvestment = await deleteInvestment(investmentId, user.id);

  if (!deletedInvestment) {
    throw new Error("Nie znaleziono inwestycji lub brak uprawnień...");
  }

  revalidatePath("/admin/investments");
};
