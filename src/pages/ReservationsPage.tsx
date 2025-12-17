import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/toast/ToastProvider";
import {
  Plus,
  X,
  CalendarDays,
  LogOut,
  User,
  Clock,
  Users,
  Coffee
} from "lucide-react";

type Reservation = {
  id: string;
  name: string;
  dateText: string;
  people: number;
};

export default function ReservationsPage() {
  const username: string | null = null; // cambia a "Christian" para ver estado logueado

  const nav = useNavigate();
  const { toast } = useToast();

  // UI state: mostrar/ocultar formulario
  const [showForm, setShowForm] = useState(false);

  // Form state (mock)
  const [name, setName] = useState("");
  const [date, setDate] = useState(""); // YYYY-MM-DD
  const [people, setPeople] = useState<number | "">("");

  // Mock data
  const reservations: Reservation[] = [
    { id: "1", name: "Juan Perez", dateText: "2024-06-15 19:00", people: 4 },
  ];

  const onLogout = () => {
    toast({ title: "Sesión cerrada", type: "info" });
    nav("/", { replace: true });
  };

  const onOpenForm = () => setShowForm(true);

  const onCancelForm = () => {
    setShowForm(false);
    // opcional: limpiar
    // setName(""); setDate(""); setPeople("");
  };

  const onConfirmReservation = () => {
    // Aquí luego harás POST al backend
    toast({ title: "Reserva creada (mock)", type: "success" });
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#fbf1dc]">
      {/* HEADER */}
      <header className="h-16 bg-white border-b border-black/10 flex items-center justify-between px-6">
        <div className="flex items-center gap-3 font-semibold text-lg">
          <Coffee className="text-[#f08a00] text-2xl leading-none" />
          Kokomonch
        </div>

        <div className="flex items-center gap-3">
          {/* Username (menu futuro) */}
          {username && (
            <button
              type="button"
              className="h-10 px-4 rounded-lg border border-black/10 bg-white hover:bg-black/5 font-semibold inline-flex items-center gap-2"
              onClick={() => console.log("Abrir menú")}
            >
              <span className="w-8 h-8 rounded-full bg-black/10 inline-flex items-center justify-center">
                <User className="h-4 w-4 text-black/60" />
              </span>
              <span className="text-sm">{username}</span>
            </button>
          )}

          <button
            type="button"
            className="h-10 px-4 rounded-lg border border-black/10 bg-white hover:bg-black/5 font-semibold inline-flex items-center gap-2"
            onClick={onLogout}
          >
            <LogOut className="h-4 w-4" />
            {username ? "Cerrar Sesión" : "Salir"}
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT CARD */}
          <section className="bg-white rounded-xl border border-black/10 p-6">
            <h2 className="text-xl font-semibold">Bienvenido a Kokomonch</h2>
            <p className="text-black/60 mt-1">
              Reserva tu mesa y disfruta de nuestro ambiente acogedor
            </p>

            <div className="mt-4 rounded-xl overflow-hidden border border-black/10">
              <img
                src="/kokomonch.jpg"
                alt="Café"
                className="w-full h-56 object-cover"
              />
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex gap-3">
                <span className="text-[#f08a00] mt-0.5">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold">Horarios</div>
                  <div className="text-black/60">
                    Lunes a Domingo: 8:00 AM - 10:00 PM
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-[#f08a00] mt-0.5">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold">Capacidad</div>
                  <div className="text-black/60">Grupos de 1 a 12 personas</div>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: CTA + FORM */}
          <div className="space-y-6">
            {/* CTA (solo cuando NO hay formulario) */}
            {!showForm && (
              <button
                type="button"
                className="h-12 w-full rounded-xl bg-[#d97706] text-white font-semibold flex items-center justify-center gap-2 shadow"
                onClick={onOpenForm}
              >
                <Plus className="h-5 w-5" />
                Nueva Reserva
              </button>
            )}

            {/* FORM (solo cuando showForm) */}
            {showForm && (
              <section className="bg-white rounded-xl border border-black/10 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Nueva Reserva</h2>
                    <p className="text-black/60 mt-1">
                      Completa los datos para reservar tu mesa
                    </p>
                  </div>

                  <button
                    type="button"
                    className="h-10 px-4 rounded-lg border border-black/10 bg-white hover:bg-black/5 font-semibold inline-flex items-center gap-2"
                    onClick={onCancelForm}
                  >
                    <X className="h-4 w-4" />
                    Cancelar
                  </button>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Nombre
                    </label>
                    <input
                      className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
                      placeholder="Tu nombre completo"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Fecha de la Reserva
                    </label>
                    <div className="relative">
                      <input
                        className="w-full h-11 rounded-lg bg-[#f3f3f5] pl-4 pr-4 outline-none border border-transparent focus:border-black/20"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Cantidad de Personas
                    </label>
                    <input
                      className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
                      type="number"
                      min={1}
                      max={12}
                      placeholder="Ej: 2"
                      value={people}
                      onChange={(e) => {
                        const v = e.target.value;
                        setPeople(v === "" ? "" : Number(v));
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    className="w-full h-11 rounded-lg bg-[#f08a00] text-white font-semibold shadow"
                    onClick={onConfirmReservation}
                  >
                    Confirmar Reserva
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>

        {/* LISTA ABAJO */}
        <section className="bg-white rounded-xl border border-black/10 p-6 mt-6">
          <h2 className="text-xl font-semibold">Tus Reservas</h2>
          <p className="text-black/60 mt-1">
            {reservations.length === 0
              ? "No tienes reservas aún"
              : `${reservations.length} reserva registrada`}
          </p>

          {reservations.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-black/50">
              <div className="text-4xl">📅</div>
              <p className="mt-3">Crea tu primera reserva para comenzar</p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {reservations.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-[#f4c36a] bg-[#fff7e6] p-4"
                >
                  <div className="font-semibold text-lg">{r.name}</div>

                  <div className="mt-3 space-y-2 text-black/70">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-black/50" />
                      <span>{r.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-black/50" />
                      <span>{r.dateText}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-black/50" />
                      <span>{r.people} personas</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
