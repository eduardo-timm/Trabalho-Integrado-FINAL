import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Reports from "./pages/Reports";
import Mechanics from "./pages/Mecanicas";
import Navbar from "./components/Navbar";

export default function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("usuarioLogado"));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onLogin = () => {
      try {
        setUsuarioLogado(JSON.parse(localStorage.getItem("usuarioLogado")));
      } catch {
        setUsuarioLogado(null);
      }
    };
    const onLogout = () => setUsuarioLogado(null);

    window.addEventListener("app:login", onLogin);
    window.addEventListener("app:logout", onLogout);

    return () => {
      window.removeEventListener("app:login", onLogin);
      window.removeEventListener("app:logout", onLogout);
    };
  }, []);

  return (
    <Router>
      {usuarioLogado && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={<Navigate to={usuarioLogado ? (usuarioLogado.tipo === "admin" ? "/relatorios" : "/mecanicas") : "/login"} replace />}
        />
        <Route
          path="/login"
          element={usuarioLogado ? <Navigate to={usuarioLogado.tipo === "admin" ? "/relatorios" : "/mecanicas"} replace /> : <Login />}
        />
        <Route
          path="/relatorios"
          element={
            usuarioLogado?.tipo === "admin" ? <Reports /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/mecanicas"
          element={
            usuarioLogado?.tipo === "user" ? <Mechanics /> : <Navigate to="/login" replace />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
