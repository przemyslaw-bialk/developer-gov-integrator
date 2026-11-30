import { AiOutlineClose } from "react-icons/ai";

type Props = {
  setShowModal: React.Dispatch<boolean>;
};

const EditApartmentCloseButton = ({ setShowModal }: Props) => {
  return (
    <button
      onClick={() => setShowModal(false)}
      className="absolute right-0 top-0 rounded-lg p-2 text-muted hover:bg-surface-secondary hover:text-text transition-colors cursor-pointer"
    >
      <AiOutlineClose className="text-2xl" />
    </button>
  );
};

export default EditApartmentCloseButton;
