import { useLogin } from "@/components/auth-form/model/useLogin";

export function AuthForm() {
  const { errors, isValid, isSubmitting, handleSubmit, register, onSubmit } =
    useLogin();

  return (
    <section className="flex bg-slate-950 h-screen justify-center items-center text-white">
      <div className="bg-white/5 w-full max-w-md rounded-2xl border border-white/10 p-6">
        {errors.root?.message && (
          <span
            style={{ whiteSpace: "pre-line" }}
            className="ml-1 text-[12px] text-rose-400"
          >
            {errors.root.message}
          </span>
        )}
        <header className="space-y-2 mb-6">
          <h1 className="text-2xl font-semibold">Authorization</h1>
          <p className="text-sm text-white/70">Sign in to use the app</p>
        </header>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <label className="block text-xs text-white/80">
            Username:
            <input
              type="text"
              placeholder="Input username"
              {...register("username")}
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
              {...register("password")}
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

          <button
            disabled={!isValid}
            type="submit"
            className="mt-2 w-full bg-emerald-400 px-4 py-2 rounded-lg text-slate-950 font-semibold hover:bg-emerald-300 transition cursor-pointer flex justify-center items-center disabled:bg-gray-600 disabled:cursor-auto"
          >
            {!isSubmitting ? (
              "Sign in"
            ) : (
              <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-slate-950/30 border-t-slate-950"></span>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
