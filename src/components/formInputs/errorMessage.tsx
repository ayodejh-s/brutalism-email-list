export const ErrorMessage = ({ message }: { message: string | undefined }) => {
  return <p className="xs_text text-danger font-medium">{message}</p>;
};
