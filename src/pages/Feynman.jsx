
import { useState } from "react";
import { salvarNota } from "../services/functionSave";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

const etapas = ["Tema", "Explicar", "Lacunas", "Simplificar", "Resumo"];

function Feynman() {
  const [etapa, setEtapa] = useState(1);
  const [tema, setTema] = useState("");
  const [explicar, setExplicar] = useState("");
  const [lacunas, setLacunas] = useState("");
  const [simplificar, setSimplificar] = useState("");
  const [resumo, setResumo] = useState("");

  const navigate = useNavigate();

  async function avancar() {
    if (etapa === 5) {
      try {
        const id = auth.currentUser?.uid;

        if (!id) {
          console.log("Usuário não autenticado");
          return;
        }

        await salvarNota(id, {
          tema,
          explicar,
          lacunas,
          simplificar,
          metodo: "Feynman",
        });

        console.log("Salvo no Firebase!");
      } catch (erro) {
        console.error("Erro ao salvar:", erro);
        return;
      }
    }

    setEtapa(Math.min(etapa + 1, 6));
  }

  function voltar() {
    setEtapa(etapa - 1);
  }

  function novaSessao() {
    setEtapa(1);
    setTema("");
    setExplicar("");
    setLacunas("");
    setSimplificar("");
    setResumo("");
  }

  function atalhoAvancar(e) {
    if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      avancar();
    }
  }

  return (
    <div className="flex flex-1 min-h-0 flex-col">
      <div className="flex flex-1 min-h-0 flex-col gap-3 px-4 sm:px-6 pb-3">

        {/* Título */}
        <h1 className="text-2xl font-bold shrink-0">
          Técnica Feynman
        </h1>

        {/* Indicador de etapas */}
        <div className="flex w-full max-w-3xl mx-auto shrink-0 items-start">
          {etapas.map((nome, index) => {
            const numero = index + 1;
            const concluida = etapa > numero;
            const atual = etapa === numero;
            const ultima = index === etapas.length - 1;

            return (
              <div
                key={nome}
                className="relative flex flex-1 min-w-0 flex-col items-center gap-1"
              >
                {!ultima && (
                  <div
                    className={`absolute left-1/2 top-4 h-0.5 w-full ${
                      concluida
                        ? "bg-[#059669]"
                        : "bg-[#dae1e9]"
                    }`}
                  />
                )}

                <div
                  className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    concluida || atual
                      ? "bg-[#059669]"
                      : "bg-[#dae1e9]"
                  }`}
                >
                  {concluida || etapa === 6 ? (
                    <img
                      src="/check_icon_white.svg"
                      className="h-4"
                      alt="Concluído"
                    />
                  ) : (
                    <span
                      className={`text-sm font-bold ${
                        atual ? "text-white" : "text-gray-600"
                      }`}
                    >
                      {numero}
                    </span>
                  )}
                </div>

                <span
                  className={`text-center text-[10px] sm:text-xs leading-tight ${
                    concluida || atual || etapa === 6
                      ? "font-semibold text-[#059669]"
                      : "text-gray-500"
                  }`}
                >
                  {nome}
                </span>
              </div>
            );
          })}
        </div>

        {/* Cartão principal */}
        <div className="flex flex-1 min-h-[340px] flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 sm:p-5 shadow-sm">

          
          {etapa === 1 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-xl font-bold">
                Tema
              </h2>

              <input
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    avancar();
                  }
                }}
                type="text"
                className="w-full max-w-md rounded-lg border border-gray-300 px-4 py-3 text-center text-sm shadow-sm placeholder-green-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="Digite o tema desejado"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
              />

              <p className="text-xs text-gray-400">
                Enter para continuar
              </p>
            </div>
          )}

          
          {etapa === 2 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-xl font-bold">
                Agora explique-o
              </h2>

              <textarea
                onKeyDown={atalhoAvancar}
                className="h-40 sm:h-44 w-full rounded-lg border border-gray-300 p-4 text-sm resize-none overflow-y-auto shadow-sm placeholder-green-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="Explique o tema com suas próprias palavras..."
                value={explicar}
                onChange={(e) => setExplicar(e.target.value)}
              />

              <p className="text-xs text-gray-400">
                Ctrl + Enter para continuar
              </p>
            </div>
          )}

          
          {etapa === 3 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-xl font-bold">
                Teve partes que não entendeu?
              </h2>

              <textarea
                onKeyDown={atalhoAvancar}
                className="h-40 sm:h-44 w-full rounded-lg border border-gray-300 p-4 text-sm resize-none overflow-y-auto shadow-sm placeholder-green-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="Diga o que não entendeu..."
                value={lacunas}
                onChange={(e) => setLacunas(e.target.value)}
              />

              <p className="text-xs text-gray-400">
                Ctrl + Enter para continuar
              </p>
            </div>
          )}

          
          {etapa === 4 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-xl font-bold">
                Tente simplificar o assunto
              </h2>

              <textarea
                onKeyDown={atalhoAvancar}
                className="h-40 sm:h-44 w-full rounded-lg border border-gray-300 p-4 text-sm resize-none overflow-y-auto shadow-sm placeholder-green-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="Simplifique com suas próprias palavras..."
                value={simplificar}
                onChange={(e) => setSimplificar(e.target.value)}
              />

              <p className="text-xs text-gray-400">
                Ctrl + Enter para continuar
              </p>
            </div>
          )}

          
          {etapa === 5 && (
            <div className="flex flex-1 min-h-0 flex-col gap-3 overflow-y-auto">
              <div className="shrink-0">
                <h2 className="text-sm text-gray-500">
                  Tema
                </h2>
                <p className="text-xl font-bold text-[#363853] break-words">
                  {tema}
                </p>
              </div>

              <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-2 gap-3">

                <div className="min-w-0 rounded-md border border-gray-300 bg-gray-100 p-3">
                  <h3 className="mb-1 font-bold text-gray-700">
                    Sua primeira explicação
                  </h3>
                  <p className="whitespace-pre-wrap break-words text-sm">
                    {explicar}
                  </p>
                </div>

                <div className="min-w-0 rounded-md border border-green-300 bg-green-100 p-3">
                  <h3 className="mb-1 font-bold text-green-700">
                    Versão simplificada
                  </h3>
                  <p className="whitespace-pre-wrap break-words text-sm">
                    {simplificar}
                  </p>
                </div>

                <div className="min-w-0 rounded-md border border-amber-300 bg-amber-100 p-3 md:col-span-2">
                  <h3 className="mb-1 font-bold text-amber-700">
                    Onde travei
                  </h3>
                  <p className="whitespace-pre-wrap break-words text-sm">
                    {lacunas}
                  </p>
                </div>

              </div>
            </div>
          )}


          {etapa === 6 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-xl font-bold">
                Seu resumo foi salvo com sucesso!
              </h2>

              <div className="flex size-14 items-center justify-center rounded-full bg-[#059669]">
                <img
                  src="/check_icon_white.svg"
                  className="h-8"
                  alt="Sucesso"
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <button
                  className="flex h-9 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-[#059669] px-4 text-sm font-semibold text-white shadow-sm cursor-pointer"
                  onClick={() => navigate("/dashboard/atividades")}
                >
                  Ir para Atividades
                  <img src="/arrow_icon_white.svg" className="h-4" />
                </button>

                <button
                  className="flex h-9 items-center justify-center gap-2 rounded-lg border border-[#059669] px-4 text-sm font-semibold text-[#059669] shadow-sm cursor-pointer"
                  onClick={novaSessao}
                >
                  <img src="/plus_icon.svg" className="h-4" />
                  Nova sessão
                </button>
              </div>
            </div>
          )}

          
          {etapa < 6 && (
            <div className="mt-auto flex shrink-0 justify-between pt-2">
              {etapa > 1 ? (
                <button
                  className="flex h-9 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-semibold text-gray-500 shadow-sm cursor-pointer"
                  onClick={voltar}
                >
                  <img
                    src="/arrow_icon 1.svg"
                    className="h-4 rotate-180"
                  />
                  Voltar
                </button>
              ) : (
                <div />
              )}

              <button
                className="flex h-9 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-[#059669] px-4 text-sm font-semibold text-white shadow-sm cursor-pointer"
                onClick={avancar}
              >
                Próximo passo
                <img src="/arrow_icon_white.svg" className="h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Feynman;
