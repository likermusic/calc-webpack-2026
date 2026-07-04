import { login } from "@/components/auth-form/api";
import { AuthSchema, AuthType } from "@/components/auth-form/types";
import { routes } from "@/shared/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export function useLogin() {
  const { register, handleSubmit, formState, setError } = useForm<AuthType>({
    resolver: zodResolver(AuthSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
  });
  const { errors, isValid, isSubmitting } = formState;
  const navigate = useNavigate();

  async function onSubmit(credentials: AuthType) {
    try {
      const data = await login(credentials);
      // localStorage.setItem("isAuth", JSON.stringify(true));
      // document.cookie = "isAuth=true; max-age=3600";
      document.cookie = `accessToken=${data.accessToken}; max-age=1800; path=/`;
      document.cookie = `refreshToken=${data.refreshToken}; max-age=3600; path=/`;

      navigate(routes.root, { replace: true });
    } catch {
      setError("root", {
        type: "server",
        message: "Invalid login or password",
        // message: (error as AxiosError).message,
      });
    }
  }

  return { errors, isValid, isSubmitting, handleSubmit, register, onSubmit };
}
