import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));

  const sair = () => {
    localStorage.removeItem("usuarioLogado");
    window.dispatchEvent(new Event("app:logout"));
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-red-700 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">Smart Auto</h1>
        </div>

        <button
          aria-label="Abrir menu"
          onClick={() => setOpen(!open)}
          className="md:hidden bg-red-800/20 p-2 rounded"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        <div className={`${open ? 'block' : 'hidden'} md:flex md:items-center md:gap-4`}>
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            {usuario?.tipo === "admin" && (
              <Link to="/relatorios" className="hover:bg-red-800 px-3 py-2 rounded transition-colors">
                Relatórios
              </Link>
            )}
            {usuario?.tipo === "user" && (
              <Link to="/mecanicas" className="hover:bg-red-800 px-3 py-2 rounded transition-colors">
                Mecânicas
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3 mt-3 md:mt-0 md:ml-4">
            {usuario && <span className="italic text-sm md:text-base">Olá, {usuario.usuario}</span>}
            <button
              onClick={sair}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition-colors text-sm md:text-base"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
