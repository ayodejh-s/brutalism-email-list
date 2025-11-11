"use client";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "nextjs-toploader/app";
import { loginSchema } from "@/src/schemas/auth.schema";
import { useLoginApi } from "@/src/services/auth/api";
import { usePasswordVisibility } from "@/src/hooks/usePasswordVisibility";
import { CustomInput } from "@/src/components/formInputs";
import { Button, Iconify } from "@/src/components/elements";

const LoginPage = () => {
  const formMethods = useForm({
    resolver: yupResolver(loginSchema),
  });

  const { mutate, isPending } = useLoginApi();
  const { handleSubmit, control } = formMethods;
  const { visibility, toggle } = usePasswordVisibility();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = (data: Record<string, any>) => {
    mutate(data, {
      onSuccess: async (userData) => {
        setLoading(true);
        const result = await signIn("credentials", {
          user: JSON.stringify(userData),
          redirect: false,
        });
        if (result?.error) {
          toast.error(result.error);
          setLoading(false);
        } else {
          toast.success("Login Successful");
          router.push("/dashboard");
        }
      },
    });
  };

  return (
    <div className="w-full max-w-lg bg-primary/5 border border-primary rounded-2xl p-5 space-y-8">
      <div className="text-center space-y-1">
        <h1 className="lag_text font-semibold">Sign In</h1>
      </div>

      <FormProvider {...formMethods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <CustomInput
            label="Email Address"
            isRequired
            startIcon={<Iconify icon="proicons:mail" />}
            name="email"
            control={control}
            placeholder="Enter your email address"
          />
          <CustomInput
            label="Password"
            isRequired
            startIcon={<Iconify icon="streamline-flex:padlock-square-1" />}
            name="password"
            control={control}
            placeholder="***********"
            type={visibility.current ? "text" : "password"}
            handleShowPassword={() => toggle("current")}
          />
          <Button
            isLoading={isPending || loading}
            disabled={isPending || loading}
            title="Sign In"
            type="submit"
          />
        </form>
      </FormProvider>
    </div>
  );
};

export default LoginPage;
