import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { ContactCta, SiteFooter, SiteHeader } from "@/components/site-shell";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return [...projects.map(({ slug }) => ({ slug })), { slug: "analise-relatorios" }];
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? { title: project.name, description: project.shortDescription } : {};
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "analise-relatorios") permanentRedirect("/projetos/ranking");
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const current = projects.findIndex(item => item.slug === slug);
  const next = projects[(current + 1) % projects.length];
  return <><SiteHeader /><main>
    <section className="case-hero shell">
      <Link className="back-link" href="/projetos"><ArrowLeft size={16} /> Todos os projetos</Link>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.name}</h1><h2>{project.fullName}</h2><p>{project.overview}</p>
    </section>
    <section className="case-media shell">
      <Image src={project.image} alt={project.imageAlt} fill priority unoptimized={project.image.includes("home-2026-11")} sizes="(max-width: 1439px) 100vw, 1560px" />
    </section>
    <div className="case-details shell">
      <section className="case-overview" aria-label="Desafio e solução">
        <div><h2>O desafio</h2><p>{project.challenge}</p></div>
        <div><h2>A solução</h2><p>{project.shortDescription}</p></div>
      </section>
      <section className="case-workflow"><h2>Como funciona na rotina</h2>
        <ol>{project.workflow.map(item => <li key={item}>{item}</li>)}</ol>
      </section>
      <section className="case-data" aria-label="Dados e entregas">
        <div><h2>Dados utilizados</h2><ul>{project.dataInputs.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h2>O que a equipe recebe</h2><ul>{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <section className="case-sectors"><h2>Benefícios para cada setor</h2>
        <dl>{project.sectorBenefits.map(item => <div key={item.sector}><dt>{item.sector}</dt><dd>{item.benefit}</dd></div>)}</dl>
      </section>
      <section className="case-features"><h2>Funcionalidades</h2>
        <ul>{project.capabilities.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
      </section>
      <section className="technology-block"><h2>Tecnologias e competências</h2>
        <div>{project.technologies.map(item => <span key={item}>{item}</span>)}</div>
      </section>
    </div>
    {project.gallery?.map(frame => <section className="case-media case-secondary-media shell" key={frame.src} style={frame.width && frame.height ? { height: "auto", aspectRatio: `${frame.width} / ${frame.height}` } : undefined}>
      <Image src={frame.src} alt={frame.alt} fill unoptimized={frame.src.includes("home-2026-11") || frame.src.startsWith("/images/projects/prisma/")} sizes="(max-width: 1439px) 100vw, 1560px" />
    </section>)}
    <Link className="next-project shell" href={`/projetos/${next.slug}`}><span>Próximo projeto</span><strong>{next.name} <ArrowRight size={24} /></strong></Link>
    <ContactCta />
  </main><SiteFooter /></>;
}
