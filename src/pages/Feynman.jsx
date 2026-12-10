import Inicio from "../components/Inicio";

function Feynman() {
    return (
    <>
    <div className="flex flex-col">
        <div className="flex flex-col gap-3 px-6">
        <h1 className="font-bold text-2xl">Técnica Feynman</h1>
        <div className="flex flex-row gap-6 text-center justify-center">
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300"
        >
            
          <img src="/check_icon_white.svg" className="h-5" />
          </div>
          <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669]">Tema</h1>
          <div className="h-15 border-2 rotate-90 border-green-400 -translate-y-2"/>
          <br />
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300"
        >
            
          <img src="/check_icon_white.svg" className="h-5" />
          </div>
          <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#059669]">Explicar</h1>
          <div className="h-15 border-2 rotate-90 border-green-400 -translate-y-2"/>
          <br />
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#059669] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300"
        >
            
          <h1 className="text-white font-bold">3</h1>
          </div>
          <h1 className="-translate-x-4 translate-y-2 font-semibold text-[#000000]">Lacunas</h1>
          <div className="h-15 border-2 rotate-90 border-[#dae1e9] -translate-y-2"/>
          <br />
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300"
        >
            
          <h1 className="text-gray-600 font-bold">4</h1>
          </div>
          <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600">Simplificar</h1>
          <div className="h-15 border-2 rotate-90 border-[#dae1e9] -translate-y-2"/>
          <br />
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#dae1e9] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300"
        >
            
          <h1 className="text-gray-600 font-bold">5</h1>
          </div>
          <h1 className="-translate-x-4 translate-y-2 font-semibold text-gray-600">Resumo</h1>
        </div>
        </div>
    </div>
    </>
    )
}


export default Feynman;