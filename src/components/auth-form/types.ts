import z from "zod";

export const AuthSchema = z.object({
  username: z.string().min(3, "Минимум 3 символа"),
  password: z.string().min(3, "Минимум 3 символа"),
});

export type AuthType = z.infer<typeof AuthSchema>;

export type AuthResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};
