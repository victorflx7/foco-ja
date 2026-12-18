import { useLocation } from "react-router-dom";
import { itens } from "./SideMenu";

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