import { AuthForm } from "@/components/auth-form/ui/AuthForm";
import z, { ZodError } from "zod";

const UserSchema = z.object({
  id: z.union([z.string(), z.number()], {
    error: "ID должен быть строкой или числом",
  }),
  // id: z.union([z.string(), z.number()]),
  // id: z.string().or(z.number()),
  // id: z.coerce.number(),
  // password: z
  //   .string()
  //   .min(3)
  //   .max(8)
  //   .regex(/[A-Z]/, "Должны быть заглавные буквы")
  //   .regex(/[a-z]/, "Должны быть мал буквы")
  //   .regex(/[0-9]/, "Должны быть цифры"),

  theme: z.enum(["light", "dark"]),
  name: z
    .string()
    .min(3, "Минимум 3 символа")
    .max(5, "Макс 5 символов")
    .optional(),
  age: z.number().int("Введите целое число"),
  email: z.string().email("Некорректный формат email"),
  site: z.string().url("Некорректный url"),
  friends: z.array(z.string("Каждый друг должен быть строкой")).max(2),
  data: z.object({
    passport: z.number().int(),
    card: z.string(),
    title: z.string().nullable(),
    isMan: z.boolean(),
  }),
});

type User = z.infer<typeof UserSchema>;

const user = {
  password: "1gfJHK",
  theme: "light",
  id: 1,
  name: "dfd",
  age: 25,
  email: "asd@mail.ru",
  site: "http://john.doe.com",
  friends: ["Alex", "John"],
  data: {
    passport: 12345,
    card: "Bank",
    title: null,
    isMan: true,
  },
};

const EmailSchema = UserSchema.pick({ email: true });
// const EmailSchema = UserSchema.shape.email;
const email = "asdas";
const validatedEmail = EmailSchema.safeParse(email);
// console.log(validatedEmail);

// validatedEmail?.error?.issues.forEach((err) => {
//   console.log(err.message);
// });

// const StrSchema = z.string();
// const str = "5";

// console.log(StrSchema.safeParse(str));
// try {
//   const validatedUser = UserSchema.parse(user);
//   console.log(validatedUser);
// } catch (error) {
//   if (error instanceof ZodError) {
//     error.issues.forEach((err) => {
//       console.log(err.message);
//     });
//   }
// }

// const validatedUser = UserSchema.safeParse(user);
// // console.log(validatedUser);
// validatedUser?.error?.issues.forEach((err) => {
//   console.log(err.message);
// });

export function App() {
  return <AuthForm />;
}
