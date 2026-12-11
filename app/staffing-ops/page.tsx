import type { Metadata } from "next";
import WorkflowPilot from "../components/pilot/WorkflowPilot";

export const metadata: Metadata = {
  title: "Staffing Operations Automation | Prompt & Ship",
  description: "A fixed-price pilot to automate one weekly staffing operations report from the ATS and spreadsheets you already use.",
  robots: { index: false, follow: false },
  openGraph: { title: "Staffing Operations Automation | Prompt & Ship", description: "One verified weekly staffing report. Fixed-price implementation.", url: "https://promptandship.com/staffing-ops" },
};

export default function StaffingOpsPage() {
  return <WorkflowPilot variant="staffing-ops" />;
}
