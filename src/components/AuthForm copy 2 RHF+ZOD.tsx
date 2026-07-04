import React from "react";
import { FieldErrors, useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const UserSchema = z.object({
  username: z
    .string()
    .min(3, "Минимум 3 символа")
    .max(5, "Макс 5 символов")
    .refine((value) => value !== "admin", {
      message: "Error Admin forbidden",
    }),
  password: z
    .string()
    .min(3)
    .max(8)
    .regex(/[A-Z]/, "Должны быть заглавные буквы")
    .regex(/[a-z]/, "Должны быть мал буквы")
    .regex(/[0-9]/, "Должны быть цифры"),
});

type FormData = z.infer<typeof UserSchema>;

export function AuthForm() {
  const {
    register,
    control,
    handleSubmit,
    formState,
    watch,
    getValues,
    setValue,
    reset,
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
  });
  const { errors, isValid, isSubmitting } = formState;
  // console.log(isDirty);

  // const form = useForm();
  // const { register } = form;

  // const userValue = watch("username");
  // const [username, password] = watch(["username", "password"]);
  // console.log(username, password);
  // console.log(1);

  function onSubmit(data: FormData) {
    // console.log("Form submitted");
    // UserSchema.safeParse(data);
    // console.log(data);
  }
  // console.log(1);

  console.log(isSubmitting);

  function errorHandler(errors: FieldErrors<FormData>) {
    console.log(errors);
  }

  function getValsHandler() {
    // const all = getValues();

    console.log(getValues("password"));
  }

  return (
    <section className="flex bg-slate-950 h-screen justify-center items-center text-white">
      <div className="bg-white/5 w-full max-w-md rounded-2xl border border-white/10 p-6">
        <header className="space-y-2 mb-6">
          <h1 className="text-2xl font-semibold">Authorization</h1>
          <p className="text-sm text-white/70">Sign in to use the app</p>
        </header>
        <form
          onSubmit={handleSubmit(onSubmit, errorHandler)}
          className="space-y-4"
        >
          <label className="block text-xs text-white/80">
            Username:
            {/* {userValue} */}
            <input
              type="text"
              placeholder="Input username"
              {...register("username", {
                // required: "Username обязательно",
                // validate: (value) =>
                //   value !== "admin" || "Error Admin forbidden",
              })}
              className="w-full mt-2 border border-white/10 bg-black/30
              rounded-md px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-emerald-400 outline-none focus:ring-2 focus:ring-emerald-400/40
              "
            />
            {errors.username?.message && (
              <span className="ml-1 text-[8px] text-rose-400">
                {errors.username?.message}
              </span>
            )}
          </label>
          <label className="block text-xs text-white/80">
            Password:
            <input
              type="password"
              placeholder="********"
              {...register("password", {
                // required: "Pass is req",
                // pattern: {
                //   value: /^[A-Z0-9]*$/,
                //   message: "Invalid password",
                // },
              })}
              className="w-full mt-2 border border-white/10 bg-black/30
              rounded-md px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-emerald-400 outline-none focus:ring-2 focus:ring-emerald-400/40
              "
            />
            {errors.password?.message && (
              <span className="ml-1 text-[8px] text-rose-400">
                {errors.password?.message}
              </span>
            )}
          </label>

          {/* <button onClick={getValsHandler}>Get values</button>
          <button onClick={() => setValue("username", "John")}>Set John</button> */}
          {/* <button onClick={() => reset()}>RESET</button> */}
          <span onClick={() => trigger("username")}>Check username</span>
          <button
            // disabled={!isValid}
            type="submit"
            className="mt-2 w-full bg-emerald-400 px-4 py-2 rounded-lg text-slate-950 font-semibold hover:bg-emerald-300 transition cursor-pointer flex justify-center items-center disabled:bg-gray-400"
          >
            {!isSubmitting ? (
              "Sign in"
            ) : (
              <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-slate-950/30 border-t-slate-950"></span>
            )}
          </button>
        </form>
        <DevTool control={control} />
      </div>
    </section>
  );
}
