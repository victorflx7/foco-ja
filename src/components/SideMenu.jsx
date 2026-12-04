import { useState } from "react";

const itens = [
  { nome: "Método Feymann", icone: "/learning2.svg" },
  { nome: "Spaced Repetition", icone: "/spaced_repetition_icon.svg" },
  { nome: "Active Recall", icone: "/active_recall_icon.svg", tamanho:"h-9"  },
  { nome: "Mapa Mental", icone: "/learning.svg" , tamanho: "h-8"},
];

function SideMenu() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <aside
      className={`bg-[#F8FAF9] min-h-screen overflow-hidden border-r-2 border-[#b7ffd4] transition-all duration-300 ${
        menuAberto ? "w-64" : "w-21"
      }`}
    >
      <div className="flex items-center h-24 px-5 border-b border-[#b7ffd4]">
        <button
          type="button"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#7AFFC3] hover:bg-[#55EBA5] hover:shadow-md transition-all duration-300 cursor-pointer"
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
                className="flex w-full items-center gap-4 px-5 py-4 text-left font-medium text-[#202923] hover:bg-[#7AFFC3]/30 transition-colors duration-300 cursor-pointer"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#7AFFC3]">
                  <img src={item.icone} className={item.tamanho ?? "h-7"} />
                </span>
                <span className="whitespace-nowrap">{item.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default SideMenu;