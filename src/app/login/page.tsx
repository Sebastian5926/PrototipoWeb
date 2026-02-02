export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
      <form className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Correo"
          className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
        />
        <input
          type="password"
          placeholder="Contraseña"
          className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="mt-2 rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-white">
          Entrar
        </button>
      </form>
    </section>
  );
}
