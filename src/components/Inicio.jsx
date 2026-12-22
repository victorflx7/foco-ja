import { useState } from "react";
import { useNavigate } from "react-router-dom";

const dadosSemanais = [
  { dia: "Seg", minutos: 60, sessoes: 1 },
  { dia: "Ter", minutos: 20, sessoes: 2 },
  { dia: "Qua", minutos: 30, sessoes: 0 },
  { dia: "Qui", minutos: 10, sessoes: 3 },
  { dia: "Sex", minutos: 27, sessoes: 2 },
  { dia: "Sab", minutos: 90, sessoes: 2 },
  { dia: "Dom", minutos: 40, sessoes: 1 },
];

function Inicio() {
  const navigate = useNavigate();
  const [modo, setModo] = useState("minutos");

  const getValor = (item) => (modo === "minutos" ? item.minutos : item.sessoes);
  const maxValor = Math.max(...dadosSemanais.map(getValor), 1);

  return (
    <div className="flex flex-col gap-6 px-6 pb-8">
      <h1 className="font-bold text-2xl">Dashboard</h1>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 border border-gray-200 px-6 py-5 rounded-2xl">
        <div>
          <h2 className="font-extrabold text-lg">Olá, Usuário! 👋</h2>
          <p className="text-gray-500 text-sm font-medium">
            Você já completou{" "}
            <span className="font-bold text-emerald-600">3 sessões hoje</span>.
            Continue nesse ritmo para manter sua sequência ativa.
          </p>
        </div>

        <button
          type="button"
          className="flex flex-row h-12 px-4 bg-[#0f8d52] rounded-2xl items-center gap-2 cursor-pointer shrink-0"
          onClick={() => navigate("feynman")}
        >
          <img src="/plus_icon_white.svg" alt="" className="h-5" />
          <span className="text-xs md:text-sm text-white font-bold leading-tight">
            Nova Sessão Feynman
          </span>
          <img src="/arrow_icon_white.svg" alt="" className="h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs text-gray-500 font-bold">
              TOTAL DE SESSÕES
            </h2>
            <span className="bg-green-200 text-green-800 font-bold text-[11px] px-2 py-0.5 rounded-full">
              +3 hoje
            </span>
          </div>
          <p className="font-bold text-2xl">9 sessões</p>
          <p className="text-xs text-gray-400">Acumuladas esta semana</p>
        </div>

        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <h2 className="text-xs text-gray-500 font-bold">MÉTODO MAIS USADO</h2>
          <p className="font-bold text-2xl">Feynman</p>
          <p className="text-xs text-gray-400">78% das atividades</p>
        </div>

        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <h2 className="text-xs text-gray-500 font-bold">TEMPO EM FOCO</h2>
          <p className="font-bold text-2xl">2h45min</p>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-emerald-500 rounded-full" />
          </div>
        </div>

        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs text-gray-500 font-bold">
              SEQUÊNCIA DE ESTUDOS
            </h2>
            <span className="text-xs">🔥</span>
          </div>
          <p className="font-bold text-2xl">5 dias seguidos</p>
          <p className="text-xs text-gray-400">Recorde pessoal: 12 dias</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Desempenho Semanal
              </h3>
              <p className="text-xs text-gray-500">
                Acompanhe seu ritmo de estudos de segunda a domingo
              </p>
            </div>

            <div className="inline-flex bg-gray-100 p-1 rounded-xl self-start sm:self-auto">
              <button
                type="button"
                aria-pressed={modo === "minutos"}
                onClick={() => setModo("minutos")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  modo === "minutos"
                    ? "bg-[#0f8d52] text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Minutos
              </button>

              <button
                type="button"
                aria-pressed={modo === "sessões"}
                onClick={() => setModo("sessões")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  modo === "sessões"
                    ? "bg-[#0f8d52] text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Sessões
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 items-end gap-2 flex-1 min-h-[260px] pt-4 border-b border-gray-200">
            {dadosSemanais.map((item) => {
              const valor = getValor(item);
              const altura = Math.round((valor / maxValor) * 100);
              const label =
                modo === "minutos"
                  ? `${valor} min`
                  : `${valor} ${valor === 1 ? "sessão" : "sessões"}`;

              return (
                <div
                  key={item.dia}
                  className="flex flex-col items-center h-full justify-end group"
                >
                  <span className="text-[11px] text-gray-500 font-semibold mb-1.5">
                    {modo === "minutos" ? `${valor}m` : valor}
                  </span>

                  <div className="w-full flex items-end justify-center h-44">
                    <div
                      title={`${item.dia}: ${label}`}
                      style={{ height: `${altura}%` }}
                      className={`w-8 rounded-t-lg transition-all ${
                        valor === 0
                          ? "bg-gray-200 min-h-[4px]"
                          : "bg-emerald-400 group-hover:bg-[#0f8d52]"
                      }`}
                    />
                  </div>

                  <span className="text-xs text-gray-500 mt-2">{item.dia}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className=" border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs text-gray-500 font-bold">Foco Rápido</h2>
              <span className="bg-green-200 text-green-800 font-bold text-[11px] px-2 py-0.5 rounded-full">
                Pomodoro
              </span>
            </div>
            <div className="flex flex-col justify-center">
            <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl w-full gap-1">
              <button
                type="button"
                aria-pressed={modo === "minutos"}
                onClick={() => setModo("minutos")}
                className={`py-2.5 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  modo === "minutos"
                    ? "bg-white text-gray-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Foco (25min)
              </button>

              <button
                type="button"
                aria-pressed={modo === "sessões"}
                onClick={() => setModo("sessões")}
                className={`py-2.5 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  modo === "sessões"
                    ? "bg-white text-gray-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pausa Curta (5min)
              </button>
            </div>
            <div className="flex flex-col bg-gray-50 justify-center text-center h-40 mt-5 rounded-lg">
                <h1 className="font-extrabold text-[50px] tracking-tighter">
                  25:00
                </h1>
                <p className="font-semibold text-sm text-gray-500">Pronto para começar</p>
            </div>
            <div className="flex flex-row gap-4 mt-5">
            <button className="bg-[#4cb678] w-9/12 h-10 rounded-lg font-bold text-white text-sm cursor-pointer">
              Iniciar Foco
            </button>
            <button className="bg-green-200 w-3/12 h-10 rounded-lg font-bold text-green-800 text-sm cursor-pointer">
              Reiniciar
            </button>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;
