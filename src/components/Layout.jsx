import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { PAGES } from "../data/pages.js";
import Icon from "./Icon.jsx";

const THEME_KEY = "churchChecklistTheme";

// Логотипы лежат в public/images/: чёрный для светлой темы, белый для тёмной.
// Чтобы заменить — положите другие файлы под теми же именами.
const base = import.meta.env.BASE_URL + "images/";
const LOGO = { light: base + "logo-black.png", dark: base + "logo-white.png" };

export default function Layout() {
  const { pathname } = useLocation();
  const page = PAGES.find(p => pathname === "/" + p.path);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  const toggle = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(THEME_KEY, JSON.stringify(t)); } catch {}
    setTheme(t);
  };

  return (
    <>
      <header className="topbar">
        <div className="wrap top">
          {page && <Link className="round" to="/" aria-label="В меню"><Icon name="back" /></Link>}
          <Link to="/" className="brand" aria-label="На главную">
            <img className="logo" src={LOGO[theme]} alt="Rec Church" />
            <span className="brand-name"><b>МЕДИА</b><small>команда</small></span>
          </Link>
          <button className="round" onClick={toggle} aria-label="Сменить тему">
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
        </div>
      </header>
      <main className="wrap">
        {page && <h1 className="page-title">{page.title}</h1>}
        <Outlet />
      </main>
      <footer className="wrap">По вопросам пишите @shermanlit или @Pashok_Technar</footer>
    </>
  );
}
