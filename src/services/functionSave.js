import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";

export async function salvarNota(uid, dados) {
  console.log("UID recebido:", uid);
  console.log("Dados recebidos:", dados);
  console.log("DB inicializado:", !!db);

  const colecao = collection(db, "users", uid, "feynman");

  const resultado = await addDoc(colecao, {
    ...dados,
    criadoEm: serverTimestamp()
  });

  console.log("Documento criado:", resultado.id);
}