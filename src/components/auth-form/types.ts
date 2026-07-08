import {
  LoginContract,
  LoginDTOContract,
} from "@/components/auth-form/contracts";
import z from "zod";

// export type Login = z.infer<typeof LoginContract>;
// LoginContract
export type Login = z.infer<typeof LoginContract>;

// export type LoginDTO = {
//   id: number;
//   username: string;
//   email: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   image: string;
//   accessToken: string;
//   refreshToken: string;
// };

export type LoginDTO = z.infer<typeof LoginDTOContract>;
