import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
// Mêmes styles de contenu que le calendrier (texte, encadrés, tableau).
import "../calendrier-emebi/calendrier.css";

export const metadata: Metadata = pageMetadata({
  title: "EMEBI (ex-DEB) : définition, obligations et déclaration",
  description:
    "EMEBI, ex-DEB : qui doit répondre, différence avec l'état récapitulatif TVA, données à déclarer (NC8, valeur, masse, pays), période, dépôt sur DEBWEB2. Le guide complet, d'après la notice des douanes.",
  path: "/emebi",
});

// Contenu établi d'après la notice EMEBI des douanes (version du 19 décembre 2025).
const DEBWEB2 = "https://www.douane.gouv.fr/services-en-ligne/echanges-intra-ue-de-biens-debweb2-ex-deb";
const NOTICE =
  "https://www.douane.gouv.fr/sites/default/files/2025-12/22/Notice%20EMEBI%202026%20version%2019%20d%C3%A9cembre%202025.pdf";
const DEMARCHE =
  "https://www.douane.gouv.fr/demarche/repondre-lenquete-statistique-sur-les-echanges-de-biens-au-sein-de-lunion-europeenne-emebi";

const comparison = [
  {
    label: "Nature",
    emebi: "Enquête statistique (commerce extérieur)",
    tva: "Déclaration fiscale (contrôle de la TVA intra-UE)",
  },
  {
    label: "Qui est concerné",
    emebi: "Les entreprises de l'échantillon, prévenues par lettre-avis",
    tva: "Toute entreprise qui livre des biens à des clients assujettis d'autres États membres",
  },
  {
    label: "Flux",
    emebi: "Introductions (achats) et expéditions (ventes)",
    tva: "Livraisons intra-UE (expéditions)",
  },
  {
    label: "Données",
    emebi: "Nomenclature NC8, valeur, masse nette, pays, régime, nature de transaction, transport, département",
    tva: "Montant hors taxes, régime et n° de TVA intracommunautaire du client",
  },
  {
    label: "Date limite",
    emebi: "10e jour ouvrable du mois suivant",
    tva: "10e jour ouvrable du mois suivant",
  },
];

const data = [
  ["Nomenclature NC8", "Le code à 8 chiffres de la nomenclature combinée européenne qui décrit le produit."],
  ["Valeur", "La valeur hors taxes des biens, frais annexes compris selon les cas (transport, assurance)."],
  ["Masse nette", "En kilogrammes, sans décimale, hors emballages."],
  ["Unités supplémentaires", "Uniquement si la nomenclature l'exige : nombre de pièces, de paires, litres…"],
  ["Pays de provenance ou de destination", "L'État membre d'où arrivent ou vers lequel partent les marchandises."],
  ["Pays d'origine", "Le pays où le bien a été fabriqué, qui peut être hors UE."],
  ["Régime", "11 ou 19 à l'introduction, 21 ou 29 à l'expédition."],
  ["Nature de transaction", "Achat ou vente ferme, retour, travail à façon…"],
  ["Mode de transport et département", "Le mode de transport à la frontière et le département de départ ou d'arrivée."],
  ["N° de TVA du client", "À l'expédition, pour les ventes à des entreprises d'autres États membres."],
];

const faq = [
  {
    q: "EMEBI et DEB, c'est la même chose ?",
    a: "Presque. Jusqu'en 2021, la DEB (déclaration d'échanges de biens) réunissait un volet statistique et un volet fiscal. Depuis janvier 2022, le volet statistique est devenu l'EMEBI et le volet fiscal l'état récapitulatif TVA. Beaucoup d'entreprises parlent encore de « DEB » pour désigner l'ensemble.",
  },
  {
    q: "Je n'ai pas reçu de lettre-avis : dois-je répondre à l'EMEBI ?",
    a: "Non. Seules les entreprises de l'échantillon qui ont reçu la lettre-avis des douanes doivent répondre à l'EMEBI. En revanche, si vous livrez des biens à des entreprises d'autres États membres, l'état récapitulatif TVA reste obligatoire, sans courrier préalable.",
  },
  {
    q: "L'EMEBI, est-ce l'Intrastat ?",
    a: "Oui : Intrastat est le nom du système statistique européen des échanges de biens entre États membres. En France, la réponse à Intrastat prend la forme de l'EMEBI.",
  },
  {
    q: "Peut-on confier son EMEBI à un prestataire ?",
    a: "Oui. La notice des douanes prévoit le recours à un « tiers déclarant », expressément mandaté par l'entreprise. L'entreprise conserve la responsabilité légale de sa réponse.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${site.url}/emebi#article`,
      headline: "EMEBI (ex-DEB) : définition, obligations et déclaration",
      inLanguage: "fr-FR",
      dateModified: "2026-12-07",
      author: { "@id": `${site.url}/#organization` },
      publisher: { "@id": `${site.url}/#organization` },
      mainEntityOfPage: `${site.url}/emebi`,
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/emebi#faq`,
      inLanguage: "fr-FR",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function EmebiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        breadcrumb={{ name: "EMEBI (ex-DEB)", path: "/emebi" }}
        eyebrow="Guide EMEBI / DEB"
        title="EMEBI (ex-DEB) : tout comprendre pour déclarer vos échanges intra-UE"
        sub="Ce qu'est l'EMEBI, ce qui a changé depuis la DEB, qui doit répondre, quelles données fournir et comment déposer : l'essentiel, d'après la notice officielle des douanes."
      />

      <section className="cal-sec">
        <div className="cal-wrap">
          <div className="cal-rule">
            <h2 className="cal-h2">Qu&apos;est-ce que l&apos;EMEBI ?</h2>
            <p className="cal-p">
              L&apos;<strong>EMEBI</strong>{" "}est l&apos;enquête mensuelle statistique sur les échanges de biens
              intra-Union européenne. Elle recense, mois par mois, les marchandises qui entrent en France depuis un
              autre État membre (<strong>introductions</strong>) et celles qui en sortent vers un autre État membre
              (<strong>expéditions</strong>). C&apos;est la forme française de l&apos;<strong>Intrastat</strong>{" "}
              européen.
            </p>
            <p className="cal-p">
              Elle est collectée par les douanes et sert à établir les statistiques du commerce extérieur de la
              France. À ce titre, c&apos;est une enquête statistique obligatoire : ne pas répondre expose à une
              amende.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">De la DEB à l&apos;EMEBI : ce qui a changé en 2022</h2>
            <p className="cal-p">
              Jusqu&apos;en 2021, les entreprises déposaient une <strong>DEB</strong>{" "}(déclaration d&apos;échanges
              de biens) qui réunissait deux volets. Depuis le mois de janvier 2022, ils sont séparés :
            </p>
            <ul className="cal-p">
              <li>
                le volet statistique de la DEB est devenu l&apos;<strong>EMEBI</strong>, qui ne concerne plus que
                les entreprises d&apos;un échantillon ;
              </li>
              <li>
                le volet fiscal de la DEB est devenu l&apos;<strong>état récapitulatif TVA</strong>, que toute
                entreprise qui livre des biens dans l&apos;UE doit déposer spontanément.
              </li>
            </ul>
            <p className="cal-p">
              Le service en ligne des douanes porte toujours le nom de DEB :{" "}
              <a href={DEBWEB2} {...ext}>
                Échanges intra-UE de biens (DEBWEB2, ex-DEB)
              </a>
              . Les deux déclarations s&apos;y déposent.
            </p>
          </div>

          <h2 className="cal-h2">EMEBI ou état récapitulatif TVA : les différences</h2>
          <div className="cal-table-wrap">
            <table className="cal-table cal-table-stack">
              <caption className="cal-caption">Comparaison de l&apos;EMEBI et de l&apos;état récapitulatif TVA</caption>
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">EMEBI</th>
                  <th scope="col">État récapitulatif TVA</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(({ label, emebi, tva }) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td data-label="EMEBI">{emebi}</td>
                    <td data-label="État récapitulatif TVA">{tva}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Qui doit répondre à l&apos;EMEBI ?</h2>
            <p className="cal-p">
              Il n&apos;y a plus de seuil de chiffre d&apos;affaires comme pour l&apos;ancienne DEB. Chaque année,
              les douanes sélectionnent un <strong>échantillon</strong>{" "}d&apos;entreprises et leur envoient en
              décembre une <strong>lettre-avis</strong>{" "}
              par courrier : seules ces entreprises doivent répondre, chaque mois de l&apos;année suivante.
            </p>
            <p className="cal-p">
              L&apos;échantillon est actualisé en cours d&apos;année : une entreprise dont les échanges intra-UE
              augmentent peut recevoir une lettre-avis lui demandant de répondre à partir d&apos;un mois donné. Une
              fois dans l&apos;échantillon, la réponse est due <strong>même les mois sans aucun échange</strong>{" "}
              (« mois sans réponse statistique »).
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Introduction et expédition : deux réponses distinctes</h2>
            <p className="cal-p">
              Une réponse à l&apos;EMEBI ne porte que sur un seul flux. Une entreprise interrogée à la fois sur ses
              achats et sur ses ventes intra-UE dépose donc <strong>deux réponses par mois</strong>{" "}: une pour les
              introductions (régimes 11 et 19), une pour les expéditions (régimes 21 et 29).
            </p>
          </div>

          <h2 className="cal-h2">Les données à déclarer</h2>
          <p className="cal-p">
            Les factures du mois sont regroupées en lignes : toutes celles qui partagent la même nomenclature, le
            même pays, le même régime, le même mode de transport (et, à l&apos;expédition, le même client) forment
            une seule ligne. Chaque ligne comporte :
          </p>
          <div className="cal-table-wrap">
            <table className="cal-table">
              <caption className="cal-caption">Données d&apos;une ligne de réponse à l&apos;EMEBI</caption>
              <tbody>
                {data.map(([name, desc]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cal-rule">
            <p className="cal-p">
              La difficulté tient surtout à la <strong>nomenclature NC8</strong>{" "}: les factures fournisseurs ne
              l&apos;indiquent pas toujours, et un mauvais code fausse toute la ligne. C&apos;est l&apos;un des points
              que nous contrôlons systématiquement.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Quel mois déclarer ?</h2>
            <p className="cal-p">
              Une opération se déclare au titre du mois où la TVA devient exigible. Pour un achat intra-UE, c&apos;est
              en règle générale le mois de la facture, si elle est émise avant le 15 du mois qui suit la livraison ;
              sinon, le mois où tombe ce 15. Une facture émise tardivement se rattache donc souvent au mois suivant
              celui de la livraison.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Comment et quand déposer ?</h2>
            <p className="cal-p">
              Le dépôt se fait sur le service en ligne DEBWEB2, avec le compte de l&apos;entreprise sur
              douane.gouv.fr, soit par <strong>saisie manuelle</strong>{" "}
              des lignes (mode DTI), soit par <strong>dépôt de fichier</strong>{" "}
              (mode DTI+, sur habilitation du centre de collecte), plus adapté aux gros volumes.
            </p>
            <p className="cal-p">
              La date limite est le <strong>10e jour ouvrable du mois suivant</strong>{" "}: toutes les dates sont dans
              notre <Link href="/calendrier-emebi">calendrier DEB / EMEBI 2027</Link>. Seul l&apos;enregistrement
              définitif compte, pas une déclaration simplement stockée.
            </p>
            <p className="cal-p">
              Des mois oubliés ou une réponse erronée ? Voyez comment se passe une{" "}
              <Link href="/regularisation-emebi">régularisation EMEBI</Link>. Pour les sanctions et les autres
              questions courantes, consultez notre <Link href="/faq">FAQ EMEBI</Link>.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Externaliser votre EMEBI avec Intrastar</h2>
            <p className="cal-p">
              Entre la recherche des codes NC8, le calcul des masses, le regroupement des factures et le dépôt dans
              les délais, l&apos;EMEBI prend vite plusieurs heures par mois. Avec Intrastar, vous nous envoyez vos
              factures, nous établissons et déposons votre EMEBI et votre état récapitulatif TVA, en tant que tiers
              déclarant mandaté.
            </p>
            <p className="cal-note">
              Sources :{" "}
              <a href={NOTICE} {...ext}>
                notice EMEBI 2026 des douanes
              </a>{" "}
              et page{" "}
              <a href={DEMARCHE} {...ext}>
                Répondre à l&apos;enquête EMEBI
              </a>{" "}
              sur douane.gouv.fr.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Questions fréquentes sur l&apos;EMEBI et la DEB</h2>
            {faq.map(({ q, a }) => (
              <div key={q}>
                <h3 className="cal-h3">{q}</h3>
                <p className="cal-p">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Confiez-nous votre EMEBI"
        sub="Envoyez-nous vos factures, nous nous occupons de la déclaration chaque mois. Devis gratuit sous 48 heures."
        buttonLabel="Demander un devis gratuit"
        href="/devis"
      />
    </>
  );
}
