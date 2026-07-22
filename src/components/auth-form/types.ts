import {
  LoginSchema,
  LoginDTOSchema,
  RefreshTokenDTOSchema,
  RefreshTokenSchema,
} from "@/components/auth-form/contracts";
import z from "zod";

// export type Login = z.infer<typeof LoginSchema>;
// LoginSchema
export type Login = z.infer<typeof LoginSchema>;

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

export type LoginDTO = z.infer<typeof LoginDTOSchema>;

export type RefreshTokenDTO = z.infer<typeof RefreshTokenDTOSchema>;

export type RefreshToken = z.infer<typeof RefreshTokenSchema>;
