import { useNavigate } from "react-router-dom";
import "../../src/App.css";
import "../../src/index.css";

function Header({ children }) {
    const navigate = useNavigate();
    return (
        <>
        <header>
        <div className="flex items-center px-6 py-3 justify-between">
          <div
            id="bloco-esquerda"
            className="flex gap-6 justify-center items-center"
          >
            <img src="/logo.svg" className="h-7 justify-items-start cursor-pointer" onClick={() => navigate("/")} />
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl bg-linear-to-r from-[#7AFFC3] to-[#20B981] bg-clip-text text-transparent font-bold tracking-tighter">
                Foco Já
              </h1>
              <p className="text-gray-500 text-sm">
                “Pequenos passos, grandes conquistas.”
              </p>
            </div>
          </div>
          <div id="bloco-direita" className="flex flex-row">
              {children}
          </div>
        </div>
      </header>
    </>
    )
}

export default Header;