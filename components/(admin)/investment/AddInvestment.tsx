"use client";

import { createInvestmentAction } from "@/actions/investment.actions";
import {
  InvestmentFormData,
  InvestmentSchema,
} from "@/schemas/investment.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const InvestmentForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(InvestmentSchema) });

  const onSubmit = async (data: InvestmentFormData) => {
    const result = await createInvestmentAction(data);

    if (result.success) {
      toast.success("inwestycja utworzona!");
      reset();
    } else {
      toast.error("spróbuj ponownie!");
    }
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(onSubmit, (errors) => console.log(errors))}
    >
      <div>
        <label htmlFor="name">Nazwa inwestycji</label>
        <input {...register("name")} className="w-full rounded-lg border p-2" />
        <p>{errors.name?.message}</p>
      </div>
      <div>
        <label htmlFor="lat">Szerokość geograficzna</label>
        <input {...register("lat")} className="w-full rounded-lg border p-2" />
        <p>{errors.lat?.message}</p>
      </div>
      <div>
        <label htmlFor="lng">Długość geograficzna</label>
        <input {...register("lng")} className="w-full rounded-lg border p-2" />
        <p>{errors.lng?.message}</p>
      </div>
      <div>
        <label htmlFor="address">Pełny adres</label>
        <input
          {...register("address")}
          className="w-full rounded-lg border p-2"
        />
        <p>{errors.address?.message}</p>
      </div>
      <div>
        <label htmlFor="prospectus">Link do prospektu</label>
        <input
          {...register("prospectus")}
          className="w-full rounded-lg border p-2"
        />
        <p>{errors.prospectus?.message}</p>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-primary px-4 py-2 text-white"
      >
        dodaj
      </button>
    </form>
  );
};

export default InvestmentForm;
