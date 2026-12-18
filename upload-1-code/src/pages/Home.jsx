import { useCallback, useState } from "react";
import Button from "../components/Button";
import CaseModal from "../components/CaseModal";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import CallToAction from "../components/CallToAction";
import { PROJECTS, FEATURED } from "../data/projects";
import { asset } from "../utils/asset";
import useTitle from "../hooks/useTitle";

const SERVICES = [
  {
    title: "Websites",
    text: "Een website die je bedrijf goed laat zien, op elk scherm snel laadt en makkelijk te onderhouden is. Van ontwerp tot livegang.",
  },
  {
    title: "Webshops",
    text: "Webshops op Shopify, van thema en productpagina's tot een checkout die klopt, zodat bezoekers ook echt kopen.",
  },
  {
    title: "Applicaties",
    text: "Interactieve tools en applicaties in React, die complexe vragen omzetten in iets wat gebruikers direct snappen.",
  },
  {
    title: "Branding",
    text: "Een herkenbare huisstijl, van logo en kleuren tot een compleet brand book, zodat je merk overal hetzelfde overkomt.",
  },
  {
    title: "Hosting",
    text: "Ik zet je website online en regel de hosting, zodat je er zelf geen omkijken naar hebt.",
  },
];

const STEPS = [
  { title: "Kennismaken", text: "We bespreken je doel, je doelgroep en wat de site of app moet kunnen." },
  { title: "Ontwerp", text: "Ik werk de structuur en het ontwerp uit, zodat je vooraf ziet wat je krijgt." },
  { title: "Bouwen", text: "Ik bouw alles responsive en toegankelijk, en je kijkt tussendoor mee." },
  { title: "Live & onderhoud", text: "Na de lancering blijf ik bereikbaar voor aanpassingen en onderhoud." },
];

export default function Home() {
  useTitle();
  const featured = FEATURED.map((id) => PROJECTS.find((p) => p.id === id));
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <Eyebrow>Wie ik ben</Eyebrow>
            <h1>
              Ik bouw
              <br />
              voor het <span className="outline">web</span>
              <span className="cursor" aria-hidden="true" />
            </h1>
            <p className="lead">
              Hoi, ik ben Nicholas Faas. Ik ontwerp en bouw websites, webshops en applicaties die er goed uitzien,
              snel werken en makkelijk te onderhouden zijn. Van branding en het eerste ontwerp tot de livegang, en
              daarna.
            </p>
            <div className="hero__actions">
              <Button to="/portfolio" arrow="→">Bekijk mijn werk</Button>
              <Button to="/contact" ghost>Start een project</Button>
            </div>
          </div>
          <Reveal as="figure" className="hero__photo">
            <img src={asset("img/nicholas.jpg")} alt="Portret van Nicholas Faas" width="1100" height="1650" />
            <figcaption className="hero__tag">
              <b>Nicholas Faas</b>
              <span>Amsterdam</span>
            </figcaption>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="wat-ik-doe">
        <div className="wrap">
          <div className="about">
            <div>
              <Eyebrow>Wat ik doe</Eyebrow>
              <h2 id="wat-ik-doe">
                Van idee
                <br />
                naar <span className="outline">live</span>.
              </h2>
            </div>
            <Reveal className="about__text">
              <p>
                Ik werk voor ondernemers en organisaties die online meer willen dan een visitekaartje. Een praktijk die
                patiënten makkelijk wil laten aanmelden, een merk dat een webshop nodig heeft, of een organisatie die een
                ingewikkeld idee begrijpelijk wil maken in een interactieve tool.
              </p>
              <p>
                Ik denk mee vanuit de gebruiker, bouw met moderne technieken zoals React en Shopify, en zorg dat alles
                op elk scherm werkt. Na de oplevering blijf ik betrokken, voor aanpassingen en onderhoud.
              </p>
            </Reveal>
          </div>

          <Reveal className="facts">
            <div className="fact"><b>25</b><span>Afgeronde projecten</span></div>
            <div className="fact"><b>Sinds 2024</b><span>Websites, webshops en applicaties bouwen</span></div>
            <div className="fact"><b>Van A tot Z</b><span>Ontwerp, bouw en onderhoud in één hand</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section section--flush" aria-labelledby="diensten">
        <div className="wrap">
          <div className="section__head">
            <div>
              <Eyebrow>Diensten</Eyebrow>
              <h2 id="diensten">Waar ik je <span className="outline">mee help</span></h2>
            </div>
          </div>
          <div className="services">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} className="skill-card">
                <h3>{s.title} <small>0{i + 1}</small></h3>
                <p className="service-text">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="recent">
        <div className="wrap">
          <div className="section__head">
            <div>
              <Eyebrow>Uitgelicht</Eyebrow>
              <h2 id="recent">Recent <span className="outline">werk</span></h2>
            </div>
            <Button to="/portfolio" ghost arrow="→">Alle projecten</Button>
          </div>
          <div className="grid">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} size={i === 0 ? "wide" : "half"} onOpen={setOpen} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush" aria-labelledby="werkwijze">
        <div className="wrap">
          <div className="section__head">
            <div>
              <Eyebrow>Werkwijze</Eyebrow>
              <h2 id="werkwijze">Zo <span className="outline">werk</span> ik</h2>
            </div>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title}>
                <span className="steps__nr">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <div style={{ height: "clamp(72px,10vw,140px)" }} />
      <CallToAction title={<>Samen iets <span className="outline">bouwen?</span></>} button="Start een project" />
      <div style={{ height: "clamp(72px,10vw,140px)" }} />

      {open && <CaseModal key={open.id} project={open} onClose={close} />}
    </>
  );
}
