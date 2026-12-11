/* Yazı editörü: kalın, italik, altı çizili, başlık, liste, renkli vurgulama, yazı rengi. */
import { useEditor, EditorContent, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Highlight from "@tiptap/extension-highlight";
import { TextStyle, Color } from "@tiptap/extension-text-style";

const MARKS = [["#fde68a", "Sarı"], ["#bbf7d0", "Yeşil"], ["#fbcfe8", "Pembe"], ["#bfdbfe", "Mavi"]];
const INKS = [["#b0432a", "Kırmızı"], ["#2e6b8a", "Mavi"], ["#2f7558", "Yeşil"]];

export default function TextEditor({ initial, onChange, editable = true }) {
  const editor = useEditor({
    extensions: [StarterKit, Highlight.configure({ multicolor: true }), TextStyle, Color],
    content: initial && initial.type ? initial : "",
    editable,
    onUpdate: ({ editor }) => onChange?.(editor.getJSON()),
    editorProps: { attributes: { class: "prose", "aria-label": "Not metni" } },
  });
  const st = useEditorState({ editor, selector: ({ editor: e }) => e ? {
    b: e.isActive("bold"), i: e.isActive("italic"), u: e.isActive("underline"), s: e.isActive("strike"),
    h1: e.isActive("heading", { level: 1 }), h2: e.isActive("heading", { level: 2 }), ul: e.isActive("bulletList"), ol: e.isActive("orderedList"), q: e.isActive("blockquote"),
    undo: e.can().undo(), redo: e.can().redo() } : {} });
  if (!editor) return null;
  const c = () => editor.chain().focus();
  const B = ({ on, label, title, run, disabled }) => <button type="button" className={"tb" + (on ? " on" : "")} title={title} aria-label={title} aria-pressed={!!on} disabled={disabled} onMouseDown={e => e.preventDefault()} onClick={run}>{label}</button>;
  return (
    <div className="editor">
      {editable && <div className="toolbar" role="toolbar" aria-label="Biçim">
        <B on={st.b} label={<b>B</b>} title="Kalın (Ctrl+B)" run={() => c().toggleBold().run()} />
        <B on={st.i} label={<i>İ</i>} title="İtalik (Ctrl+I)" run={() => c().toggleItalic().run()} />
        <B on={st.u} label={<u>A</u>} title="Altı çizili (Ctrl+U)" run={() => c().toggleUnderline().run()} />
        <B on={st.s} label={<s>Ü</s>} title="Üstü çizili" run={() => c().toggleStrike().run()} />
        <span className="sep" />
        <B on={st.h1} label="B1" title="Büyük başlık" run={() => c().toggleHeading({ level: 1 }).run()} />
        <B on={st.h2} label="B2" title="Küçük başlık" run={() => c().toggleHeading({ level: 2 }).run()} />
        <B on={st.ul} label="•" title="Madde listesi" run={() => c().toggleBulletList().run()} />
        <B on={st.ol} label="1." title="Numaralı liste" run={() => c().toggleOrderedList().run()} />
        <B on={st.q} label="❝" title="Alıntı" run={() => c().toggleBlockquote().run()} />
        <span className="sep" />
        {MARKS.map(([col, n]) => <button key={col} type="button" className="tb sw2" style={{ background: col }} title={n + " vurgula"} aria-label={n + " vurgula"} onMouseDown={e => e.preventDefault()} onClick={() => c().toggleHighlight({ color: col }).run()} />)}
        <B label="⌫" title="Vurguyu kaldır" run={() => c().unsetHighlight().run()} />
        <span className="sep" />
        {INKS.map(([col, n]) => <button key={col} type="button" className="tb ink" style={{ color: col }} title={n + " yazı"} aria-label={n + " yazı"} onMouseDown={e => e.preventDefault()} onClick={() => c().setColor(col).run()}>A</button>)}
        <B label="A" title="Normal renk" run={() => c().unsetColor().run()} />
        <span className="sep" />
        <B label="↶" title="Geri al (Ctrl+Z)" disabled={!st.undo} run={() => c().undo().run()} />
        <B label="↷" title="Yinele (Ctrl+Y)" disabled={!st.redo} run={() => c().redo().run()} />
      </div>}
      <EditorContent editor={editor} className="page" />
    </div>
  );
}
