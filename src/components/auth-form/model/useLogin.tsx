import { login } from "@/components/auth-form/api";
import {
  LoginContract,
  LoginDTOContract,
} from "@/components/auth-form/contracts";
import { Login } from "@/components/auth-form/types";
import { routes } from "@/shared/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";

export function useLogin() {
  const { register, handleSubmit, formState, setError } = useForm<Login>({
    resolver: zodResolver(LoginContract),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
  });
  const { errors, isValid, isSubmitting } = formState;
  const navigate = useNavigate();

  async function onSubmit(credentials: Login) {
    try {
      // Не нужно потому что зод уже при OnSubmit проверяет данные через схему. Это нужно будет сделать если нет RHF если запросы сами отправляем через fetch или axios.
      // LoginContract.parse(credentials);
      const data = await login(credentials);
      LoginDTOContract.parse(data);
      // localStorage.setItem("isAuth", JSON.stringify(true));

      // document.cookie = "isAuth=true; max-age=3600";

      // document.cookie = `accessToken=${data.accessToken}; max-age=1800; path=/`;
      // document.cookie = `refreshToken=${data.refreshToken}; max-age=3600; path=/`;
      // console.log("Установили куки");

      navigate(routes.root, { replace: true });
    } catch (error) {
      let message;
      if (error instanceof AxiosError) {
        message = "Ошибка при вводе логина или пароля";
      } else if (error instanceof ZodError) {
        message = "Ошибка на сервере";
      }
      // console.log(error);
      // const arrMessages = (error as ZodError).issues.map((err) => err.message);
      // console.log(messages);
      // const messsage = arrMessages.join("\n");

      setError("root", {
        type: "server",
        // message: "Invalid login or password",
        message: message,
        // message: (error as AxiosError).message,
      });
    }
  }

  return { errors, isValid, isSubmitting, handleSubmit, register, onSubmit };
}
