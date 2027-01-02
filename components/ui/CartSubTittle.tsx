type Props = {
  children: React.ReactNode;
};

const CartSubtTittle = ({ children }: Props) => {
  return <p className="mt-1 text-xs text-muted">{children} </p>;
};

export default CartSubtTittle;
