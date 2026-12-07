import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { calendar2026, calendar2027, formatDue, formatMonth, type Deadline } from "@/lib/emebi-calendar";
import "./calendrier.css";

export const metadata: Metadata = pageMetadata({
  title: "Calendrier DEB / EMEBI 2027 : dates limites de dépôt officielles",
  description:
    "Calendrier officiel 2027 de la DEB (EMEBI, Intrastat) et de l'état récapitulatif TVA : toutes les dates limites de dépôt, mois par mois, publiées par les douanes.",
  path: "/calendrier-emebi",
});

function CalendarTable({ rows, caption }: { rows: Deadline[]; caption: string }) {
  return (
    <div className="cal-table-wrap">
      <table className="cal-table">
        <caption className="cal-caption">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Mois de référence</th>
            <th scope="col">Date limite de dépôt</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ month, due }) => (
            <tr key={month}>
              <th scope="row">{formatMonth(month)}</th>
              <td>
                <time dateTime={due}>{formatDue(due)}</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CalendrierEmebi() {
  return (
    <>
      <PageHero
        breadcrumb={{ name: "Calendrier EMEBI", path: "/calendrier-emebi" }}
        eyebrow="Calendrier EMEBI"
        title="Calendrier EMEBI (ex-DEB) 2027 : les dates limites de dépôt"
        sub="Mois par mois, les dates limites officielles pour déposer votre EMEBI et votre état récapitulatif TVA sur douane.gouv.fr."
      />

      <section className="cal-sec">
        <div className="cal-wrap">
          <div className="cal-rule">
            <h2 className="cal-h2">La règle : le 10e jour ouvrable du mois suivant</h2>
            <p className="cal-p">
              La réponse à l&apos;EMEBI se dépose <strong>entre le 1er et le 10e jour ouvrable</strong>{" "}du mois qui suit
              le mois de référence. Les jours ouvrables vont du lundi au samedi, hors jours fériés : la date limite
              change donc chaque mois. Le dépôt n&apos;est pas possible avant le 1er du mois.
            </p>
            <p className="cal-p">
              Si vous faites partie de l&apos;échantillon, une réponse est due <strong>même sans aucun échange</strong>{" "}
              sur le mois : il faut alors déclarer un « mois sans réponse statistique ».
            </p>
          </div>

          <div className="cal-rule">
            <h2 className="cal-h2">DEB, EMEBI, Intrastat, état récapitulatif TVA : un seul calendrier</h2>
            <p className="cal-p">
              Depuis 2022, l&apos;ancienne <strong>DEB</strong>{" "}(déclaration d&apos;échanges de biens) est remplacée
              par deux obligations : l&apos;<strong>EMEBI</strong>, volet statistique (le nom français de
              l&apos;<strong>Intrastat</strong> européen), et l&apos;<strong>état récapitulatif TVA</strong>, volet
              fiscal. Les deux suivent exactement les mêmes dates limites : le calendrier ci-dessous vaut donc aussi
              bien pour votre « DEB » que pour votre déclaration Intrastat 2027. Pour le détail des obligations, lisez
              notre <Link href="/emebi">guide EMEBI (ex-DEB)</Link>.
            </p>
          </div>

          <h2 className="cal-h2">Calendrier EMEBI et DEB 2027</h2>
          <p className="cal-note">
            Dates officielles publiées par les douanes le 3 décembre 2026 :{" "}
            <a href="https://www.douane.gouv.fr/fiche/calendrier-des-reponses-lenquete-mensuelle-statistique-sur-les-echanges-de-biens-intra-ue" target="_blank" rel="noopener noreferrer">
              calendrier EMEBI
            </a>{" "}
            et{" "}
            <a href="https://www.douane.gouv.fr/fiche/calendrier-des-declarations-relatives-letat-recapitulatif-tva-et-aux-des" target="_blank" rel="noopener noreferrer">
              calendrier de l&apos;état récapitulatif TVA
            </a>{" "}
            sur douane.gouv.fr.
          </p>
          <CalendarTable rows={calendar2027} caption="Dates limites de dépôt de l'EMEBI en 2027" />

          <h2 className="cal-h2">Calendrier EMEBI et DEB 2026</h2>
          <p className="cal-note">Dates officielles de la notice EMEBI des douanes (version du 19 décembre 2025).</p>
          <CalendarTable rows={calendar2026} caption="Dates limites de dépôt de l'EMEBI en 2026" />

          <div className="cal-rule">
            <h2 className="cal-h2">Bon à savoir</h2>
            <p className="cal-p">
              Le dépôt se fait sur le service en ligne des douanes{" "}
              <a href="https://www.douane.gouv.fr/services-en-ligne/echanges-intra-ue-de-biens-debweb2-ex-deb" target="_blank" rel="noopener noreferrer">
                Échanges intra-UE de biens (DEBWEB2)
              </a>
              . Seule la date d&apos;<strong>enregistrement définitif</strong>{" "}de la réponse compte : une déclaration
              simplement stockée dans le service en ligne n&apos;est pas considérée comme déposée.
            </p>
            <p className="cal-p">
              Plusieurs dates limites tombent un samedi : anticipez votre dépôt pour éviter un oubli en fin de
              semaine. En cas de retard, des sanctions sont prévues — elles sont détaillées dans notre{" "}
              <Link href="/faq">FAQ EMEBI</Link>. Des mois ont été oubliés ? Voyez comment{" "}
              <Link href="/regularisation-emebi">régulariser votre EMEBI</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ne surveillez plus le calendrier"
        sub="Confiez-nous vos déclarations EMEBI et votre état récapitulatif TVA : nous les transmettons dans les délais, chaque mois."
        buttonLabel="Demander un devis gratuit"
        href="/devis"
      />
    </>
  );
}
