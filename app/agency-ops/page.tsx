import type { Metadata } from "next";
import WorkflowPilot from "../components/pilot/WorkflowPilot";

export const metadata: Metadata = {
  title: "Digital Agency Operations Automation | Prompt & Ship",
  description: "A fixed-price pilot to automate one weekly client delivery and profitability report from the tools you already use.",
  robots: { index: false, follow: false },
  openGraph: { title: "Digital Agency Operations Automation | Prompt & Ship", description: "One verified weekly agency operations report. Fixed-price implementation.", url: "https://promptandship.com/agency-ops" },
};

export default function AgencyOpsPage() {
  return <WorkflowPilot variant="agency-ops" />;
}
