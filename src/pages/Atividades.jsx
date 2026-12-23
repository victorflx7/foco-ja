import { auth, db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";
import { useState, useEffect } from "react";

export function comparar(atividades) {
  const hoje = new Date();

  return atividades.filter((atividade) => {
    const data = atividade.criadoEm?.toDate?.();
    if (!data) return false;

    return (
      data.getFullYear() === hoje.getFullYear() &&
      data.getMonth() === hoje.getMonth() &&
      data.getDate() === hoje.getDate()
    );
  }).length;
}

export function calcularSemana(atividades) {
  const agora = new Date();
  const dia = agora.getDay();
  const diff = dia === 0 ? 6 : dia - 1;
  const inicioSemana = new Date(agora);
  inicioSemana.setDate(agora.getDate() - diff);
  inicioSemana.setHours(0, 0, 0, 0);

  const fimSemana = new Date(inicioSemana);
  fimSemana.setDate(inicioSemana.getDate() + 7);

  return atividades.filter((atividade) => {
    const data = atividade.criadoEm?.toDate?.();
    if (!data) return false;

    return data >= inicioSemana && data < fimSemana;

  }).length;
}

export function Atividades() {
  const [atividades, setAtividades] = useState([]);
  
  useEffect(() => {
    async function buscarAtividades() {
      const uid = auth.currentUser?.uid;

      if (!uid) return;

      const consulta = await getDocs(collection(db, "users", uid, "feynman"));

      const dados = consulta.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));

      setAtividades(dados);
    }

    buscarAtividades();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-5">
        <h1 className="font-bold text-2xl px-6">Atividades</h1>
        <div className="grid grid-cols-3 gap-x-5 gap-y-0 mx-6 rounded-sm shadow-sm">

          <div className="col-span-3 grid grid-cols-3 bg-gray-50 border-b border-gray-200">
            <div className="flex flex-row gap-1.5 items-center px-5 py-4">
              <img src="/theme_icon.svg" className="h-5" />
              <p className="font-bold text-sm">Tema</p>
            </div>
            <div className="flex flex-row gap-1.5 items-center px-5 py-4">
              <img src="/method_icon.svg" className="h-5" />
              <p className="font-bold text-sm">Método</p>
            </div>
            <div className="flex flex-row gap-1.5 items-center px-5 py-4">
              <img src="/time_icon.svg" className="h-5" />
              <p className="font-bold text-sm">Criado em</p>
            </div>
          </div>
          {atividades.map((atividade) => (
            <>
              <p className="font-semibold px-5 py-4 text-sm">{atividade.tema}</p>
              <p className="font-semibold px-5 py-4 text-sm">{atividade.metodo}</p>
              <p className="font-semibold px-5 py-4 text-sm">
                {atividade.criadoEm?.toDate ?
                atividade.criadoEm.toDate().toLocaleDateString("pt-BR")
              : "-"}
              </p>
              <div className="col-span-3 border-b border-gray-200"></div>
            </>
          ))}
        </div>
      </div>
    </>
  );
}
export default Atividades;



  

  
