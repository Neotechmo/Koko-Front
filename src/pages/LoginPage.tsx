import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useToast } from "../components/toast/ToastProvider";

export default function LoginPage() {
  const nav = useNavigate();
  const { toast } = useToast();

  return (
    <AuthCard
      subtitle="Inicia sesión para gestionar tus reservas"
      bottom={
        <>
          <Link className="underline" to="/register">
          ¿No tienes cuenta?{" "}
            Regístrate
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Bienvenido, Christian!", type: "success" });
          nav("/reservas");
        }}
      >
        <div>
          <label className="block text-sm font-semibold mb-2">Correo electrónico</label>
          <input
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
            placeholder="tu@email.com"
            type="email"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Contraseña</label>
          <input
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
            placeholder="********"
            type="password"
          />
        </div>

        <button className="w-full h-11 rounded-lg bg-[#f08a00] text-white font-semibold shadow">
          Iniciar Sesión
        </button>
      </form>
    </AuthCard>
  );
}
