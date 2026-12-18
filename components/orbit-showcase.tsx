"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Slide = { src: string; label: string };
type Demo = { name: string; summary: string; href: string; slides: Slide[] };

const demos: Demo[] = [
  {
    "name": "Auditor's Eye",
    "summary": "Conciliação bancária e conferência financeira",
    "href": "/projetos/auditors-eye",
    "slides": [
      {
        "src": "/images/demos/home-2026-11/auditors-eye-1.jpg",
        "label": "Tela de acesso à conciliação bancária"
      },
      {
        "src": "/images/demos/home-2026-11/auditors-eye-2.jpg",
        "label": "Análise de relatórios e extratos bancários"
      }
    ]
  },
  {
    "name": "RECEBE",
    "summary": "Controle de estoque e recebimento de mercadorias",
    "href": "/projetos/recebe",
    "slides": [
      {
        "src": "/images/demos/home-2026-11/recebe-1.jpg",
        "label": "Tela de acesso ao controle de recebimentos"
      },
      {
        "src": "/images/demos/home-2026-11/recebe-2.jpg",
        "label": "Relatórios de recebimento de mercadorias"
      }
    ]
  },
  {
    "name": "PRISMA",
    "summary": "Gestão de documentos e arquivos em nuvem",
    "href": "/projetos/prisma",
    "slides": [
      {
        "src": "/images/demos/home-2026-11/prisma-1.jpg",
        "label": "Tela de acesso ao gerenciador de arquivos"
      },
      {
        "src": "/images/demos/home-2026-11/prisma-2.jpg",
        "label": "Mapa de pastas e arquivos digitais"
      }
    ]
  },
  {
    "name": "MIRA",
    "summary": "Gestão de armazenamento de combustível",
    "href": "/projetos/mira",
    "slides": [
      {
        "src": "/images/demos/home-2026-11/mira-1.jpg",
        "label": "Tela de acesso à gestão operacional de combustível"
      },
      {
        "src": "/images/demos/home-2026-11/mira-2.jpg",
        "label": "Painel de reservatórios e medições de combustível"
      }
    ]
  },
  {
    "name": "RANKING",
    "summary": "Classificação e desempenho da equipe de vendas",
    "href": "/projetos/ranking",
    "slides": [
      {
        "src": "/images/demos/home-2026-11/ranking-1.jpg",
        "label": "Área inicial de classificação da equipe de vendas"
      },
      {
        "src": "/images/demos/home-2026-11/ranking-2.jpg",
        "label": "Processamento de relatórios e geração de classificações"
      }
    ]
  },
  {
    "name": "ATENDE",
    "summary": "Gestão de atendimento e serviços",
    "href": "/projetos/atende",
    "slides": [
      {
        "src": "/images/demos/atende/atende-1.jpg",
        "label": "Tela de login do ATENDE"
      },
      {
        "src": "/images/demos/atende/atende-2.jpg",
        "label": "Acompanhamento de orçamentos e ordens de serviço"
      }
    ]
  },
  {
    "name": "EIXO",
    "summary": "Gestão de serviços, custos e resultados",
    "href": "/projetos/eixo",
    "slides": [
      {
        "src": "/images/demos/eixo/eixo-1.jpg",
        "label": "Tela de login do EIXO"
      },
      {
        "src": "/images/demos/eixo/eixo-2.png",
        "label": "Painel de resultados dos serviços no EIXO"
      }
    ]
  },
{
  "name": "ELO",
  "summary": "Relacionamento e gestão comercial",
  "href": "/projetos/elo",
  "slides": [
    {
      "src": "/images/demos/elo/elo-1.jpg",
      "label": "Tela de login do ELO — Relacionamento e Gestão Comercial"
    },
    {
      "src": "/images/demos/elo/elo-2.jpg",
      "label": "ELO: acompanhamento das máquinas dos clientes e pendências de contato"
    }
  ]
}
];

export default function OrbitShowcase() {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const cancel = () => {
      const pointer = drag.current;
      drag.current = null;
      setInteracting(false);
      if (pointer && viewport.current?.hasPointerCapture(pointer.id)) viewport.current.releasePointerCapture(pointer.id);
    };
    window.addEventListener("blur", cancel);
    return () => window.removeEventListener("blur", cancel);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reduced || !visible || paused || hovered || interacting) return;
    const timer = window.setTimeout(() => {
      if (slide + 1 < demos[active].slides.length) {
        setSlide(slide + 1);
      } else {
        setSlide(0);
        setActive((active + 1) % demos.length);
      }
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [active, slide, reduced, visible, paused, hovered, interacting]);

  const select = (index: number) => { setPaused(true); setActive((index + demos.length) % demos.length); setSlide(0); };
  const step = (direction: number) => {
    setPaused(true);
    const nextSlide = slide + direction;
    if (nextSlide >= 0 && nextSlide < demos[active].slides.length) {
      setSlide(nextSlide);
    } else {
      const nextActive = (active + direction + demos.length) % demos.length;
      setActive(nextActive);
      setSlide(direction > 0 ? 0 : demos[nextActive].slides.length - 1);
    }
  };

  return (
    <section className="orbit-showcase" aria-label="Demonstrações dos sistemas"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && (event.target as HTMLElement).matches(":focus-visible")) setPaused(true);
      }}>
      <p id="showcase-help" className="sr-only">Arraste para os lados ou use as setas do teclado para trocar de imagem. Clique ou toque na imagem central para pausar ou retomar a rotação automática.</p>
      <div className="orbit-headlines" aria-live={paused || reduced ? "polite" : "off"} aria-atomic="true">
        {demos.map((item, index) => <Link key={item.name} href={item.href} className={`orbit-headline ${index === active ? "is-active" : ""}`} aria-hidden={index !== active} tabIndex={index === active ? 0 : -1} aria-label={`Conhecer ${item.name}: ${item.summary}`}><span className="orbit-project-purpose">{item.summary}</span></Link>)}
      </div>
      <div className="orbit-viewport" ref={viewport} tabIndex={0} role="region" aria-roledescription="carrossel" aria-label="Imagens dos sistemas" aria-describedby="showcase-help"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0 || drag.current) return;
          suppressClick.current = false;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          setInteracting(true);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;
          drag.current = null;
          setInteracting(false);
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            suppressClick.current = true;
            step(dx < 0 ? 1 : -1);
          } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
            // Pointer capture targets the viewport on release; preserve tap selection.
            const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLButtonElement>("[data-demo]");
            if (target && event.currentTarget.contains(target)) {
              suppressClick.current = true;
              const index = Number(target.dataset.demo);
              if (index === active) setPaused(value => !value);
              else select(index);
            }
          }
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (drag.current?.id === event.pointerId) { drag.current = null; setInteracting(false); }
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onLostPointerCapture={() => { drag.current = null; setInteracting(false); }}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; }
        }}>
        {demos.map((item, index) => {
          const relative = (index - active + demos.length) % demos.length;
          const position = relative <= 2 ? relative : relative - demos.length;
          if (Math.abs(position) > 2) return null;
          const currentSlide = index === active ? slide : 0;
          return <button key={item.name} type="button" className={`orbit-screen orbit-position-${position === -2 ? "back-left" : position === -1 ? "left" : position === 0 ? "front" : position === 1 ? "right" : "back-right"}`} data-demo={index} onClick={() => { if (index === active) setPaused(value => !value); else select(index); }} aria-label={index === active ? `${paused ? "Retomar" : "Pausar"} rotação: ${item.name}` : `Mostrar ${item.name}`} aria-current={index === active ? "true" : undefined} tabIndex={0}>
            <span className="orbit-screen-media">
              {item.slides.map((frame, frameIndex) => <span key={frame.src} aria-hidden={frameIndex !== currentSlide} className={`orbit-frame ${frameIndex === currentSlide ? "is-visible" : ""}`}><Image src={frame.src} alt={frame.label} fill draggable={false} unoptimized sizes="(max-width: 900px) 100vw, 640px" priority={index === 0 && frameIndex === 0} /></span>)}
            </span>
          </button>;
        })}
      </div>

    </section>
  );
}
