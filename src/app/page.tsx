import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StatsSection from "@/components/StatsSection";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import officeImg from "../../public/office.png";
import aboutPortraitImg from "../../public/DSCF0082.jpg";
import aboutLandscapeImg from "../../public/DSCF0118.jpg";

export const metadata: Metadata = pageMetadata({
  title: "EMEBI (ex-DEB) : déclaration externalisée & état récapitulatif TVA | Intrastar",
  description:
    "Externalisez votre EMEBI (ex-DEB) et votre état récapitulatif TVA : établissement et dépôt mensuel, régularisation des périodes précédentes, conseil. Devis gratuit sous 48 h.",
  path: "/",
  absoluteTitle: true,
});

const flows = [
  {
    letter: "I",
    name: "Flux à l'Introduction",
    desc: "Vos achats et acquisitions de biens en provenance des autres États membres.",
  },
  {
    letter: "E",
    name: "Flux à l'Expédition",
    desc: "Vos ventes et livraisons de biens vers les autres États membres.",
  },
  {
    letter: "T",
    name: "État récapitulatif TVA",
    desc: "Vos obligations fiscales sur les échanges intra-UE, traitées en parallèle.",
  },
];

const services = [
  {
    num: "01",
    title: "Conseil & accompagnement",
    text: "Audit de vos flux intra-UE, choix du régime adapté, mise en conformité et réponses à vos questions douanières.",
  },
  {
    num: "02",
    title: "Déclaration EMEBI",
    text: "Établissement et transmission mensuelle de vos flux à l'Introduction et à l'Expédition, dans le respect des délais.",
  },
  {
    num: "03",
    title: "État récapitulatif TVA",
    text: "Établissement et dépôt de votre état récapitulatif TVA chaque mois, en cohérence avec votre EMEBI.",
  },
];

const howSteps = [
  {
    num: "01",
    title: "Vous envoyez vos factures",
    text: "Chaque mois, vous nous transmettez par e-mail vos factures d'achats et de ventes intra-UE, ou un export de votre logiciel.",
  },
  {
    num: "02",
    title: "Nous contrôlons vos données",
    text: "Numéros de TVA intracommunautaire, nomenclature des produits (NC8), poids, pays et régimes : chaque ligne est vérifiée.",
  },
  {
    num: "03",
    title: "Nous déposons sur Prodouane",
    text: "Votre EMEBI et votre état récapitulatif TVA sont déposés sur le portail des douanes (ex-Prodouane, service DEBWEB2), avant la date limite.",
  },
  {
    num: "04",
    title: "Vous recevez vos justificatifs",
    text: "L'état récapitulatif en PDF et l'accusé de dépôt des douanes vous sont envoyés, à conserver en cas de contrôle.",
  },
];

export default function Home() {
  // Images optimisées (WebP/AVIF redimensionnées) avec bascule portrait sur mobile.
  const alt = "Dorian Raud, fondateur d'Intrastar";
  const {
    props: { srcSet: aboutMobileSrcSet },
  } = getImageProps({ src: aboutPortraitImg, alt, sizes: "(max-width: 980px) 400px" });
  const aboutMobile = { srcSet: aboutMobileSrcSet };
  const { props: aboutDesktop } = getImageProps({ src: aboutLandscapeImg, alt, sizes: "520px" });

  return (
    <>
      <section className="a-hero">
        <div>
          <div className="a-eyebrow">EMEBI · État récapitulatif TVA</div>
          <h1 className="a-h1">Déclaration EMEBI et état récapitulatif TVA, gérés de A à Z.</h1>
          <p className="a-lead">
            Conseil, établissement et transmission de votre <strong>EMEBI</strong>{" "}— à l&apos;Introduction comme à
            l&apos;Expédition — et de votre <strong>état récapitulatif TVA</strong>. En toute conformité, sans y passer
            vos journées.
          </p>
          <div className="a-herobtns">
            <Link href="/devis" className="a-btn">
              Demander un devis gratuit
            </Link>
            <Link href="/qui-sommes-nous" className="a-ghost">
              Qui sommes-nous
            </Link>
          </div>
        </div>
        <Image
          src={officeImg}
          alt="Bureau Intrastar, spécialiste de la déclaration EMEBI et de l'état récapitulatif TVA"
          className="a-hero-img"
          sizes="(max-width: 980px) 16px, 680px"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
        />
      </section>

      <section className="a-band">
        <div className="a-band-grid">
          <div>
            <div className="a-band-tag">Notre domaine d&apos;expertise</div>
            <h2 className="a-band-title">L&apos;EMEBI, anciennement DEB, sans le casse-tête.</h2>
            <p className="a-band-text">
              Depuis janvier 2022, les modalités de déclaration des <strong>échanges de biens</strong> à l’introduction et à l’expédition au sein de l’Union européenne ont évolué.
              L’enquête mensuelle sur les échanges de biens intra-Union Européenne (<strong>EMEBI</strong>) a remplacé le volet statistique de la <strong>déclaration d’échanges de biens (DEB)</strong> — l’équivalent français de l’<strong>Intrastat</strong> — pour les échanges <strong>intra-UE</strong>{" "}de marchandises.
              Nous prenons en charge l&apos;intégralité
              de la démarche, du volet statistique aux formalités <strong>douanières</strong>, pour que vous restiez concentré sur votre activité.
            </p>
            <div className="a-band-cta">
              <Link href="/emebi" className="a-btn a-btn-white">
                Tout comprendre sur l&apos;EMEBI et la DEB
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="a-flow">
            {flows.map((flow) => (
              <div className="a-flowcard" key={flow.letter}>
                <div className="a-flowdot">{flow.letter}</div>
                <div>
                  <p className="a-flowname">{flow.name}</p>
                  <p className="a-flowdesc">{flow.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="a-sec">
        <div className="a-sechead">
          <div className="a-eyebrow2">Nos prestations</div>
          <h2 className="a-h2">Trois services pour une conformité totale</h2>
          <p className="a-secsub">
            Du conseil ponctuel à l&apos;externalisation complète de vos déclarations, nous nous
            adaptons à vos volumes et à votre organisation. Des mois non déclarés ou des erreurs à corriger ?
            Nous prenons aussi en charge la <Link href="/regularisation-emebi">régularisation de vos périodes
            précédentes</Link>.
          </p>
        </div>
        <div className="a-cards">
          {services.map((service) => (
            <div className="a-card" key={service.num}>
              <div className="a-cardicon">{service.num}</div>
              <h3 className="a-cardtitle">{service.title}</h3>
              <p className="a-cardtext">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="a-sec" style={{ paddingTop: 0 }}>
        <div className="a-sechead">
          <div className="a-eyebrow2">Comment ça marche</div>
          <h2 className="a-h2">Votre EMEBI déposée en 4 étapes, chaque mois</h2>
          <p className="a-secsub">
            Vous n&apos;avez plus à vous connecter au portail des douanes ni à surveiller le calendrier : nous
            gérons la déclaration de bout en bout.
          </p>
        </div>
        <ol className="a-cards a-cards-4">
          {howSteps.map((step) => (
            <li className="a-card" key={step.num}>
              <div className="a-cardicon">{step.num}</div>
              <h3 className="a-cardtitle">{step.title}</h3>
              <p className="a-cardtext">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <StatsSection
        stats={[
          { num: "+5 ans", label: "d'expertise en déclarations d'échanges intra-UE" },
          { num: "48 h", label: "délai moyen de traitement de vos déclarations" },
          { num: "100 %", label: "de déclarations transmises dans les délais légaux" },
        ]}
      />

      <section className="a-about">
        {/* Gestion adaptative de l'image (Desktop vs Mobile) */}
        <picture className="a-about-img-container">
          {/* Si l'écran fait 980px ou moins, on affiche l'image portrait */}
          <source {...aboutMobile} media="(max-width: 980px)" />
          {/* Par défaut (Desktop), on affiche l'image paysage originale */}
          <img {...aboutDesktop} alt="Dorian Raud, fondateur d'Intrastar" className="a-about-img" />
        </picture>

        <div>
          <div className="a-eyebrow2">Qui sommes-nous</div>
          <h2 className="a-h2">Un interlocuteur unique, expert et réactif</h2>
          <p className="a-secsub">
            Forte de plus de cinq années d&apos;expérience dans la déclaration des échanges de biens,
            notre micro-entreprise basée à Paris accompagne PME, services logistiques et cabinets comptables
            partout en France, entièrement à distance. Notre
            promesse : un suivi personnalisé, des délais courts et une conformité sans faille — à un
            tarif clair et maîtrisé.
          </p>
          <div style={{ marginTop: 24 }}>
            <Link href="/qui-sommes-nous" className="a-ghost">
              En savoir plus sur nous
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Prêt à déléguer vos déclarations ?"
        sub="Recevez une estimation claire sous 48 heures, sans engagement."
        buttonLabel="Demander un devis gratuit"
        href="/devis"
      />
    </>
  );
}
