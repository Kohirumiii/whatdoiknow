/* Telefon düzeni ayrı çizilir (kaydırmadan sığan ekranlar), o yüzden genişliği bileşenler de bilir. */
import { useSyncExternalStore } from "react";
const mq = matchMedia("(max-width:760px)");
const sub = f => { mq.addEventListener("change", f); return () => mq.removeEventListener("change", f); };
export const usePhone = () => useSyncExternalStore(sub, () => mq.matches);
