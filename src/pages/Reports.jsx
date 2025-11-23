import React, { useState, useEffect, useRef } from "react";

export default function Reports() {
  const [veiculos, setVeiculos] = useState([]);
  const [relatorios, setRelatorios] = useState([]);
  const [entrada, setEntrada] = useState({
    modelo: "",
    placa: "",
    data: "",
    km: "",
    notas: "",
  });
  const listaRef = useRef(null);

  const API_URL = "http://localhost:3000";

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (!usuario || usuario.tipo !== "admin") {
      alert("Acesso negado");
      window.location.href = "/login";
    }
  }, []);

  useEffect(() => {
    const carregarDados = async () => {
      const v = await fetch(`${API_URL}/veiculos`).then((r) => r.json());
      const rts = await fetch(`${API_URL}/relatorios`).then((r) => r.json());
      setVeiculos(v);
      setRelatorios(rts.reverse());
    };
    carregarDados();
  }, []);

  const adicionar = async (e) => {
    e.preventDefault();

    if (!entrada.modelo || !entrada.placa) {
      alert("Informe o modelo e a placa do veículo");
      return;
    }

    let veiculo = veiculos.find((v) => v.placa === entrada.placa);
    if (!veiculo) {
      const resposta = await fetch(`${API_URL}/veiculos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          modelo: entrada.modelo,
          placa: entrada.placa,
          usuario: "user", // <--- Adição do campo 'usuario' aqui
        }),
      });
      veiculo = await resposta.json();
      setVeiculos([...veiculos, veiculo]);
    }

    if (!entrada.data || !entrada.km || !entrada.notas) {
      alert("Preencha data, quilometragem e notas do relatório");
      return;
    }

    const novoRelatorio = {
      veiculoId: veiculo.id,
      data: entrada.data,
      km: entrada.km,
      notas: entrada.notas,
    };

    const respostaRelatorio = await fetch(`${API_URL}/relatorios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoRelatorio),
    });
    const relatorioSalvo = await respostaRelatorio.json();

    setRelatorios([relatorioSalvo, ...relatorios]);
    setEntrada({ modelo: "", placa: "", data: "", km: "", notas: "" });

    // Notifique que um novo reparo foi adicionado
    window.dispatchEvent(new CustomEvent("reparo:adicionado", { detail: relatorioSalvo }));

    setTimeout(() => {
      listaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  return (
  <div className="min-h-screen bg-neutral-900 text-white max-w-5xl mx-auto p-4 space-y-6">
      <h2 className="text-2xl font-semibold">Relatórios de Manutenção</h2>

      <form onSubmit={adicionar} className="grid grid-cols-1 md:grid-cols-5 gap-2">
        <input
          className="border p-2 rounded"
          placeholder="Modelo"
          value={entrada.modelo}
          onChange={(e) => setEntrada({ ...entrada, modelo: e.target.value })}
        />
        <input
          className="border p-2 rounded"
          placeholder="Placa"
          value={entrada.placa}
          onChange={(e) => setEntrada({ ...entrada, placa: e.target.value })}
        />
        <input
          className="border p-2 rounded"
          type="date"
          value={entrada.data}
          onChange={(e) => setEntrada({ ...entrada, data: e.target.value })}
        />
        <input
          className="border p-2 rounded"
          placeholder="KM"
          value={entrada.km}
          onChange={(e) => setEntrada({ ...entrada, km: e.target.value })}
        />
        <input
          className="border p-2 rounded md:col-span-2"
          placeholder="Notas"
          value={entrada.notas}
          onChange={(e) => setEntrada({ ...entrada, notas: e.target.value })}
        />
        <button className="bg-green-600 text-white px-3 py-2 rounded md:col-span-1">
          Adicionar
        </button>
      </form>

      <div ref={listaRef}>
        <h3 className="font-semibold mb-2">Relatórios Recentes</h3>
        {relatorios.length ? (
          <div className="space-y-2">
            {relatorios.map((r) => {
              const v = veiculos.find((v) => v.id === r.veiculoId) || {};
              return (
                <div key={r.id} className="border p-2 rounded bg-neutral-300 text-black">
                  <div className="font-medium">
                    {v.modelo} - {v.placa}
                  </div>
                  <div className="text-sm text-gray-600">
                    Data: {r.data} · KM: {r.km}
                  </div>
                  <div>{r.notas}</div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-sm text-gray-500">Nenhum relatório ainda.</div>
        )}
      </div>
    </div>
  );
}