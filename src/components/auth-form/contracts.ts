import z from "zod";

export const LoginSchema = z.object({
  username: z.string().min(3, "Минимум 3 символа"),
  password: z.string().min(3, "Минимум 3 символа"),
});

export const LoginDTOSchema = z.object({
  id: z.int(),
  username: z.string({
    error: "Ошибка в username",
  }),
  email: z.email(),
  image: z.url(),
  accessToken: z.string(),
  refreshToken: z.string(),
});

export const RefreshTokenDTOSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export const RefreshTokenSchema = RefreshTokenDTOSchema.shape.refreshToken;
