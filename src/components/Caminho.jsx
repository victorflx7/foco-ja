import { useLocation } from "react-router-dom";

const itens = [
  {nome: "Dashboard", icone: "/dashboard_icon.svg", caminho: "/dashboard"},
  { nome: "Método Feynman", icone: "/learning2.svg", caminho: "/dashboard/feynman"},
  { nome: "Spaced Repetition", icone: "/spaced_repetition_icon.svg" },
  { nome: "Active Recall", icone: "/active_recall.svg",},
  { nome: "Mapa Mental", icone: "/learning.svg" , tamanho: "h-8"},
];

function Caminho() {
    const location = useLocation();
    const achar = itens.find((achado) => achado.caminho === location.pathname);
    return(
        <>
        <div className="flex flex-row gap-2 text-[#363853] text-sm px-6 py-4">
        <h1>Técnicas de Estudo</h1>
        <img src="/arrow_left.svg" className="h-5 rotate-180"/>
        <h1>{achar?.nome}</h1>
        </div>
        </>
    )
}

export default Caminho;