import { useState } from "react";
import { salvarNota } from "../services/functionSave";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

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

  return (
    <>
      <div className="flex flex-col">
        <div className="flex flex-col gap-3 px-6">
          <h1 className="font-bold text-2xl">Técnica Feynman</h1>
          {etapa == 1 && (
            <div className="flex flex-row lg:gap-6 text-center justify-center sm:gap-0.5 lg:translate-x-0 sm:translate-x-5 ">
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-white font-bold">1</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#000000] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Tema
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">2</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Explicar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">3</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Lacunas
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">4</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Simplificar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">5</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Resumo
              </h1>
            </div>
          )}
          {etapa == 2 && (
            <div className="flex flex-row lg:gap-6 text-center justify-center sm:gap-0.5 lg:translate-x-0 sm:translate-x-5 ">
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Tema
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-white font-bold">2</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#000000] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Explicar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">3</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Lacunas
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">4</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Simplificar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">5</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Resumo
              </h1>
            </div>
          )}
          {etapa == 3 && (
            <div className="flex flex-row lg:gap-6 text-center justify-center sm:gap-0.5 lg:translate-x-0 sm:translate-x-5 ">
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Tema
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Explicar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-white font-bold">3</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#000000] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Lacunas
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">4</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Simplificar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">5</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Resumo
              </h1>
            </div>
          )}
          {etapa == 4 && (
            <div className="flex flex-row lg:gap-6 text-center justify-center sm:gap-0.5 lg:translate-x-0 sm:translate-x-5 ">
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Tema
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Explicar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Lacunas
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-white font-bold">4</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#000000] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Simplificar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-[#dae1e9] lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-gray-600 font-bold">5</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600 lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Resumo
              </h1>
            </div>
          )}
          {etapa == 5 && (
            <div className="flex flex-row lg:gap-6 text-center justify-center sm:gap-0.5 lg:translate-x-0 sm:translate-x-5 ">
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Tema
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Explicar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Lacunas
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Simplificar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                <h1 className="text-white font-bold">5</h1>
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#000000] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Resumo
              </h1>
            </div>
          )}
          {etapa == 6 && (
            <div className="flex flex-row lg:gap-6 text-center justify-center sm:gap-0.5 lg:translate-x-0 sm:translate-x-5 ">
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Tema
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Explicar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Lacunas
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Simplificar
              </h1>
              <div className="lg:h-15 sm:h-7 border-2 rotate-90 border-green-400 lg:-translate-y-2 lg:translate-x-0 sm:translate-y-1.5 sm:-translate-x-4.5" />
              <br />
              <div className="flex lg:size-11 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 ">
                <img src="/check_icon_white.svg" className="h-5" />
              </div>
              <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669] lg:text-base lg:px-0 sm:text-sm sm:px-5">
                Resumo
              </h1>
            </div>
          )}
          <div className="flex flex-col border border-gray-200 shadow-sm py-6 rounded-sm min-h-125 gap-4">
            {etapa === 1 && (
              <div className="flex flex-col flex-1 justify-center text-center">
                <div className="flex flex-col items-center justify-center gap-3">
                  <h1 className="text-2xl font-bold">Tema:</h1>
                  <input
                    onKeyDown={(e) => {
                      if (e.key == "Enter") {
                        e.preventDefault();
                        avancar();
                      }
                    }}
                    type="text"
                    className="w-80 rounded-xl border border-gray-300 py-4 px-4 text-center shadow-sm placeholder-green-300 placeholder:text-center focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    placeholder="Digite o tema desejado"
                    value={tema}
                    onChange={(e) => setTema(e.target.value)}
                  />
                  <p className="text-sm text-gray-300">Enter para continuar</p>
                </div>
              </div>
            )}
            {etapa === 2 && (
              <div className="flex flex-col flex-1 justify-center text-center">
                <div className="flex flex-col items-center text-center gap-3">
                  <h1 className="text-2xl font-bold">Agora explique-o</h1>
                  <textarea
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.ctrlKey) {
                        e.preventDefault();
                        avancar();
                      }
                    }}
                    type="text"
                    className="w-11/12 rounded-xl border border-gray-300 py-6 px-4 text-center shadow-sm placeholder-green-300 placeholder:text-center focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    placeholder="Explique o tema"
                    value={explicar}
                    onChange={(e) => setExplicar(e.target.value)}
                  />
                  <p className="text-sm text-gray-300">
                    Ctrl + Enter para continuar
                  </p>
                </div>
              </div>
            )}
            {etapa === 3 && (
              <div className="flex flex-col flex-1 justify-center text-center">
                <div className="flex flex-col items-center text-center gap-3">
                  <h1 className="text-2xl font-bold">
                    Teve partes que não entendeu?
                  </h1>
                  <textarea
                    onKeyDown={(e) => {
                      if (e.key == "Enter" && e.ctrlKey) {
                        e.preventDefault();
                        avancar();
                      }
                    }}
                    type="text"
                    className=" w-11/12 py-6 px-4 rounded-xl border border-gray-300 text-center shadow-sm placeholder-green-300 placeholder:text-center focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    placeholder="Diga o que não entendeu"
                    value={lacunas}
                    onChange={(e) => setLacunas(e.target.value)}
                  />
                  <p className="text-sm text-gray-300">
                    Ctrl + Enter para continuar
                  </p>
                </div>
              </div>
            )}
            {etapa === 4 && (
              <div className="flex flex-col flex-1 justify-center text-center">
                <div className="flex flex-col items-center gap-3">
                  <h1 className="text-2xl font-bold">
                    Tente simplificar o assunto com suas palavras
                  </h1>
                  <textarea
                    onKeyDown={(e) => {
                      if (e.key == "Enter" && e.ctrlKey) {
                        e.preventDefault();
                        avancar();
                      }
                    }}
                    type="text"
                    className="w-11/12 rounded-xl border border-gray-300 py-6 px-4 text-center shadow-sm placeholder-green-300 placeholder:text-center focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    placeholder="Simplifique"
                    value={simplificar}
                    onChange={(e) => setSimplificar(e.target.value)}
                  />
                  <p className="text-sm text-gray-300">
                    Ctrl + Enter para continuar
                  </p>
                </div>
              </div>
            )}
            {etapa === 5 && (
              <div className="flex flex-col items-center gap-4 flex-1">
                <div className="flex flex-col px-7 mr-auto">
                  <h1 className="text-lg text-[#363853]">Tema</h1>
                  <p className="text-2xl font-bold">{tema}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full px-7 ">
                  <div className="border border-gray-300 bg-gray-100 min-h-40 rounded-sm min-w-0">
                    <div className="px-4 py-2">
                      <h1 className="text-gray-700 font-bold">
                        Sua primeira explicação
                      </h1>
                      <p className="wrap-break-words whitespace-pre-wrap">
                        {lacunas}
                      </p>
                    </div>
                  </div>
                  <div className="border border-green-300 bg-green-100 rounded-sm min-h-40 min-w-0">
                    <div className="px-4 py-2">
                      <h1 className="text-green-700 font-bold">
                        Versão simplificada
                      </h1>
                      <p>{simplificar}</p>
                    </div>
                  </div>
                  <div className="border border-amber-300 bg-amber-200 min-h-40 rounded-sm min-w-0  md:col-span-2 ">
                    <div className="px-4 py-2">
                      <h1 className="text-amber-700 font-bold">Onde travei</h1>
                      <p className="wrap-break-words whitespace-pre-wrap">
                        {lacunas}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {etapa === 6 && (
              <div className="flex flex-1 flex-col items-center justify-center gap-3">
                <h1 className="text-2xl font-bold">
                  Seu resumo foi salvo com sucesso
                </h1>
                <div className="flex size-15 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300">
                  <img src="/check_icon_white.svg" className="h-10" />
                </div>
                <div className="flex gap-3">
                  <button
                    className="flex flex-row justify-center items-center gap-2 w-42 h-10 border rounded-lg shadow-sm border-gray-300 cursor-pointer text-sm text-white bg-[#059669] font-semibold"
                    onClick={() => navigate("/dashboard/atividades")}
                  >
                    Ir para Atividades
                    <img src="/arrow_icon_white.svg" className="h-4" />
                  </button>
                  <button
                    className="flex flex-row justify-center items-center gap-2 w-42 h-10 border rounded-lg shadow-sm cursor-pointer text-sm text-[#059669] border-[#059669] font-semibold"
                    onClick={() => {
                      setEtapa(1);
                      setTema("");
                      setExplicar("");
                      setLacunas("");
                      setSimplificar("");
                      setResumo("");
                    }}
                  >
                    <img src="/plus_icon.svg" className="h-4" />
                    Nova sessão
                  </button>
                </div>
              </div>
            )}
            <div className="flex mt-auto justify-between">
              {etapa > 1 && etapa < 6 && (
                <div className="flex px-7">
                  <button
                    className="flex flex-row justify-center items-center gap-2 w-40 h-10 border rounded-lg shadow-sm border-gray-300 cursor-pointer text-sm text-gray-500 bg-white"
                    onClick={() => setEtapa(etapa - 1)}
                  >
                    <img src="/arrow_icon 1.svg" className="h-4 rotate-180" />
                    <p className="font-semibold">Voltar</p>
                  </button>
                </div>
              )}
              {etapa >= 1 && etapa < 6 && (
                <div className="flex ml-auto px-7">
                  <button
                    className="flex flex-row justify-center items-center gap-2 w-40 h-10 border rounded-lg shadow-sm border-gray-300 cursor-pointer text-sm text-white bg-[#059669]"
                    onClick={avancar}
                  >
                    <p className="font-semibold">Próximo Passo</p>
                    <img src="/arrow_icon_white.svg" className="h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Feynman;
