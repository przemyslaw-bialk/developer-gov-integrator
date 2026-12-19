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
    <div className="mt-6 w-full">
      <form
        onSubmit={handleSubmit(onSubmit, (errors) => console.log(errors))}
        className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
      >
        <div className="border-b border-border pb-4">
          <h2 className="font-medium text-text">Dane inwestycji</h2>
          <p className="mt-1 text-sm text-muted">
            Podstawowe informacje o inwestycji deweloperskiej.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-text">
            Nazwa inwestycji
          </label>
          <input
            {...register("name")}
            id="name"
            className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
          <p className="min-h-5 text-sm text-red-500">{errors.name?.message}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="lat" className="text-sm font-medium text-text">
              Szerokość geograficzna
            </label>
            <input
              {...register("lat")}
              id="lat"
              className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            <p className="min-h-5 text-sm text-red-500">
              {errors.lat?.message}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="lng" className="text-sm font-medium text-text">
              Długość geograficzna
            </label>
            <input
              {...register("lng")}
              id="lng"
              className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            <p className="min-h-5 text-sm text-red-500">
              {errors.lng?.message}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="text-sm font-medium text-text">
            Pełny adres
          </label>
          <input
            {...register("address")}
            id="address"
            className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
          <p className="min-h-5 text-sm text-red-500">
            {errors.address?.message}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="prospectus" className="text-sm font-medium text-text">
            Link do prospektu
          </label>
          <input
            {...register("prospectus")}
            id="prospectus"
            className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
          <p className="min-h-5 text-sm text-red-500">
            {errors.prospectus?.message}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl border border-border px-5 py-3 text-sm font-medium text-text transition hover:bg-surface-secondary"
          >
            Wyczyść
          </button>

          <button
            type="submit"
            className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
          >
            Dodaj inwestycję
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvestmentForm;
