import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
// Mêmes styles de contenu que le calendrier (texte, encadrés, tableau).
import "../calendrier-emebi/calendrier.css";

export const metadata: Metadata = pageMetadata({
  title: "Régularisation EMEBI / DEB : on rattrape vos mois et années en retard",
  description:
    "Mois ou années EMEBI (ex-DEB) non déclarés, réponses erronées ? Intrastar s'occupe de toute la régularisation des périodes antérieures : reconstitution, dépôt, corrections. Devis gratuit sous 48 h.",
  path: "/regularisation-emebi",
});

// Règles établies d'après la notice EMEBI des douanes (version du 19 décembre 2025), sections 7 et 8.
const corrections = [
  { data: "Valeur", criterion: "Variation de moins de 8 000 € par ligne", due: "Non" },
  { data: "Valeur", criterion: "Variation de plus de 8 000 € par ligne", due: "Oui" },
  { data: "Autre donnée (nomenclature, pays, poids…)", criterion: "Valeur de la ligne inférieure à 16 000 €", due: "Non" },
  { data: "Autre donnée (nomenclature, pays, poids…)", criterion: "Valeur de la ligne supérieure à 16 000 €", due: "Oui" },
];

const faq = [
  {
    q: "J'ai oublié de déposer plusieurs mois d'EMEBI : que faire ?",
    a: "Il faut déposer une réponse pour chaque mois manquant, le plus tôt possible : tout mouvement de marchandises non déclaré dans les délais doit faire l'objet d'une réponse complémentaire. Régulariser spontanément avant une mise en demeure limite le risque d'amende.",
  },
  {
    q: "Jusqu'à quand peut-on corriger une réponse à l'EMEBI ?",
    a: "Le service en ligne permet de modifier ou de supprimer les réponses de l'année en cours et des deux années précédentes : en 2026, les années 2026, 2025 et 2024. Les corrections doivent être signalées jusqu'au 31 décembre de la deuxième année suivant la réponse concernée.",
  },
  {
    q: "Toute erreur doit-elle être corrigée ?",
    a: "Non. Une correction est obligatoire si l'erreur fait varier la valeur d'une ligne de plus de 8 000 €, ou si elle porte sur une autre donnée (nomenclature, pays, poids…) d'une ligne dont la valeur dépasse 16 000 €. En dessous, la correction n'est pas exigée.",
  },
  {
    q: "Un avoir ou une remise doit-il être déclaré dans l'EMEBI ?",
    a: "Non. Les régularisations commerciales (rabais, remises, ristournes, avoirs après refus de marchandise, révisions de prix) ne sont pas prises en compte par l'EMEBI quand elles ne sont pas connues au moment de la réponse. Elles sont en revanche déclarées dans l'état récapitulatif TVA, avec un régime de régularisation dédié.",
  },
  {
    q: "Quelles sanctions pour des mois non déclarés ?",
    a: "Après des rappels et une mise en demeure restés sans réponse, une amende de 75 à 150 € peut être appliquée par mois non déclaré, portée à 2 250 € en cas de récidive. Une omission ou une inexactitude peut aussi être sanctionnée.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${site.url}/regularisation-emebi#service`,
      name: "Régularisation EMEBI (ex-DEB) des périodes précédentes",
      serviceType: "Régularisation et correction de déclarations EMEBI",
      provider: { "@id": `${site.url}/#organization` },
      areaServed: { "@type": "Country", name: "France" },
      url: `${site.url}/regularisation-emebi`,
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/regularisation-emebi#faq`,
      inLanguage: "fr-FR",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function RegularisationEmebi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Régularisation EMEBI"
        breadcrumb={{ name: "Régularisation EMEBI", path: "/regularisation-emebi" }}
        title="Vos régularisations EMEBI et DEB, on s'en occupe"
        sub="Des mois, voire des années, jamais déclarés ? Des déclarations à corriger ? Envoyez-nous vos factures : nous rattrapons tout le retard et vous remettons en conformité, sans que vous ayez à y passer vos soirées."
      />

      <section className="cal-sec">
        <div className="cal-wrap">
          <div className="cal-rule">
            <h2 className="cal-h2">Rattrapage des mois et années antérieurs : on prend tout en charge</h2>
            <p className="cal-p">
              Changement de comptable, salarié parti, lettre-avis des douanes restée dans un tiroir… Le retard
              s&apos;accumule vite et la régul fait peur : des centaines de factures à reprendre, des codes NC8 à
              retrouver, un portail douanier peu intuitif.
            </p>
            <p className="cal-p">
              <strong>Vous n&apos;avez rien à faire d&apos;autre que nous transmettre vos factures.</strong>{" "}Nous
              reconstituons chaque période, déposons les déclarations manquantes et corrigeons celles qui doivent
              l&apos;être, mois après mois, jusqu&apos;à ce que votre dossier soit à jour.
            </p>
            <ul className="cal-p">
              <li>
                <strong>Mois et années antérieurs non déclarés</strong>, jusqu&apos;à deux ans en arrière ;
              </li>
              <li>
                <strong>Déclarations erronées</strong> : nomenclature, valeurs, poids, pays, régime ;
              </li>
              <li>
                <strong>Gros volumes</strong> : plusieurs centaines de lignes de factures par mois, y compris en PDF
                ou en scans ;
              </li>
              <li>
                <strong>État récapitulatif TVA</strong>{" "}régularisé en cohérence avec l&apos;EMEBI.
              </li>
            </ul>
            <p className="cal-note">
              Régulariser de vous-même, avant une mise en demeure, limite fortement le risque d&apos;amende.{" "}
              <Link href="/devis">Demandez votre devis gratuit</Link> : réponse sous 48 h.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Quand faut-il régulariser son EMEBI ?</h2>
            <p className="cal-p">
              Une régularisation (ou « régul ») est nécessaire dans trois situations :
            </p>
            <ul className="cal-p">
              <li>
                <strong>des mois n&apos;ont pas été déclarés</strong> : changement de comptable, départ d&apos;un
                salarié, lettre-avis des douanes passée inaperçue… ;
              </li>
              <li>
                <strong>une réponse déposée contient des erreurs</strong> : nomenclature NC8, valeur, poids, pays
                d&apos;origine ou de provenance, régime ;
              </li>
              <li>
                <strong>une opération a été déclarée à tort</strong> : vente locale, importation hors UE, flux déclaré
                deux fois ou sous le mauvais numéro de TVA.
              </li>
            </ul>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Déclarer les périodes précédentes non déposées</h2>
            <p className="cal-p">
              Tout mouvement de marchandises non déclaré dans les délais doit faire l&apos;objet d&apos;une{" "}
              <strong>réponse complémentaire</strong>. Concrètement, il faut reconstituer chaque mois manquant à partir
              des factures d&apos;achat ou de vente, puis déposer une réponse par mois sur le service en ligne{" "}
              <a href="https://www.douane.gouv.fr/services-en-ligne/echanges-intra-ue-de-biens-debweb2-ex-deb" target="_blank" rel="noopener noreferrer">
                DEBWEB2 de douane.gouv.fr
              </a>
              .
            </p>
            <p className="cal-p">
              Le service en ligne accepte les réponses de <strong>l&apos;année en cours et des deux années
              précédentes</strong> : en 2026, vous pouvez encore déposer, modifier ou supprimer des réponses portant
              sur 2026, 2025 et 2024.
            </p>
            <p className="cal-note">
              Mieux vaut régulariser spontanément : l&apos;amende (75 à 150 € par mois, 2 250 € en récidive)
              n&apos;intervient qu&apos;après des rappels et une mise en demeure restés sans réponse.
            </p>
          </div>

          <h2 className="cal-h2">Corriger une réponse déjà déposée : les seuils</h2>
          <p className="cal-p">
            Toutes les erreurs n&apos;imposent pas une correction. La{" "}
            <a href="https://www.douane.gouv.fr/fiche/reglementation-sur-la-reponse-lenquete-mensuelle-statistique-sur-les-echanges-de-biens-intra" target="_blank" rel="noopener noreferrer">
              réglementation EMEBI des douanes
            </a>{" "}
            fixe des seuils par ligne :
          </p>
          <div className="cal-table-wrap">
            <table className="cal-table">
              <caption className="cal-caption">Obligation de correction d&apos;une réponse à l&apos;EMEBI</caption>
              <thead>
                <tr>
                  <th scope="col">Donnée erronée</th>
                  <th scope="col">Critère</th>
                  <th scope="col">Correction obligatoire</th>
                </tr>
              </thead>
              <tbody>
                {corrections.map(({ data, criterion, due }) => (
                  <tr key={criterion}>
                    <th scope="row">{data}</th>
                    <td>{criterion}</td>
                    <td>{due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cal-rule">
            <p className="cal-p">
              Les corrections se signalent jusqu&apos;au <strong>31 décembre de la deuxième année</strong>{" "}
              suivant
              la réponse concernée. Certaines erreurs ne se corrigent pas : une erreur d&apos;année, de numéro de TVA
              du déclarant ou un flux déclaré à tort imposent de <strong>supprimer</strong> les lignes concernées, puis
              de déposer une nouvelle réponse si nécessaire.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Avoirs, remises, ristournes : régularisations commerciales</h2>
            <p className="cal-p">
              Un avoir ou une remise accordés après coup ne sont pas une erreur de déclaration. L&apos;EMEBI ne les
              prend pas en compte s&apos;ils n&apos;étaient pas connus au moment de la réponse. Ils se déclarent en
              revanche dans l&apos;<strong>état récapitulatif TVA</strong>, avec un régime de régularisation propre
              (minoration ou majoration de valeur).
            </p>
            <p className="cal-p">
              À l&apos;inverse, une erreur de prix unitaire sur la facture d&apos;origine relève bien de la correction
              de l&apos;EMEBI.
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Comment Intrastar prend en charge votre régul</h2>
            <ul className="cal-p">
              <li>
                <strong>Diagnostic</strong> : nous faisons le point sur les périodes manquantes et les réponses à
                reprendre.
              </li>
              <li>
                <strong>Reconstitution</strong> : à partir de vos factures, nous établissons les lignes de chaque
                mois (nomenclature, valeur, poids, pays, régime).
              </li>
              <li>
                <strong>Dépôt et corrections</strong> : nous déposons les réponses complémentaires et corrigeons ou
                supprimons les lignes erronées en ligne.
              </li>
              <li>
                <strong>Suivi</strong> : nous pouvons ensuite prendre en charge vos déclarations chaque mois pour que
                la situation ne se reproduise pas.
              </li>
            </ul>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">Questions fréquentes sur la régularisation</h2>
            {faq.map(({ q, a }) => (
              <div key={q}>
                <h3 className="cal-h3">{q}</h3>
                <p className="cal-p">{a}</p>
              </div>
            ))}
            <p className="cal-p">
              Voir aussi notre <Link href="/calendrier-emebi">calendrier EMEBI</Link> et notre{" "}
              <Link href="/faq">FAQ EMEBI</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Du retard sur vos déclarations EMEBI ?"
        sub="Dites-nous combien de mois sont concernés : nous vous envoyons un devis gratuit sous 48 heures et nous nous occupons de tout."
        buttonLabel="Demander un devis gratuit"
        href="/devis"
      />
    </>
  );
}
