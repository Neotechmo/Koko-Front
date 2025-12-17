import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Coffee
} from "lucide-react";

type Props = {
  subtitle: string;
  children: ReactNode;
  bottom: ReactNode;
};

export default function AuthCard({ subtitle, children, bottom }: Props) {
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-[#fbf1dc] flex items-center justify-center px-6">
      <div className="w-full max-w-xl bg-white rounded-xl border border-black/10 shadow-sm">
        <div className="p-6">
          <button 
            type="button"
            className="inline-flex items-center gap-2 text-sm font-semibold text-black/70 hover:text-black"
            onClick={() => nav("/", { replace: true })}
          >
            <ArrowLeft className="text-lg leading-none" /> Volver
          </button>

          <div className="mt-6 text-center">
            <div className="text-3xl font-semibold">
              <Coffee className="text-[#f08a00] inline-block" /> KOKOMONCH
            </div>
            <p className="mt-2 text-black/60">{subtitle}</p>
          </div>

          <div className="mt-6">{children}</div>

          <div className="mt-6 text-center text-sm text-[#f08a00] font-medium">
            {bottom}
          </div>
        </div>
      </div>
    </div>
  );
}
