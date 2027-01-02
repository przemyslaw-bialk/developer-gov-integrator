type Props = {
  children: React.ReactNode;
};

const CartTittle = ({ children }: Props) => {
  return (
    <h2 className="font-heading text-2xl font-semibold text-text">
      {children}
    </h2>
  );
};

export default CartTittle;
