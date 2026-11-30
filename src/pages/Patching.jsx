import { notes, inputs, outputs } from "../data/patching.js";

function Table({ head, rows }) {
  return (
    <div className="table-scroll">
      <table>
        <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} data-label={head[j]}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function Patching() {
  return (
    <div className="doc">
      <ul>{notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
      <h2 className="doc-h">Входы (что куда втыкаем)</h2>
      <Table head={["Канал", "Инструмент / микрофон", "Как расположить"]} rows={inputs} />
      <h2 className="doc-h">Выходы (кому что отдаём)</h2>
      <Table head={["Выход", "Кому", "Тип", "Примечание"]} rows={outputs} />
    </div>
  );
}
