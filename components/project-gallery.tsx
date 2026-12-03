"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useId, useState } from "react";

type Frame = { src: string; alt: string };
export default function ProjectGallery({ frames, name }: { frames: Frame[]; name: string }) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const frame = frames[active];
  const select = (index: number) => setActive((index + frames.length) % frames.length);
  return <section className="project-gallery shell" aria-label={`Galeria de imagens de ${name}`} tabIndex={frames.length > 1 ? 0 : undefined}
    onKeyDown={event => {
      if (frames.length > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault(); select(active + (event.key === "ArrowLeft" ? -1 : 1));
      }
    }}>
    <figure>
      <div className="project-gallery-stage" id={panelId}>
        <Image key={frame.src} src={frame.src} alt={frame.alt} fill priority={active === 0} loading={active === 0 ? undefined : "eager"}
          unoptimized={frame.src.startsWith("/images/demos/") || frame.src.startsWith("/images/projects/prisma/")} sizes="(max-width: 1439px) 100vw, 1560px" />
      </div>
      <figcaption><span aria-live="polite" aria-atomic="true">{frame.alt}{frames.length > 1 && <span className="project-gallery-count">{active + 1} de {frames.length}</span>}</span>
        <a href={frame.src} target="_blank" rel="noreferrer">Ampliar imagem <ExternalLink size={16} aria-hidden="true" /></a>
      </figcaption>
    </figure>
    {frames.length > 1 && <div className="project-gallery-navigation">
      <button type="button" className="gallery-arrow" onClick={() => select(active - 1)} aria-label="Imagem anterior"><ChevronLeft size={22} /></button>
      <div className="project-gallery-thumbs" role="group" aria-label="Selecionar imagem">
        {frames.map((item, index) => <button type="button" key={item.src} onClick={() => select(index)} aria-label={`Mostrar imagem ${index + 1}: ${item.alt}`} aria-pressed={index === active} aria-controls={panelId}>
          <Image src={item.src} alt="" fill sizes="104px" />
        </button>)}
      </div>
      <button type="button" className="gallery-arrow" onClick={() => select(active + 1)} aria-label="Próxima imagem"><ChevronRight size={22} /></button>
    </div>}
  </section>;
}
