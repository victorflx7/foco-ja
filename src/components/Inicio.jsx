import { useNavigate } from "react-router-dom";


function Inicio() {
    const navigate = useNavigate();
    return(
        <>
        <div className="flex flex-col">
        <h1 className="font-bold text-2xl px-6 mb-3">Dashboard</h1>
        <div className="flex justify-center">
        <div className="flex bg-gray-50 border border-gray-300 ml-5 py-6 rounded-2xl w-11/12">
        <div className="flex flex-col px-6">
        <h1 className="font-extrabold text-lg ">Olá, Usuário! 👋</h1>
        <p className="text-gray-500 text-sm font-medium">Você já completou <span className="font-bold text-green-400">3 sessões hoje</span>. Continue nesse ritmo para manter sua sequência ativa.</p>
        </div>
        <div className="flex items-center ml-auto px-5">
        <button className="flex flex-row h-13 px-3 bg-[#0f8d52] rounded-2xl text-center items-center gap-2 cursor-pointer" onClick={() => navigate("feynman")}>
        <img src="/plus_icon_white.svg" className="h-5" />
        <p className="text-sm text-white font-bold">Nova Sessão Feynman</p>
        <img src="/arrow_icon_white.svg" className="h-4"/>
        </button>
        </div>
        </div>
        </div>
        </div>
        </>
    )
}

export default Inicio;