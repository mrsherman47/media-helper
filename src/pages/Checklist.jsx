import { useState } from "react";
import { DATA, LABELS } from "../data/checklistData.js";
import Shots from "../components/Shots.jsx";

const KEY = "churchChecklist_v2";
const STALE_AFTER = 12 * 60 * 60 * 1000; // через 12 ч предлагаем начать заново
const TASKS = DATA.flatMap(s => s.tasks);

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const persist = s => { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), s })); } catch {} };

function calc(state, types) {
  const list = TASKS.filter(t => types.includes(t.type));
  const done = list.filter(t => state[t.id] === "done").length;
  const skip = list.filter(t => state[t.id] === "skip").length;
  const total = list.length - skip;
  return { done, skip, total, pct: total ? Math.round(done / total * 100) : 100 };
}

function Body({ t }) {
  const empty = !(t.note || t.description || t.images || t.steps?.length || t.warning);
  return (
    <div className="task-body">
      {t.note && <div className="note">💡 {t.note}</div>}
      {t.description && <><div className="label">Описание</div><p>{t.description}</p></>}
      <Shots list={t.images} />
      {t.steps?.length > 0 && <>
        <div className="label">Последовательность действий</div>
        <ol>{t.steps.map((s, i) => {
          const { text, img } = typeof s === "string" ? { text: s } : s;
          return <li key={i}>{text}<Shots list={img} /></li>;
        })}</ol>
      </>}
      {t.warning && <div className="warning">⚠️ {t.warning}</div>}
      {empty && <div className="empty">Подробная инструкция будет добавлена позже.</div>}
    </div>
  );
}

export default function Checklist() {
  const [state, setState] = useState(() => {
    const saved = load();
    const s = saved.s || {};
    const stale = Object.keys(s).length && Date.now() - (saved.t || 0) > STALE_AFTER;
    return stale && confirm("Остались отметки с прошлого служения. Сбросить и начать заново?") ? {} : s;
  });
  const [openId, setOpenId] = useState(null);

  const update = next => { setState(next); persist(next); };
  const mark = (id, action) => {
    const next = { ...state };
    if (next[id] === action) delete next[id]; else next[id] = action;
    update(next);
  };
  const reset = () => { if (confirm("Сбросить все отметки перед новым служением?")) update({}); };

  const req = calc(state, ["required"]);
  const opt = calc(state, ["recommended", "conditional"]);
  const next = TASKS.find(t => !state[t.id]);

  return (
    <>
      <div className="progress-sticky">
        <div className="progress">
          <div className="pbox">
            <div className="plabel">Обязательные</div>
            <div className="pcount">{req.done} / {req.total} ({req.pct}%)</div>
            <div className="bar"><div style={{ width: req.pct + "%", background: "var(--req)" }} /></div>
          </div>
          <div className="pbox">
            <div className="plabel">Дополнительные</div>
            <div className="pcount">{opt.done} / {opt.total}{opt.skip ? ` · ${opt.skip} skip` : ""}</div>
            <div className="bar"><div style={{ width: opt.pct + "%", background: "var(--rec)" }} /></div>
          </div>
        </div>
      </div>

      {DATA.map((stage, i) => (
        <section key={stage.title}>
          <h2 className="stage-title"><span className="stage-num">{i + 1}</span>{stage.title}<span className="stage-line" /></h2>
          {stage.tasks.map((t, j) => {
            const s = state[t.id] || "";
            const open = openId === t.id;
            const cls = ["task", s, t === next && "next", open && "open"].filter(Boolean).join(" ");
            return (
              <div className={cls} key={t.id}>
                <div className="task-head" onClick={() => setOpenId(open ? null : t.id)}>
                  <span className="num">{j + 1}</span>
                  <span className="title">{t.title}</span>
                  <span className={"badge " + t.type}>{LABELS[t.type]}</span>
                  <span className="btns" onClick={e => e.stopPropagation()}>
                    <button className={"btn" + (s === "done" ? " on" : "")} data-action="done" onClick={() => mark(t.id, "done")}>Done</button>
                    {t.type !== "required" &&
                      <button className={"btn" + (s === "skip" ? " on" : "")} data-action="skip" onClick={() => mark(t.id, "skip")}>Skip</button>}
                  </span>
                  <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
                </div>
                {open && <Body t={t} />}
              </div>
            );
          })}
        </section>
      ))}
      <div className="hint">
        <button className="hbtn danger" onClick={reset}>Сбросить все отметки</button>
        <p>Отметки сохраняются в этом браузере на этом устройстве.</p>
      </div>
    </>
  );
}
