import { updateApartmentAction } from "@/actions/apartment.actions";
import SectionHeader from "@/components/ui/SectionHeader";
import { ApartmentFormData, ApartmentSchema } from "@/schemas/apartment.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { TfiLayoutLineSolid } from "react-icons/tfi";
import SectionSubtittle from "@/components/ui/SectionSubtittle";
import EditApartmentButtons from "./EditApartmentButtons";
import EditApartmentCloseButton from "./EditApartmentCloseButton";

type Props = {
  apartment: ApartmentFormData;
  setShowModal: React.Dispatch<boolean>;
};

const EditApartmentForm = ({ apartment, setShowModal }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(ApartmentSchema) });
  const onSubmit = async (data: ApartmentFormData) => {
    const result = await updateApartmentAction(data);

    if (result.success) {
      setShowModal(false);
      toast.success("uaktulaniono!");
    } else {
      toast.error("błąd formularza!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-5xl  rounded-2xl border border-border bg-surface p-6 sm:p-10 shadow-2xl">
        <div className="relative mb-8">
          <SectionHeader>Edytuj mieszkanie</SectionHeader>
          <TfiLayoutLineSolid className="mt-3 text-accent text-3xl" />
          <SectionSubtittle>
            Zaktualizuj dane mieszkania w tej inwestycji.
          </SectionSubtittle>
          <EditApartmentCloseButton setShowModal={setShowModal} />
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex flex-col">
              <label
                htmlFor="apartmentNumber"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Numer mieszkania
              </label>
              <input
                {...register("apartmentNumber")}
                defaultValue={apartment.apartmentNumber}
                id="apartmentNumber"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-text outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <p className="mt-1 min-h-5 text-sm text-red-500">
                {errors.apartmentNumber?.message}
              </p>
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="apartmentNumber"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Powierzchnia{" "}
              </label>
              <input
                {...register("apartmentArea")}
                defaultValue={apartment.apartmentArea}
                id="apartmentArea"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-text outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <p className="mt-1 min-h-5 text-sm text-red-500">
                {errors.apartmentArea?.message}
              </p>
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="priceOfApartment"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Cena mieszkania (zł)
              </label>
              <input
                {...register("priceOfApartment", { valueAsNumber: true })}
                defaultValue={apartment.priceOfApartment}
                id="priceOfApartment"
                type="number"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-text outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <p className="mt-1 min-h-5 text-sm text-red-500">
                {errors.priceOfApartment?.message}
              </p>
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="pricePerMeterSquare"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Cena za m² (zł)
              </label>
              <input
                {...register("pricePerMeterSquare", { valueAsNumber: true })}
                defaultValue={apartment.pricePerMeterSquare}
                id="pricePerMeterSquare"
                type="number"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-text outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <p className="mt-1 min-h-5 text-sm text-red-500">
                {errors.pricePerMeterSquare?.message}
              </p>
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Status
              </label>
              <select
                {...register("status")}
                defaultValue={apartment.status}
                id="status"
                className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-surface px-4 py-3 text-text outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
              >
                <option value="AVAILABLE">Dostępne</option>
                <option value="RESERVED">Zarezerwowane</option>
                <option value="SOLD">Sprzedane</option>
              </select>
              <p className="mt-1 min-h-5 text-sm text-red-500">
                {errors.status?.message}
              </p>
            </div>
          </div>
          {/* ----------------HIDDEN INPUTS------------- */}
          <input
            {...register("investmentId")}
            defaultValue={apartment.investmentId}
            hidden
          />
          <input {...register("_id")} defaultValue={apartment._id} hidden />
          <EditApartmentButtons setShowModal={setShowModal} />
        </form>
      </div>
    </div>
  );
};

export default EditApartmentForm;
