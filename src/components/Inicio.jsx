import { Fragment, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { calcularSemana, comparar } from "../pages/Atividades";

const dadosSemanais = [
  { dia: "Seg", minutos: 60, sessoes: 1 },
  { dia: "Ter", minutos: 20, sessoes: 2 },
  { dia: "Qua", minutos: 30, sessoes: 0 },
  { dia: "Qui", minutos: 10, sessoes: 3 },
  { dia: "Sex", minutos: 27, sessoes: 2 },
  { dia: "Sab", minutos: 90, sessoes: 2 },
  { dia: "Dom", minutos: 40, sessoes: 1 },
];

const Duracoes = {
  foco: 25 * 60,
  pausa: 5 * 60,
};

function calcularMetodoMaisUsado(atividades) {
  if (atividades.length === 0) {
    return { metodo: "-", percentual: 0 };
  }

  const contagem = {};
  let metodo = "-";
  let maiorQtd = 0;

  for (const item of atividades) {
    const nome = item.metodo || "Outro";

    if (contagem[nome]) {
      contagem[nome] = contagem[nome] + 1;
    } else {
      contagem[nome] = 1;
    }

    if (contagem[nome] > maiorQtd) {
      maiorQtd = contagem[nome];
      metodo = nome;
    }
  }
  const percentual = Math.round((maiorQtd / atividades.length) * 100);

  return { metodo: metodo, percentual: percentual };
}

function calcularTempoFocado(sessoes, metaMinutos = 240) {
  let totalSegundos = 0;
  for (const item of sessoes) {
    totalSegundos += Number(item.duracaoSegundos) || 0;
  }
  const totalMinutos = Math.floor(totalSegundos / 60);
  const horas = Math.floor(totalMinutos / 60);
  const restoMinutos = totalMinutos % 60;
  const porcentagem = Math.round((totalMinutos / metaMinutos) * 100);
  const progresso = Math.min(100, porcentagem);
  let texto = `${totalMinutos}min`;
  if (horas > 0) {
    texto = `${horas}h${String(restoMinutos).padStart(2, "0")}min`;
  }

  return { texto, progresso };
}

function converterParaData(valor) {
  if (!valor) return null;
  const data = valor.toDate ? valor.toDate() : new Date(valor);
  return Number.isNaN(data.getTime()) ? null : data;
}

function gerarChaveDia(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function calcularSequencia(atividades = [], sessoesPomodoro = []) {
  const diasUnicos = new Set();

  for (const item of atividades) {
    const data = converterParaData(item.criadoEm);
    if (data) diasUnicos.add(gerarChaveDia(data));
  }

  for (const sessao of sessoesPomodoro) {
    const data = converterParaData(sessao.concluidoEm);
    if (data) diasUnicos.add(gerarChaveDia(data));
  }

  if (diasUnicos.size === 0) {
    return { atual: 0, recorde: 0 };
  }

  let atual = 0;
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  if (!diasUnicos.has(gerarChaveDia(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (diasUnicos.has(gerarChaveDia(cursor))) {
    atual += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const diasOrdenados = Array.from(diasUnicos).sort();
  let recorde = 1;
  let sequencia = 1;

  for (let i = 1; i < diasOrdenados.length; i++) {
    const [ano, mes, dia] = diasOrdenados[i - 1].split("-").map(Number);
    const proximoDia = new Date(ano, mes - 1, dia, 12);
    proximoDia.setDate(proximoDia.getDate() + 1);

    if (gerarChaveDia(proximoDia) === diasOrdenados[i]) {
      sequencia += 1;
    } else {
      sequencia = 1;
    }

    if (sequencia > recorde) {
      recorde = sequencia;
    }
  }

  return { atual, recorde };
}

function Inicio() {
  const navigate = useNavigate();
  const [modo, setModo] = useState("minutos");
  const [modoTimer, setModoTimer] = useState("foco");
  const [ativo, setAtivo] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(Duracoes.foco);
  const [atividades, setAtividades] = useState([]);
  const [carregandoAtividades, setCarregandoAtividades] = useState(true);
  const [buscaTema, setBuscaTema] = useState("");
  const minutos = Math.floor(segundosRestantes / 60);
  const segundos = segundosRestantes % 60;
  const tempoFormatado = `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
  const sessoesHoje = comparar(atividades);
  const sessoesSemana = calcularSemana(atividades);
  const metodoTop = calcularMetodoMaisUsado(atividades);
  const [sessoesPomodoro, setSessoesPomodoro] = useState([]);
  const tempoFocado = calcularTempoFocado(sessoesPomodoro);
  const sequencia = calcularSequencia(atividades, sessoesPomodoro);

  function trocarModoTimer(novoModo) {
    setModoTimer(novoModo);
    setAtivo(false);
    setSegundosRestantes(Duracoes[novoModo]);
  }

  function reiniciarTimer() {
    setAtivo(false);
    setSegundosRestantes(Duracoes[modoTimer]);
  }

  const getValor = (item) => (modo === "minutos" ? item.minutos : item.sessoes);
  const maxValor = Math.max(...dadosSemanais.map(getValor), 1);

  useEffect(() => {
    if (!ativo) return;

    const id = setInterval(() => {
      setSegundosRestantes((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(id);
  }, [ativo]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAtividades([]);
        setSessoesPomodoro([]);
        setCarregandoAtividades(false);
        return;
      }

      setCarregandoAtividades(true);
      try {
        const q = query(
          collection(db, "users", user.uid, "feynman"),
          orderBy("criadoEm", "desc"),
        );

        const consulta = await getDocs(q);
        const dados = consulta.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        setAtividades(dados);

        const consultaPomodoro = await getDocs(
          collection(db, "users", user.uid, "pomodoroSessions"),
        );
        const dadosPomodoro = consultaPomodoro.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));
        setSessoesPomodoro(dadosPomodoro);
      } catch (erro) {
        console.error("Erro ao buscar atividades:", erro);
      } finally {
        setCarregandoAtividades(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const atividadesFiltradas = atividades.filter((item) =>
    item.tema?.toLowerCase().includes(buscaTema.trim().toLowerCase()),
  );

  const statusTimer = ativo
    ? modoTimer === "foco"
      ? "Em foco..."
      : "Em pausa..."
    : "Pronto para começar";

  useEffect(() => {
    if (!ativo || segundosRestantes > 0) return;

    setAtivo(false);
    setSegundosRestantes(Duracoes[modoTimer]);
    if (modoTimer !== "foco") return;

    async function salvarSessao() {
      const uid = auth.currentUser?.uid;

      if (!uid) return;

      try {
        const docRef = await addDoc(
          collection(db, "users", uid, "pomodoroSessions"),
          {
            duracaoSegundos: Duracoes.foco,
            concluidoEm: serverTimestamp(),
          },
        );

        setSessoesPomodoro((prev) => [
          ...prev,
          {
            id: docRef.id,
            duracaoSegundos: Duracoes.foco,
            concluidoEm: new Date(),
          },
        ]);
      } catch (error) {
        console.error("Erro ao salvar Pomodoro:", error);
      }
    }

    salvarSessao();
  }, [ativo, segundosRestantes, modoTimer]);

  return (
    <div className="flex flex-col gap-6 px-6 pb-8">
      <h1 className="font-bold text-2xl">Dashboard</h1>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 border border-gray-200 px-6 py-5 rounded-2xl">
        <div>
          <h2 className="font-extrabold text-lg">Olá, Usuário! 👋</h2>
          <p className="text-gray-500 text-sm font-medium">
            Você já completou{" "}
            <span className="font-bold text-emerald-600">
              {sessoesHoje} {sessoesHoje === 1 ? "sessão hoje" : "sessões hoje"}
            </span>
            . Continue nesse ritmo para manter sua sequência ativa.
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
              +{sessoesHoje} hoje
            </span>
          </div>
          <p className="font-bold text-2xl">
            {sessoesSemana} {sessoesSemana === 1 ? "sessão" : "sessões"}
          </p>
          <p className="text-xs text-gray-400">Acumuladas esta semana</p>
        </div>

        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <h2 className="text-xs text-gray-500 font-bold">MÉTODO MAIS USADO</h2>
          <p className="font-bold text-2xl">{metodoTop.metodo}</p>
          <p className="text-xs text-gray-400">
            {metodoTop.percentual}% das atividades
          </p>
        </div>

        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <h2 className="text-xs text-gray-500 font-bold">TEMPO EM FOCO</h2>
          <p className="font-bold text-2xl">{tempoFocado.texto}</p>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${tempoFocado.progresso}%` }}
            />
          </div>
        </div>

        <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs text-gray-500 font-bold">
              SEQUÊNCIA DE ESTUDOS
            </h2>
            <span className="text-xs">🔥</span>
          </div>
          <p className="font-bold text-2xl">
            {sequencia.atual}{" "}
            {sequencia.atual === 1 ? "dia seguido" : "dias seguidos"}
          </p>
          <p className="text-xs text-gray-400">
            Recorde pessoal: {sequencia.recorde}{" "}
            {sequencia.recorde === 1 ? "dia" : "dias"} dias
          </p>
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
          <div className="border rounded-2xl border-gray-200 bg-white p-5 flex flex-col gap-2">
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
                  aria-pressed={modoTimer === "foco"}
                  onClick={() => trocarModoTimer("foco")}
                  className={`py-2.5 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    modoTimer === "foco"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Foco (25min)
                </button>

                <button
                  type="button"
                  aria-pressed={modoTimer === "pausa"}
                  onClick={() => trocarModoTimer("pausa")}
                  className={`py-2.5 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    modoTimer === "pausa"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Pausa Curta (5min)
                </button>
              </div>

              <div className="flex flex-col bg-gray-50 justify-center text-center h-40 mt-5 rounded-lg">
                <h1 className="font-extrabold text-[50px] tracking-tighter tabular-nums">
                  {tempoFormatado}
                </h1>
                <p className="font-semibold text-sm text-gray-500">
                  {statusTimer}
                </p>
              </div>

              <div className="flex flex-row gap-4 mt-5">
                <button
                  type="button"
                  className="bg-[#4cb678] w-9/12 h-10 rounded-lg font-bold text-white text-sm cursor-pointer"
                  onClick={() => setAtivo((prev) => !prev)}
                >
                  {ativo
                    ? "Pausar"
                    : modoTimer === "foco"
                      ? "Iniciar Foco"
                      : "Iniciar Pausa"}
                </button>
                <button
                  type="button"
                  className="bg-green-200 w-3/12 h-10 rounded-lg font-bold text-green-800 text-sm cursor-pointer"
                  onClick={reiniciarTimer}
                >
                  Reiniciar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Atividades Recentes
              </h3>
            </div>

            <div className="flex flex-row gap-3">
              <div className="inline-flex border border-gray-300 p-1 rounded-lg self-start sm:self-auto">
                <input
                  type="search"
                  value={buscaTema}
                  onChange={(e) => setBuscaTema(e.target.value)}
                  placeholder="Buscar Tema..."
                  className="px-2 text-sm outline-none placeholder:text-sm"
                />
              </div>

              <button
                type="button"
                className="flex flex-row text-[#05a35f] items-center justify-center gap-1 text-center cursor-pointer"
                onClick={() => navigate("atividades")}
              >
                <span className="font-bold text-sm">Ver todos</span>
                <img src="/arrow_icon_green.svg" alt="" className="h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-3 rounded-sm shadow-sm">
              <div className="col-span-3 grid grid-cols-3 bg-gray-50 border-b border-gray-200">
                <div className="flex flex-row gap-1.5 items-center px-5 py-4">
                  <img src="/theme_icon.svg" alt="" className="h-5" />
                  <p className="font-bold text-sm">Tema</p>
                </div>
                <div className="flex flex-row gap-1.5 items-center px-5 py-4">
                  <img src="/method_icon.svg" alt="" className="h-5" />
                  <p className="font-bold text-sm">Método</p>
                </div>
                <div className="flex flex-row gap-1.5 items-center px-5 py-4">
                  <img src="/time_icon.svg" alt="" className="h-5" />
                  <p className="font-bold text-sm">Criado em</p>
                </div>
              </div>

              {carregandoAtividades ? (
                <p className="col-span-3 px-5 py-4 text-sm text-gray-400">
                  Carregando atividades...
                </p>
              ) : atividadesFiltradas.length === 0 ? (
                <p className="col-span-3 px-5 py-4 text-sm text-gray-400">
                  Nenhuma atividade encontrada.
                </p>
              ) : (
                atividadesFiltradas.slice(0, 5).map((atividade) => (
                  <Fragment key={atividade.id}>
                    <p className="font-semibold px-5 py-4 text-sm">
                      {atividade.tema}
                    </p>
                    <p className="font-semibold px-5 py-4 text-sm">
                      {atividade.metodo}
                    </p>
                    <p className="font-semibold px-5 py-4 text-sm">
                      {atividade.criadoEm?.toDate
                        ? atividade.criadoEm
                            .toDate()
                            .toLocaleDateString("pt-BR")
                        : "-"}
                    </p>
                    <div className="col-span-3 border-b border-gray-200" />
                  </Fragment>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;
