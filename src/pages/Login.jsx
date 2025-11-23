import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const fazerLogin = (e) => {
    e.preventDefault();

    let tipoUsuario = null;

    if (usuario === "admin" && senha === "admin123") {
      tipoUsuario = "admin";
    } else if (usuario === "user" && senha === "user123") {
      tipoUsuario = "user";
    } else {
      alert("Usuário ou senha inválidos");
      return;
    }

    const usuarioLogado = { usuario, tipo: tipoUsuario };
    localStorage.setItem("usuarioLogado", JSON.stringify(usuarioLogado));
    window.dispatchEvent(new Event("app:login"));
    navigate(tipoUsuario === "admin" ? "/relatorios" : "/mecanicas", { replace: true });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-900 text-white p-4">
      <form
        onSubmit={fazerLogin}
        className="bg-neutral-300 text-black p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-sm flex flex-col space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-2">Smart Auto</h2>
        <input
          type="text"
          placeholder="Usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white py-2 rounded transition-colors"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
