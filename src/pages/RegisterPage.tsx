import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthCard from "../components/AuthCard";
import { useToast } from "../components/toast/ToastProvider";

export default function RegisterPage() {
  const nav = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.password) {
      toast({
        title: "Completa todos los campos",
        type: "error",
      });
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast({
        title: "Las contraseñas no coinciden",
        type: "error",
      });
      return;
    }

    // aquí luego irá el POST al backend
    toast({
      title: "Cuenta creada correctamente",
      type: "success",
    });

    nav("/reservas");
  };

  return (
    <AuthCard
      subtitle="Crea tu cuenta para hacer reservas"
      bottom={
        <Link className="underline" to="/login">
          ¿Ya tienes cuenta? Inicia sesión
        </Link>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Nombre */}
        <div>
          <label className="block text-sm font-semibold mb-2">Nombre</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Tu nombre completo"
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
          />
        </div>

        {/* Correo */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Correo electrónico
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
          />
        </div>

        {/* Teléfono */}
        <div>
          <label className="block text-sm font-semibold mb-2">Teléfono</label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="Ej. 4771234567"
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
          />
        </div>

        {/* Contraseña */}
        <div>
          <label className="block text-sm font-semibold mb-2">Contraseña</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="********"
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
          />
        </div>

        {/* Confirmar contraseña */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Confirmar contraseña
          </label>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="********"
            className="w-full h-11 rounded-lg bg-[#f3f3f5] px-4 outline-none border border-transparent focus:border-black/20"
          />
        </div>

        <button className="w-full h-11 rounded-lg bg-[#f08a00] text-white font-semibold shadow">
          Crear Cuenta
        </button>
      </form>
    </AuthCard>
  );
}
