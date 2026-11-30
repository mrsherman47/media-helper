import { useState } from "react";
import Shots from "../components/Shots.jsx";

// Разметка в тексте: [текст](https://ссылка) и **жирный**
function Rich({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\((https?:[^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(m[1]
      ? <a key={k++} href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a>
      : <b key={k++}>{m[3]}</b>);
    last = re.lastIndex;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function CopyBox({ title, text, example }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    const full = example ? `${text}\n\nВот для примера:\n${example.text}` : text;
    try { await navigator.clipboard.writeText(full); setOk(true); setTimeout(() => setOk(false), 1800); } catch {}
  };
  return (
    <div className="copybox">
      <div className="copybox-head"><span>{title}</span><button className="hbtn" onClick={copy}>{ok ? "Скопировано ✓" : "Скопировать"}</button></div>
      <p>{text}</p>
      {example && (
        <div className="copybox-example">
          <div className="copybox-label">{example.title}</div>
          <p>{example.text}</p>
        </div>
      )}
    </div>
  );
}

function Block({ b, id, headings }) {
  if (b.h) return <h2 className="doc-h" id={id}>{b.h}</h2>;
  if (b.toc) return (
    <ol className="toc">
      {headings.map(h => (
        <li key={h.id}><button onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })}>{h.text}</button></li>
      ))}
    </ol>
  );
  if (b.p) return <p><Rich text={b.p} /></p>;
  if (b.ul) return <ul>{b.ul.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>;
  if (b.steps) return (
    <ol>{b.steps.map((s, i) => {
      const { text, img } = typeof s === "string" ? { text: s } : s;
      return <li key={i}><Rich text={text} /><Shots list={img} /></li>;
    })}</ol>
  );
  if (b.img) return <Shots list={b.img} />;
  if (b.gallery) return <Shots list={b.gallery} big={false} />;
  if (b.copy) return <CopyBox title={b.copy.title} text={b.copy.text} example={b.copy.example} />;
  if (b.quote) return <blockquote className="quote"><b>{b.quote.title}</b><p>{b.quote.text}</p></blockquote>;
  if (b.note) return <div className="note"><Rich text={b.note} /></div>;
  if (b.warning) return <div className="warning"><Rich text={b.warning} /></div>;
  if (b.link) return <p><a className="linkbtn" href={b.link.href} target="_blank" rel="noreferrer">{b.link.text}</a></p>;
  return null;
}

// Универсальный шаблон документа — один компонент для «Оборудования», «Подключения» и статьи
export default function DocPage({ doc }) {
  const headings = doc.blocks.map((b, i) => b.h && { id: "h" + i, text: b.h }).filter(Boolean);
  return (
    <article className="doc">
      {doc.blocks.map((b, i) => <Block key={i} b={b} id={"h" + i} headings={headings} />)}
    </article>
  );
}
