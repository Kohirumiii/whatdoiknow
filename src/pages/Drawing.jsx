/* Çizim: Excalidraw. Sadece silinmemiş şekilleri ve kullanılan resimleri kaydeder. */
import { useRef } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

const keyOf = (els, fs) => els.map(e => e.id + ":" + e.version).join(",") + "|" + Object.keys(fs || {}).join(",");

export default function Drawing({ initial, onChange }) {
  const last = useRef(keyOf(initial?.elements || [], initial?.files));
  const dark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  return (
    <div className="drawwrap">
      <Excalidraw
        langCode="tr-TR"
        theme={dark ? "dark" : "light"}
        initialData={{ elements: initial?.elements || [], files: initial?.files || {}, appState: { viewBackgroundColor: dark ? "#17100b" : "#fbf6ef", currentItemStrokeColor: dark ? "#f3e7d8" : "#2b1d14" }, scrollToContent: true }}
        onChange={(elements, _app, files) => {
          const els = elements.filter(e => !e.isDeleted);
          const used = new Set(els.filter(e => e.fileId).map(e => e.fileId));
          const fs = Object.fromEntries(Object.entries(files || {}).filter(([k]) => used.has(k)));
          const key = keyOf(els, fs);
          if (key === last.current) return;
          last.current = key;
          onChange({ elements: els, files: fs });
        }}
      />
    </div>
  );
}
