import { useState } from "react";

// Имя файла → public/images/имя. Путь с «/» или https:// используется как есть.
export const imgSrc = s => (/^(https?:|\/)/.test(s) ? s : import.meta.env.BASE_URL + "images/" + s);

export default function Shots({ list, big = true }) {
  const [zoom, setZoom] = useState(null);
  const arr = [].concat(list || []);
  if (!arr.length) return null;
  return (
    <>
      <div className={"shots" + (big ? " step-shots" : "")}>
        {arr.map((im, i) => {
          const { src, caption = "" } = typeof im === "string" ? { src: im } : im;
          return (
            <figure className="shot" key={i}>
              <img loading="lazy" src={imgSrc(src)} alt={caption || "Фото"} onClick={() => setZoom(imgSrc(src))} />
              {caption && <figcaption className="cap">{caption}</figcaption>}
            </figure>
          );
        })}
      </div>
      {zoom && <div className="lightbox" onClick={() => setZoom(null)}><img src={zoom} alt="" /></div>}
    </>
  );
}
