/* İki dil için çeviriler, ders ders ayrı dosyalarda. Anahtar: "testId:soruSırası".
   { w: açıklamanın öbür dildeki hâli, wl: "tr" | "en" (w'nin dili), o: { şık: çevirisi } } */
import MU from "./MU.js"; import EN from "./EN.js"; import TA from "./TA.js"; import MA from "./MA.js";
import JE from "./JE.js"; import FI from "./FI.js"; import BIO from "./BI_.js"; import IN from "./IN.js";
import IK from "./IK.js"; import LA from "./LA.js"; import TR from "./TR.js"; import OS from "./OS.js";
import JA from "./JA.js"; import FZ from "./FZ.js"; import IF from "./IF.js"; import ZH from "./ZH.js";
export const BI = Object.assign({}, MU, EN, TA, MA, JE, FI, BIO, IN, IK, LA, TR, OS, JA, FZ, IF, ZH);
