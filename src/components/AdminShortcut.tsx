"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// Credenciales de prueba para local (luego las puedes cambiar aquí)
const ADMIN_USER = "mp1318admin";
const ADMIN_PASS = "miyaball1318";

export default function AdminShortcut() {
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Escucha el atajo Ctrl + Shift + A
    const manejarTeclas = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        // Si ya tiene sesión iniciada, va directo al panel
        if (sessionStorage.getItem("admin_auth") === "true") {
          router.push("/admin");
        } else {
          setMostrarLogin((prev) => !prev);
          setError("");
        }
      }
      // Cerrar con Escape
      if (e.key === "Escape") {
        setMostrarLogin(false);
      }
    };

    window.addEventListener("keydown", manejarTeclas);
    return () => window.removeEventListener("keydown", manejarTeclas);
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem("admin_auth", "true");
      setMostrarLogin(false);
      setUsuario("");
      setPassword("");
      setError("");
      router.push("/admin");
    } else {
      setError("Credenciales incorrectas.");
    }
  };

  if (!mostrarLogin) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Acceso Administrativo</h2>
          <button
            onClick={() => setMostrarLogin(false)}
            className="text-slate-400 hover:text-slate-700"
          >
            ✕
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Panel privado de gestión del colectivo.
        </p>

        <form onSubmit={handleLogin} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Usuario
            </label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
              autoFocus
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"/>
          </div>
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-700 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800" >
            Ingresar al Panel
          </button>
        </form>
      </div>
    </div>
  );
}