import { ApartmentFormData } from "@/schemas/apartment.schema";

type Props = {
  apartment: ApartmentFormData;
  setShowModal: React.Dispatch<boolean>;
};

const EditApartmentForm = ({ apartment, setShowModal }: Props) => {
  console.log(apartment);
  return (
    <div className="w-full max-w-3xl md:max-h-1/2 fixed inset-0 z-50 bg-red-300 m-auto">
      <button onClick={() => setShowModal(false)}>close</button>
    </div>
  );
};

export default EditApartmentForm;
