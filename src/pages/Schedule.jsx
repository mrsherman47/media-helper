import { BOT_URL } from "../data/pages.js";

export default function Schedule() {
  return (
    <div className="center">
      <p>Расписание команды ведёт бот.</p>
      <a className="linkbtn big" href={BOT_URL} target="_blank" rel="noreferrer">Открыть расписание</a>
    </div>
  );
}
