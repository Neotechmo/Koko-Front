import { useNavigate } from "react-router-dom";
import { useToast } from "../components/toast/ToastProvider";

export default function LandingPage() {
  const nav = useNavigate();
  const { toast } = useToast();

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: "url(/kokomonch.jpg)" }}
      />

      {/* overlay general */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6">
          {/* scrim: garantiza contraste solo donde está el texto */}
          <div className="text-center max-w-3xl px-8 py-8 rounded-2xl bg-black/35 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-3">
              <span className="text-[#f08a00] text-4xl leading-none">☕</span>
              <h1 className="text-white text-6xl font-semibold tracking-tight">
                KOKOMONCH
              </h1>
            </div>

            <p className="text-white/95 mt-4 text-lg">
              Reserva tu mesa y disfruta de una experiencia única en nuestra cafetería
            </p>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                className="h-11 px-8 rounded-lg bg-[#f08a00] text-white font-semibold shadow"
                onClick={() => nav("/login")}
              >
                Iniciar Sesión
              </button>
              <button
                type="button"
                className="h-11 px-8 rounded-lg bg-white text-black font-semibold shadow"
                onClick={() => {
                    toast({ title: "Continuando como invitado", type: "success" });
                    nav("/reservas");
                }}
              >
                Continuar como Invitado
              </button>
            </div>
          </div>
        </div>

        {/* footer azul tenue */}
        <footer className="relative">
          <div className="absolute inset-0 bg-[#101828]" />
          <div className="relative h-14 flex items-center justify-center text-white/75">
            © 2025 Kokomonch - Café & Reservas
          </div>
        </footer>
      </div>
    </div>
  );
}
