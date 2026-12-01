import dbConnect from "@/lib/server";
import connectDB from "@/lib/server";
import Apartment from "@/models/Apartment";
import { ApartmentFormData } from "@/schemas/apartment.schema";

type ApartmentDataWithUserId = ApartmentFormData & {
  createdBy: string;
};

export const createApartment = async (data: ApartmentDataWithUserId) => {
  await connectDB();

  const apartment = await Apartment.create(data);

  return apartment;
};

export const getInvestmentApartments = async (investmentId: string) => {
  await connectDB();

  const apartments = await Apartment.find({ investmentId }).lean();

  return apartments.map((apartment) => ({
    ...apartment,
    _id: apartment._id.toString(),
    investmentId: apartment.investmentId.toString(),
  }));
};

export const updateApartment = async (data: ApartmentDataWithUserId) => {
  await dbConnect();

  const { _id, createdBy, ...updateData } = data;

  const updatedApartment = await Apartment.findOneAndUpdate(
    { _id, createdBy },
    { $set: updateData },
    {
      returnDocument: "after",
    },
  );

  return updatedApartment;
};

export const getUserAparmtents = async (id: string) => {
  const userApartments = await Apartment.find({ createdBy: id });

  return userApartments;
};
