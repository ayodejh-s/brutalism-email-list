import * as yup from "yup";

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Enter a valid email")
    .trim(),
  password: yup.string().min(8).required("Enter password").trim(),
});
