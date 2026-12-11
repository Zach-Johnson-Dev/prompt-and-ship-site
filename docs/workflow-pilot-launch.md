# Prompt & Ship: matched pilot landing pages
Review candidate, not published to production. Do not merge or deploy to production until approved.

## Routes and allocation
- A: /staffing-ops — staffing agency operators, weekly pipeline report
- B: /agency-ops — digital marketing agency operators, weekly client-delivery/profitability report
- Shared layout, CTA, four qualification fields and commercial terms: proposed $2,400 implementation (50% before build, 50% on acceptance) + $400/month subject to negotiated scope, access, and approved provider costs. Two weeks is a target after scope/access readiness, not a guarantee.
- No-index during pilot; pages are not linked from the existing homepage.
- Synthetic report figures are illustrations, not client outcomes.

## Acquisition and tracking
Use equal populations, similar seniority/company size, same outreach cadence and test dates. Sample campaign links (not yet live):
- https://promptandship.com/staffing-ops?utm_source=linkedin&utm_medium=organic_social&utm_campaign=workflow-pilot&utm_content=staffing-ops
- https://promptandship.com/agency-ops?utm_source=linkedin&utm_medium=organic_social&utm_campaign=workflow-pilot&utm_content=agency-ops

Use the same parameters with utm_source=youtube and utm_medium=video for the video campaign. The existing Calendly discovery call is the booking destination; each booking link forwards allowed channel/medium values and enforces the page-specific variant. Arbitrary query params and qualification data are never appended. Confirm booking attribution availability in the existing Calendly account before claiming conversion visibility.

Qualification is private and client-side: role, tools, manual task and estimated hours/week produce a brief the visitor can copy to bring to the call. It does not submit or store leads. No new tracker, cookies, analytics account, third-party form or paid service. Elements carry data-pilot-event and data-pilot-variant hooks for a future approved measurement integration; hooks are not telemetry. Track unique targeted accounts, substantive replies, qualified booked/held calls, signed paid pilots, and estimated delivery margin per variant manually at launch; do not count form clicks as paid outcomes. No outreach, booking, ads, or tracking account creation performed.

## Deployment preflight
The site uses Next.js static export on Render; main 6291b02 removed the failed AWS workflow, and production /version.json confirms that source revision. Static build emits agency-ops.html and staffing-ops.html. Verify extensionless URLs and caching on an existing Render preview or approved deployed site; if necessary use explicit .html campaign URLs or an approved route rewrite without modifying unrelated site routing. Do not enable paid infrastructure or consume unapproved spend to create a preview. Verify real booking availability and UTM attribution using an authorized synthetic booking test (not an actual customer). Recheck price and terms before publication. Do not deploy the existing dirty working tree or change legacy outreach automations.
