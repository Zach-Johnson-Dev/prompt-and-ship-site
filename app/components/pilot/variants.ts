export const pilotVariants = {
  "staffing-ops": {
    segment: "For staffing agency owners & operators",
    title: "Get your Monday back.",
    subtitle: "One reliable staffing operations report, generated from the tools you already use.",
    pain: "Still pulling placements, open jobs and activity from different systems before your weekly meeting? We build the specific reporting workflow you want to retire.",
    tools: ["ATS export", "Recruiter activity", "Spreadsheet"],
    exampleName: "Weekly pipeline report",
    exampleRows: [
      { label: "Open job orders", value: "24", status: "Reconciled" },
      { label: "Candidate submissions", value: "61", status: "Reconciled" },
      { label: "Interviews scheduled", value: "18", status: "Reconciled" },
      { label: "Placements", value: "7", status: "Review 1 discrepancy" },
    ],
    exampleException: "One placement is marked closed in the ATS but missing its start date in the export. Review before distribution.",
    workflows: [
      "Match the agreed metrics to your ATS and other approved exports.",
      "Flag missing, duplicate or inconsistent records for a person to review.",
      "Deliver a predictable weekly view of the pipeline without changing your recruiting process.",
    ],
    toolHint: "e.g. Bullhorn, Google Sheets, Excel",
    taskHint: "e.g. Compile weekly pipeline metrics and flag mismatches",
  },
  "agency-ops": {
    segment: "For digital marketing agency owners & operators",
    title: "Get your reporting day back.",
    subtitle: "One reliable client delivery and profitability report, generated from the tools you already use.",
    pain: "Still pulling delivery hours, project status and campaign data from different systems before client meetings? We build the specific reporting workflow you want to retire.",
    tools: ["Project tracker", "Time tracking", "Campaign data"],
    exampleName: "Weekly client delivery & contribution",
    exampleRows: [
      { label: "Client A · scoped fees", value: "$2,000", status: "This week" },
      { label: "Client A · delivery costs", value: "$1,200", status: "20 hrs × $50 + $200 expenses" },
      { label: "Client A · contribution", value: "$800", status: "40% before overhead" },
      { label: "Client B · contribution", value: "Pending", status: "Review missing fee" },
    ],
    exampleException: "Client B has $900 in labor costs but no confirmed fee for the week. Hold its contribution calculation for review rather than treating the missing fee as zero.",
    workflows: [
      "Match the agreed metrics across your project tracker, timesheets and approved campaign data.",
      "Flag missing, duplicate or inconsistent records for a person to review.",
      "Deliver a predictable weekly picture of client delivery and margins without replacing your reporting tools.",
    ],
    toolHint: "e.g. Asana, Harvest, Google Ads, Sheets",
    taskHint: "e.g. Reconcile time logs, campaign metrics and client budgets",
  },
} as const;

export type PilotVariant = keyof typeof pilotVariants;
