import { Link } from "react-router-dom";
import { PAGES } from "../data/pages.js";
import Icon from "../components/Icon.jsx";

// Фон шапки: положите фото в public/images/hero.jpg — оно появится само
const heroBg = `linear-gradient(to top, rgba(8,6,20,.92), rgba(8,6,20,.3)), url(${import.meta.env.BASE_URL}images/hero.jpg)`;

export default function Home() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: heroBg }}>
        <div className="hero-tag"><i />REC.CHURCH · МЕДИА-КОМАНДА</div>
        <h1>Медиа-помощник</h1>
        <p>Чек-листы, схемы подключения и инструкции для команды звука и трансляции.</p>
      </section>
      <h2 className="section-title">Разделы</h2>
      <nav className="menu">
        {PAGES.map(p => (
          <Link key={p.path} to={"/" + p.path} className="menu-item">
            <span className="menu-icon"><Icon name={p.icon} size={22} /></span>
            <span className="menu-text">
              <small>{p.label}</small>
              <b>{p.title}</b>
              <em>{p.desc}</em>
            </span>
            <span className="menu-go"><Icon name="next" size={18} /></span>
          </Link>
        ))}
      </nav>
    </>
  );
}
