import { updateApartmentAction } from "@/actions/apartment.actions";
import { ApartmentFormData } from "@/schemas/apartment.schema";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type Props = {
  apartment: ApartmentFormData;
  setShowModal: React.Dispatch<boolean>;
};

const EditApartmentForm = ({ apartment, setShowModal }: Props) => {
  const { register, handleSubmit } = useForm<ApartmentFormData>();

  const onSubmit = async (data: ApartmentFormData) => {
    const result = await updateApartmentAction(data);

    if (result.success) {
      toast.success("uaktulaniono!");
    } else {
      toast.error("błąd formularza!");
    }
  };

  return (
    <div className="w-full max-w-3xl md:max-h-1/2 fixed inset-0 z-50 bg-red-300 m-auto">
      <button onClick={() => setShowModal(false)}>close</button>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("apartmentNumber")}
          defaultValue={apartment.apartmentNumber}
        />
        <input
          {...register("priceOfApartment")}
          defaultValue={apartment.priceOfApartment}
        />
        <input
          {...register("pricePerMeterSquare")}
          defaultValue={apartment.pricePerMeterSquare}
        />
        <select {...register("status")} defaultValue={apartment.status}>
          <option value="AVAILABLE">Dostępne</option>
          <option value="RESERVED">Zarezerowane</option>
          <option value="SOLD">Sprzedane</option>
        </select>
        <input
          {...register("investmentId")}
          defaultValue={apartment.investmentId}
          hidden
        />
        <input {...register("_id")} defaultValue={apartment._id} hidden />
        <button type="submit">aktualizuj</button>
      </form>
    </div>
  );
};

export default EditApartmentForm;
