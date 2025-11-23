import React, { useState, useEffect } from "react";
import StarSelector from "../components/StarSelector";

export default function Mechanics() {
  const [mecanicas, setMecanicas] = useState([]);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [relatorios, setRelatorios] = useState([]);
  const API_URL = "http://localhost:3000";

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (!usuario || usuario.tipo !== "user") {
      alert("Acesso negado");
      window.location.href = "/login";
      return;
    }

    const carregarDados = async () => {
      try {
        const veiculos = await fetch(`${API_URL}/veiculos`).then((r) => r.ok ? r.json() : []);
        const relatorios = await fetch(`${API_URL}/relatorios`).then((r) => r.ok ? r.json() : []);
        const mecanicas = await fetch(`${API_URL}/mecanicas`).then((r) => r.ok ? r.json() : []);
        const avaliacoes = await fetch(`${API_URL}/avaliacoes`).then((r) => r.ok ? r.json() : []);

        // Encontre os veículos associados ao usuário logado
        const veiculosUsuario = veiculos.filter((v) => v.usuario === usuario.usuario);

        if (veiculosUsuario.length === 0) {
          alert("Nenhum veículo encontrado para este usuário.");
          setRelatorios([]);
          setMecanicas(mecanicas);
          setAvaliacoes(avaliacoes);
          return;
        }

        // Filtre os relatórios associados aos veículos do usuário
        const relatoriosUsuario = relatorios.filter((r) =>
          veiculosUsuario.some((v) => v.id === r.veiculoId)
        );

        setRelatorios(relatoriosUsuario);
        setMecanicas(mecanicas);
        setAvaliacoes(avaliacoes);
      } catch (error) {
        console.error("Erro ao carregar os dados:", error.message);
      }
    };

    carregarDados();
  }, []);

  const mediaAvaliacao = (id) => {
    const avs = avaliacoes.filter((a) => a.mecanicaId === id);
    if (avs.length === 0) return 0;
    const total = avs.reduce((s, a) => s + a.estrelas, 0);
    return (total / avs.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white max-w-4xl mx-auto p-4 space-y-6">
      <h2 className="text-2xl font-semibold">Mecânicas</h2>

      <div className="space-y-3">
        {mecanicas.length ? (
          mecanicas.map((m) => (
            <div key={m.id} className="border p-3 rounded bg-neutral-300 text-black flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <div className="font-medium">{m.nome}</div>
                <div className="text-sm text-gray-600">{m.endereco}</div>
              </div>
              <div className="flex items-center gap-2">
                <StarSelector
                  valor={parseFloat(mediaAvaliacao(m.id))}
                  aoAlterar={(v) => console.log(`Avaliação enviada: ${v} estrelas para mecânica ${m.id}`)}
                />
                <span className="text-sm text-gray-600">{mediaAvaliacao(m.id)} ★</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-500 text-sm">Nenhuma mecânica cadastrada.</div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Reparos do seu veículo</h3>
        {relatorios.length ? (
          relatorios.map((r) => (
            <div key={r.id} className="border p-3 rounded bg-neutral-300 text-black">
              <div className="font-medium">Data: {r.data}</div>
              <div className="text-sm text-gray-600">KM: {r.km}</div>
              <div>{r.notas}</div>
            </div>
          ))
        ) : (
          <div className="text-gray-500 text-sm">Nenhum reparo registrado para o seu veículo.</div>
        )}
      </div>
    </div>
  );
}
