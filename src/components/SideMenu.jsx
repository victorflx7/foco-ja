import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const itens = [
  {nome: "Dashboard", icone: "/dashboard_icon.svg", caminho: "/dashboard", tamanho: "h-6"},
  { nome: "Atividades", icone: "/task_icon.svg" , tamanho: "h-7", caminho: "/dashboard/atividades"},
  { nome: "Método Feynman", icone: "/learning2.svg", caminho: "/dashboard/feynman", tamanho: "h-6"},
  { nome: "Spaced Repetition", icone: "/spaced_repetition_icon.svg", tamanho: "h-6" },
  { nome: "Active Recall", icone: "/active_recall.svg", tamanho: "h-6"},
  { nome: "Mapa Mental", icone: "/learning.svg" , tamanho: "h-7"},
];

function SideMenu() {
  const navigate = useNavigate()
  const [menuAberto, setMenuAberto] = useState(false);
  const location = useLocation()
  return (
    <aside
      className={`bg-[#F8FAF9] min-h-screen overflow-hidden border-r-2 border-[#b7ffd4] transition-all duration-300 shrink-0 shadow- ${
        menuAberto ? "w-56" : "w-20"
      } font-bold`}
    >
      <div className="flex items-center h-18 px-6 border-b border-[#b7ffd4]">
        <button
          type="button"
          onClick={() => setMenuAberto((menuaberto) => !menuaberto)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#7AFFC3] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          <img src="/menu_icon.svg" className="h-5" />
        </button>
      </div>
      <nav>
        <ul className="divide-y divide-[#b7ffd4]">
          {itens.map((item) => (
            <li key={item.nome}>
              <button
                type="button"
                className={`flex w-full items-center gap-4 px-5 py-3 text-left text-[#202923] hover:bg-[#7AFFC3]/30 transition-colors duration-300 cursor-pointer ${
                  location.pathname == item.caminho ? "bg-[#7AFFC3]/70 border-l-4 shadow-sm border-[#20B981]" : "border-l-4 border-transparent" 
                }`} onClick={() => navigate(item.caminho)}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#7AFFC3] shadow-sm">
                  <img src={item.icone} className={item.tamanho ?? "h-7"} />
                </span>
                <span className="whitespace-nowrap text-sm">{item.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default SideMenu;