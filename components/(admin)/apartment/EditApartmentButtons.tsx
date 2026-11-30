type Props = {
  setShowModal: React.Dispatch<boolean>;
};

const EditApartmentButtons = ({ setShowModal }: Props) => {
  return (
    <div className="mt-8 border-t border-border pt-6 flex justify-end ">
      <div className="flex justify-center items-center gap-6">
        <button
          onClick={() => setShowModal(false)}
          className="bg-surface border py-1 px-6 rounded-sm cursor-pointer"
        >
          Anuluj
        </button>
        <button
          type="submit"
          className="rounded-sm bg-primary hover:bg-primary-hover text-secondary py-2 px-6 cursor-pointer"
        >
          Zapisz zmiany
        </button>
      </div>
    </div>
  );
};

export default EditApartmentButtons;
