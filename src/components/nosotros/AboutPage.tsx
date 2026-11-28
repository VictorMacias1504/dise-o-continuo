import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { contactData } from "@/components/contacto/contact-data";
import { aboutCopy, aboutImages } from "./about-data";

export function AboutPage() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedMemory, setSelectedMemory] = useState(0);
  const openMemory = (index: number) => {
    setSelectedMemory(index);
    dialogRef.current?.showModal();
  };
  return (
    <>
      <main className="about-page bg-background" id="sobre-nosotros">
        <section
          data-grain="on"
          data-pattern="on"
          className="relative isolate overflow-hidden border-b-2 border-edu-gold"
        >
          <div className="grid min-h-[440px] lg:grid-cols-2">
            <div className="hero-red relative flex items-center px-8 py-16 sm:px-14 lg:pl-[max(3.5rem,calc((100vw-1200px)/2))]">
              <div className="relative z-10 max-w-xl">
                <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase text-edu-gold">
                  <span className="hero-gold-rule h-px w-8"></span>
                  {aboutCopy.copy1}
                </p>
                <h1 className="font-display text-4xl font-semibold leading-[1.08] text-primary-foreground sm:text-5xl">
                  {aboutCopy.copy2}
                  <span className="kw">{aboutCopy.copy3}</span>
                  {aboutCopy.copy4} <span className="kw">{aboutCopy.copy5}</span>
                  {aboutCopy.copy6}
                </h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85">
                  {aboutCopy.copy7}
                  <strong className="font-bold text-primary-foreground">{aboutCopy.copy8}</strong>
                  {aboutCopy.copy9}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild variant="ghost" className="h-auto whitespace-normal">
                    <Link
                      to="/"
                      hash="contacto"
                      className="rounded-sm border border-transparent bg-edu-red-deep px-6 py-3 text-sm font-semibold text-edu-gold transition hover:brightness-125"
                    >
                      {aboutCopy.copy10}
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" className="h-auto whitespace-normal">
                    <Link
                      to="/"
                      hash="libros"
                      className="rounded-sm border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:border-edu-gold hover:text-edu-gold"
                    >
                      {aboutCopy.copy11}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:-ml-24 lg:block bg-edu-red-deep">
              <div className="hero-photo absolute inset-0">
                <img
                  src={aboutImages.image4.url}
                  alt="Equipo editorial recibiendo un premio a la excelencia acad\u00e9mica"
                  width="1280"
                  height="960"
                  className="h-full w-full object-cover"
                />
                <div className="hero-photo-blend absolute inset-0"></div>
                <div className="hero-photo-scalene absolute inset-0"></div>
                <img
                  src={aboutImages.image7.url}
                  alt="Logo de la universidad"
                  width="316"
                  height="105"
                  className="hero-logo absolute bottom-6 right-8 h-8 w-auto opacity-90"
                />
              </div>
            </div>
          </div>
        </section>
        <div className="h-3.5 bg-edu-dark"></div>
        <section className="brand-history" aria-labelledby="history-heading">
          <div className="history-inner">
            <div className="history-intro">
              <header>
                <p className="history-eyebrow">
                  <span aria-hidden="true">{aboutCopy.copy12}</span>
                  {aboutCopy.copy13}
                </p>
                <h2 id="history-heading">
                  {aboutCopy.copy14}
                  <em>{aboutCopy.copy15}</em>
                </h2>
              </header>
              <div className="history-origin">
                <p>
                  {aboutCopy.copy16}
                  <strong>{aboutCopy.copy17}</strong>
                </p>
                <p>{aboutCopy.copy18}</p>
                <p className="history-promise">{aboutCopy.copy19}</p>
              </div>
            </div>
            <div className="history-journey">
              <p className="history-journey-label">{aboutCopy.copy20}</p>
              <ol className="history-timeline">
                <li>
                  <Button
                    variant="ghost"
                    onClick={() => openMemory(0)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 history-milestone"
                    aria-haspopup="dialog"
                  >
                    <span className="history-year">{aboutCopy.copy21}</span>
                    <span className="history-point" aria-hidden="true"></span>
                    <span className="history-milestone-title">
                      {aboutCopy.copy22}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                    <span className="history-milestone-summary">{aboutCopy.copy23}</span>
                  </Button>
                </li>
                <li>
                  <Button
                    variant="ghost"
                    onClick={() => openMemory(1)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 history-milestone"
                    aria-haspopup="dialog"
                  >
                    <span className="history-year">{aboutCopy.copy24}</span>
                    <span className="history-point" aria-hidden="true"></span>
                    <span className="history-milestone-title">
                      {aboutCopy.copy25}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                    <span className="history-milestone-summary">{aboutCopy.copy26}</span>
                  </Button>
                </li>
                <li>
                  <Button
                    variant="ghost"
                    onClick={() => openMemory(2)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 history-milestone"
                    aria-haspopup="dialog"
                  >
                    <span className="history-year">{aboutCopy.copy27}</span>
                    <span className="history-point" aria-hidden="true"></span>
                    <span className="history-milestone-title">
                      {aboutCopy.copy28}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                    <span className="history-milestone-summary">{aboutCopy.copy29}</span>
                  </Button>
                </li>
                <li>
                  <Button
                    variant="ghost"
                    onClick={() => openMemory(3)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 history-milestone"
                    aria-haspopup="dialog"
                  >
                    <span className="history-year">{aboutCopy.copy30}</span>
                    <span className="history-point" aria-hidden="true"></span>
                    <span className="history-milestone-title">
                      {aboutCopy.copy31}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                    <span className="history-milestone-summary">{aboutCopy.copy32}</span>
                  </Button>
                </li>
                <li className="is-future">
                  <Button
                    variant="ghost"
                    onClick={() => openMemory(4)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 history-milestone history-milestone--future"
                    aria-haspopup="dialog"
                  >
                    <span className="history-year">{aboutCopy.copy33}</span>
                    <span className="history-point" aria-hidden="true"></span>
                    <span className="history-milestone-title">
                      {aboutCopy.copy34}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                    <span className="history-milestone-summary">{aboutCopy.copy35}</span>
                  </Button>
                </li>
              </ol>
            </div>
            <p className="history-ending">
              {aboutCopy.copy36}
              <span>{aboutCopy.copy37}</span>
            </p>
          </div>
        </section>
        <section className="mv" aria-labelledby="mv-heading">
          <div className="mv-inner">
            <header className="mv-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy38}</span>
                {aboutCopy.copy39}
              </p>
              <h2 id="mv-heading">
                {aboutCopy.copy40}
                <em>{aboutCopy.copy41}</em>
              </h2>
            </header>
            <div className="mv-grid">
              <article className="mv-card mv-card--white">
                <div className="mv-photo">
                  <img
                    src={aboutImages.image8.url}
                    alt="Equipo editorial revisando juntos las pruebas de un libro"
                    width="1312"
                    height="1199"
                    loading="lazy"
                  />
                </div>
                <div className="mv-copy">
                  <p className="mv-label">{aboutCopy.copy42}</p>
                  <h3>{aboutCopy.copy43}</h3>
                  <p>{aboutCopy.copy44}</p>
                </div>
              </article>
              <article className="mv-card mv-card--red">
                <div className="mv-photo">
                  <img
                    src={aboutImages.image9.url}
                    alt="Investigadora sosteniendo su libro reci\u00e9n publicado en una biblioteca"
                    width="1024"
                    height="1536"
                    loading="lazy"
                  />
                </div>
                <div className="mv-copy">
                  <p className="mv-label">{aboutCopy.copy45}</p>
                  <h3>{aboutCopy.copy46}</h3>
                  <p>{aboutCopy.copy47}</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="valores" aria-labelledby="valores-heading">
          <div className="valores-inner">
            <header className="valores-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy48}</span>
                {aboutCopy.copy49}
              </p>
              <h2 id="valores-heading">
                {aboutCopy.copy50}
                <em>{aboutCopy.copy51}</em>
              </h2>
            </header>
            <p className="valores-intro">{aboutCopy.copy52}</p>
            <div className="valores-stage">
              <ul className="valores-grid">
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy53}</p>
                  <h3>{aboutCopy.copy54}</h3>
                  <p>{aboutCopy.copy55}</p>
                </li>
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy56}</p>
                  <h3>{aboutCopy.copy57}</h3>
                  <p>{aboutCopy.copy58}</p>
                </li>
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy59}</p>
                  <h3>{aboutCopy.copy60}</h3>
                  <p>{aboutCopy.copy61}</p>
                </li>
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy62}</p>
                  <h3>{aboutCopy.copy63}</h3>
                  <p>{aboutCopy.copy64}</p>
                </li>
              </ul>
              <div className="valores-crest">
                <img
                  src={aboutImages.image7.url}
                  alt="Logo de la universidad"
                  width="316"
                  height="105"
                />
              </div>
            </div>
            <p className="valores-foot">{aboutCopy.copy65}</p>
          </div>
        </section>
        <section className="equipo" aria-labelledby="equipo-heading">
          <div className="equipo-inner">
            <header className="equipo-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy66}</span>
                {aboutCopy.copy67}
              </p>
              <h2 id="equipo-heading">
                {aboutCopy.copy68}
                <em>{aboutCopy.copy69}</em>
              </h2>
              <p className="equipo-intro">{aboutCopy.copy70}</p>
            </header>
            <ul className="equipo-grid">
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image0.url}
                    alt="Retrato de Marta D\u00edaz Ospino, Directora editorial"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy71}</p>
                  <h3>{aboutCopy.copy72}</h3>
                  <p className="equipo-text">{aboutCopy.copy73}</p>
                </div>
              </li>
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image1.url}
                    alt="Retrato de Andr\u00e9s Polo Herrera, Editor acad\u00e9mico"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy74}</p>
                  <h3>{aboutCopy.copy75}</h3>
                  <p className="equipo-text">{aboutCopy.copy76}</p>
                </div>
              </li>
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image2.url}
                    alt="Retrato de Camila Rojas Vega, Dise\u00f1o y producci\u00f3n"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy77}</p>
                  <h3>{aboutCopy.copy78}</h3>
                  <p className="equipo-text">{aboutCopy.copy79}</p>
                </div>
              </li>
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image3.url}
                    alt="Retrato de Luis Mendoza Ariza, Atenci\u00f3n al autor"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy80}</p>
                  <h3>{aboutCopy.copy81}</h3>
                  <p className="equipo-text">{aboutCopy.copy82}</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section className="logros" aria-labelledby="logros-heading">
          <div className="logros-inner">
            <header className="logros-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy83}</span>
                {aboutCopy.copy84}
              </p>
              <h2 id="logros-heading">
                {aboutCopy.copy85}
                <em>{aboutCopy.copy86}</em>
              </h2>
            </header>
            <ul className="logros-stats">
              <li>
                <strong>{aboutCopy.copy87}</strong>
                <span>{aboutCopy.copy88}</span>
              </li>
              <li>
                <strong>{aboutCopy.copy89}</strong>
                <span>{aboutCopy.copy90}</span>
              </li>
              <li>
                <strong>{aboutCopy.copy91}</strong>
                <span>{aboutCopy.copy92}</span>
              </li>
              <li>
                <strong>{aboutCopy.copy93}</strong>
                <span>{aboutCopy.copy94}</span>
              </li>
            </ul>
            <div className="logros-quotes">
              <figure className="logros-quote">
                <blockquote>
                  {aboutCopy.copy95}
                  {aboutCopy.copy96}
                  {aboutCopy.copy97}
                </blockquote>
                <figcaption>
                  <b>{aboutCopy.copy98}</b>
                  <span>{aboutCopy.copy99}</span>
                </figcaption>
              </figure>
              <figure className="logros-quote">
                <blockquote>
                  {aboutCopy.copy100}
                  {aboutCopy.copy101}
                  {aboutCopy.copy102}
                </blockquote>
                <figcaption>
                  <b>{aboutCopy.copy103}</b>
                  <span>{aboutCopy.copy104}</span>
                </figcaption>
              </figure>
              <figure className="logros-quote">
                <blockquote>
                  {aboutCopy.copy105}
                  {aboutCopy.copy106}
                  {aboutCopy.copy107}
                </blockquote>
                <figcaption>
                  <b>{aboutCopy.copy108}</b>
                  <span>{aboutCopy.copy109}</span>
                </figcaption>
              </figure>
            </div>
            <div className="logros-bottom">
              <div>
                <p className="logros-label">{aboutCopy.copy110}</p>
                <ul className="logros-awards">
                  <li>{aboutCopy.copy111}</li>
                  <li>{aboutCopy.copy112}</li>
                  <li>{aboutCopy.copy113}</li>
                </ul>
              </div>
              <div>
                <p className="logros-label">{aboutCopy.copy114}</p>
                <ul className="logros-allies">
                  <li>{aboutCopy.copy115}</li>
                  <li>{aboutCopy.copy116}</li>
                  <li>{aboutCopy.copy117}</li>
                  <li>{aboutCopy.copy118}</li>
                  <li>{aboutCopy.copy119}</li>
                  <li>{aboutCopy.copy120}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-final" id="contacto" aria-labelledby="cta-heading">
          <div className="cta-inner">
            <p className="history-eyebrow cta-eyebrow">
              <span aria-hidden="true">{aboutCopy.copy121}</span>
              {aboutCopy.copy122}
            </p>
            <h2 id="cta-heading">
              {aboutCopy.copy123}
              <em>{aboutCopy.copy124}</em>
            </h2>
            <p className="cta-text">{aboutCopy.copy125}</p>
            <div className="cta-actions">
              <Button
                variant="ghost"
                disabled
                title="Número oficial pendiente"
                className="cta-btn cta-btn-solid"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.81.83-3.03-.2-.31a8.16 8.16 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.23-8.23 2.2 0 4.26.86 5.81 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z" />
                </svg>
                {aboutCopy.copy126}
              </Button>
              <Button asChild variant="ghost" className="h-auto whitespace-normal">
                <a href={`mailto:${contactData.email}`} className="cta-btn cta-btn-ghost">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="1.5" />
                    <path d="m3.5 6.8 8.5 6.4 8.5-6.4" />
                  </svg>
                  {aboutCopy.copy127}
                </a>
              </Button>
            </div>
            <Button asChild variant="ghost" className="h-auto whitespace-normal">
              <Link to="/" hash="libros" className="cta-catalog">
                {aboutCopy.copy128}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <div className="about-page">
        <dialog
          ref={dialogRef}
          className="history-dialog"
          aria-labelledby="memory-title"
          aria-describedby="memory-description"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          {selectedMemory === 0 && (
            <article className="history-memory">
              <Button
                variant="ghost"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 h-9 w-9 history-close"
                aria-label="Cerrar recuerdo"
                title="Cerrar recuerdo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
              <img
                src={aboutImages.image5.url}
                alt="Fotograf\u00eda ilustrativa de dos editores revisando un manuscrito juntos"
                width="1536"
                height="1024"
              />
              <div className="history-memory-copy">
                <p className="history-eyebrow">
                  {aboutCopy.copy129}
                  {aboutCopy.copy130}
                  {aboutCopy.copy131}
                </p>
                <h3 id="memory-title">{aboutCopy.copy132}</h3>
                <p id="memory-description">{aboutCopy.copy133}</p>
              </div>
            </article>
          )}
          {selectedMemory === 1 && (
            <article className="history-memory">
              <Button
                variant="ghost"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 h-9 w-9 history-close"
                aria-label="Cerrar recuerdo"
                title="Cerrar recuerdo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
              <img
                src={aboutImages.image5.url}
                alt="Fotograf\u00eda ilustrativa de un encuentro editorial entre manuscritos y libros"
                width="1536"
                height="1024"
              />
              <div className="history-memory-copy">
                <p className="history-eyebrow">
                  {aboutCopy.copy134}
                  {aboutCopy.copy135}
                  {aboutCopy.copy136}
                </p>
                <h3 id="memory-title">{aboutCopy.copy137}</h3>
                <p id="memory-description">{aboutCopy.copy138}</p>
              </div>
            </article>
          )}
          {selectedMemory === 2 && (
            <article className="history-memory">
              <Button
                variant="ghost"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 h-9 w-9 history-close"
                aria-label="Cerrar recuerdo"
                title="Cerrar recuerdo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
              <img
                src={aboutImages.image4.url}
                alt="Imagen ilustrativa de un equipo editorial en una ceremonia de reconocimiento"
                width="1536"
                height="1024"
              />
              <div className="history-memory-copy">
                <p className="history-eyebrow">
                  {aboutCopy.copy139}
                  {aboutCopy.copy140}
                  {aboutCopy.copy141}
                </p>
                <h3 id="memory-title">{aboutCopy.copy142}</h3>
                <p id="memory-description">{aboutCopy.copy143}</p>
              </div>
            </article>
          )}
          {selectedMemory === 3 && (
            <article className="history-memory">
              <Button
                variant="ghost"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 h-9 w-9 history-close"
                aria-label="Cerrar recuerdo"
                title="Cerrar recuerdo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
              <img
                src={aboutImages.image5.url}
                alt="Fotograf\u00eda ilustrativa de editores revisando un manuscrito juntos"
                width="1536"
                height="1024"
              />
              <div className="history-memory-copy">
                <p className="history-eyebrow">
                  {aboutCopy.copy144}
                  {aboutCopy.copy145}
                  {aboutCopy.copy146}
                </p>
                <h3 id="memory-title">{aboutCopy.copy147}</h3>
                <p id="memory-description">{aboutCopy.copy148}</p>
              </div>
            </article>
          )}
          {selectedMemory === 4 && (
            <article className="history-memory">
              <Button
                variant="ghost"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 h-9 w-9 history-close"
                aria-label="Cerrar recuerdo"
                title="Cerrar recuerdo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
              <img
                src={aboutImages.image6.url}
                alt="Fotograf\u00eda en blanco y negro de una hoja en blanco sobre un escritorio junto a una ventana abierta"
                width="1536"
                height="1024"
              />
              <div className="history-memory-copy">
                <p className="history-eyebrow">
                  {aboutCopy.copy149}
                  {aboutCopy.copy150}
                  {aboutCopy.copy151}
                </p>
                <h3 id="memory-title">{aboutCopy.copy152}</h3>
                <p id="memory-description">{aboutCopy.copy153}</p>
                <Button asChild variant="ghost" className="h-auto whitespace-normal">
                  <Link to="/" hash="contacto" className="history-memory-cta">
                    {aboutCopy.copy154}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </Button>
              </div>
            </article>
          )}
        </dialog>
      </div>
    </>
  );
}
