import dbConnect from "@/lib/server";
import connectDB from "@/lib/server";
import Investment from "@/models/Investment";
import { InvestmentFormData } from "@/schemas/investment.schema";

export const createInvestment = async (
  data: InvestmentFormData & { userId: string },
) => {
  await connectDB();

  const investment = await Investment.create(data);

  return investment;
};

export const getUserInvestments = async (userId: string) => {
  await connectDB();

  const investments = await Investment.find({ userId }).lean();

  return investments.map((investment) => ({
    ...investment,
    _id: investment._id.toString(),
  }));
};

export const deleteInvestment = async (
  investmentId: string,
  userId: string,
) => {
  await dbConnect();

  return Investment.findOneAndDelete({
    _id: investmentId,
    userId,
  });
};

export const getInvestmentById = async (id: string, userId: string) => {
  await dbConnect();

  return Investment.findById({ _id: id, userId }).lean();
};
