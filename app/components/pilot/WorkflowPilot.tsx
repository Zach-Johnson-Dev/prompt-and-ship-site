import Image from "next/image";
import Link from "next/link";
import PilotQualification from "./PilotQualification";
import { pilotVariants, type PilotVariant } from "./variants";
import styles from "./pilot.module.css";

export default function WorkflowPilot({ variant }: { variant: PilotVariant }) {
  const copy = pilotVariants[variant];
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" aria-label="Prompt & Ship home"><Image src="/logo.svg" alt="Prompt & Ship" width={180} height={48} priority /></Link>
        <a href="#workflow" className={styles.headerLink}>See if we can help <span aria-hidden="true">↗</span></a>
      </header>
      <main id="main" className={styles.main}>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>{copy.segment}</p>
            <h1>{copy.title}</h1>
            <p className={styles.subtitle}>{copy.subtitle}</p>
            <p className={styles.bodyText}>{copy.pain}</p>
            <a href="#workflow" className={styles.primaryButton} data-pilot-event="pilot_cta_clicked" data-pilot-variant={variant}>Show me a workflow I could automate</a>
            <p className={styles.assurance}>Fixed-price implementation. Keep the tools you already know.</p>
          </div>
          <figure className={styles.report} aria-labelledby="report-title">
            <div className={styles.reportHeader}>
              <div><p className={styles.reportMeta}>Illustrative report · synthetic data</p><h2 id="report-title">{copy.exampleName}</h2></div>
              <div className={styles.reportBadge}>Sample</div>
            </div>
            <div className={styles.sources} aria-label="Example source systems">
              {copy.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
            <dl className={styles.reportRows}>
              {copy.exampleRows.map((row) => (
                <div key={row.label}><dt>{row.label}</dt><dd><strong>{row.value}</strong><span className={row.status === "Reconciled" ? styles.good : styles.warn}>{row.status}</span></dd></div>
              ))}
            </dl>
            <div className={styles.exception}><strong>Needs a human review</strong><p>{copy.exampleException}</p></div>
            <figcaption>This is a mockup, not a client result. We verify the actual metrics and acceptance criteria with you.</figcaption>
          </figure>
        </section>

        <section className={styles.section} aria-labelledby="pilot-heading">
          <div className={styles.sectionLabel}>The pilot</div>
          <div>
            <h2 id="pilot-heading">One workflow. A clear definition of done.</h2>
            <p className={styles.bodyText}>We agree on the exact report, source systems, cadence and accuracy checks before any build work begins.</p>
            <ol className={styles.steps}>
              {copy.workflows.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
            </ol>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pricing-heading">
          <div className={styles.sectionLabel}>Pricing</div>
          <div>
            <h2 id="pricing-heading">Pay for the workflow, not the hours.</h2>
            <div className={styles.priceGrid}>
              <div><span>Implementation pilot</span><strong>$2,400</strong><p>50% upfront, 50% after agreed acceptance checks pass.</p></div>
              <div><span>Ongoing operation</span><strong>$400<span>/mo</span></strong><p>Operate, monitor and maintain the agreed workflow.</p></div>
            </div>
            <p className={styles.assurance}>Proposed pilot prices, subject to written scope and access. We confirm any provider costs and exclusions before work starts. Target delivery within two weeks after scope and required access are ready. New workflows are quoted separately.</p>
          </div>
        </section>

        <section id="workflow" className={styles.section} aria-labelledby="workflow-heading">
          <div className={styles.sectionLabel}>Start here</div>
          <div>
            <h2 id="workflow-heading">Show me a workflow I could automate.</h2>
            <p className={styles.bodyText}>Bring one recurring task to a free discovery call. We&apos;ll discuss whether automating it makes sense and what it would take to verify success.</p>
            <PilotQualification variant={variant} />
          </div>
        </section>
      </main>
      <footer className={styles.footer}><Link href="/">Prompt &amp; Ship</Link><p>From prompt to production.</p></footer>
    </div>
  );
}
