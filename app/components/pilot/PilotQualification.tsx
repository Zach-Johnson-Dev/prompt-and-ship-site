"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { pilotVariants, type PilotVariant } from "./variants";
import styles from "./pilot.module.css";

const BOOKING_URL = "https://calendly.com/zach-zachjohnson/free-discovery-call";

function bookingHref(variant: PilotVariant, search = "") {
  const incoming = new URLSearchParams(search);
  const params = new URLSearchParams({
    utm_source: "promptandship",
    utm_medium: "website",
    utm_campaign: "workflow-pilot",
    utm_content: variant,
  });
  // Keep attribution comparable, not identifying: only campaign values from the proposed test.
  const sources = ["linkedin", "youtube", "promptandship"];
  const media = ["organic", "organic_social", "paid", "paid_social", "video", "website", "outreach"];
  const source = incoming.get("utm_source")?.toLowerCase();
  const medium = incoming.get("utm_medium")?.toLowerCase();
  if (source && sources.includes(source)) params.set("utm_source", source);
  if (medium && media.includes(medium)) params.set("utm_medium", medium);
  return BOOKING_URL + "?" + params.toString();
}

export default function PilotQualification({ variant }: { variant: PilotVariant }) {
  const copy = pilotVariants[variant];
  const [href, setHref] = useState(bookingHref(variant));
  const [brief, setBrief] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    setHref(bookingHref(variant, window.location.search));
  }, [variant]);

  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // No name attributes: a browser without hydration cannot serialize the answers into a GET URL.
    const field = (id: string) => (event.currentTarget.elements.namedItem(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value ?? "";
    setBrief([
      "Prompt & Ship discovery brief",
      "Pilot: " + variant,
      "Role: " + field("pilot-role"),
      "Tools: " + field("pilot-tools"),
      "Recurring manual task: " + field("pilot-task"),
      "Estimated weekly time: " + field("pilot-hours"),
    ].join("\n"));
    setCopyStatus("");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("Brief copied. Bring it to your discovery call.");
    } catch {
      setCopyStatus("Copy the brief manually from the text box below.");
    }
  }

  return (
    <div className={styles.formCard}>
      <form onSubmit={prepareBrief} aria-describedby="pilot-privacy">
        <div className={styles.formGrid}>
          <label htmlFor="pilot-role">Your role
            <select id="pilot-role" required defaultValue="">
              <option value="" disabled>Choose your role</option>
              <option>Owner / founder</option><option>Operations leader</option>
              <option>Manager / team lead</option><option>Other</option>
            </select>
          </label>
          <label htmlFor="pilot-hours">Hours spent per week
            <select id="pilot-hours" required defaultValue="">
              <option value="" disabled>Choose a range</option>
              <option>Less than 2 hours</option><option>2–5 hours</option>
              <option>6–10 hours</option><option>11+ hours</option><option>Not sure yet</option>
            </select>
          </label>
          <label htmlFor="pilot-tools" className={styles.fullField}>Tools involved
            <input id="pilot-tools" placeholder={copy.toolHint} maxLength={180} required />
          </label>
          <label htmlFor="pilot-task" className={styles.fullField}>What task would you automate?
            <textarea id="pilot-task" rows={3} maxLength={500} required placeholder={copy.taskHint} />
          </label>
        </div>
        <p id="pilot-privacy" className={styles.privacy}>Keep it general; do not enter names, client records, credentials or other sensitive information. These answers stay in this page until you copy them; booking is a separate step.</p>
        <button className={styles.primaryButton} type="submit" data-pilot-event="pilot_brief_prepared" data-pilot-variant={variant}>Prepare my workflow brief</button>
      </form>
      {brief && (
        <div className={styles.brief} aria-live="polite">
          <label htmlFor="pilot-brief">Your brief is ready</label>
          <textarea id="pilot-brief" readOnly rows={7} value={brief} />
          <button type="button" className={styles.secondaryButton} onClick={copyBrief}>Copy brief</button>
          <p role="status" className={styles.privacy}>{copyStatus}</p>
        </div>
      )}
      <div className={styles.booking}>
        <a href={href} className={styles.primaryButton} data-pilot-event="pilot_booking_clicked" data-pilot-variant={variant}>Book a free discovery call</a>
        <p className={styles.privacy}>Opens our existing Calendly booking page. Share your brief at the call if you like; the form above does not send it.</p>
      </div>
    </div>
  );
}
