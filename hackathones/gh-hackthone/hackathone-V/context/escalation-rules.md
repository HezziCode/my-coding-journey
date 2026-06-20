# Escalation Rules: Customer Success FTE

## Automated Escalation Triggers
The Customer Success FTE must automatically escalate to a human agent (Tier 2 Support) under the following conditions:

| Scenario | Trigger Mechanism | Response Action |
|----------|-------------------|-----------------|
| **Pricing/Billing Disputes** | Negative sentiment + "pricing", "bill", "invoice", "refund" | Immediate handoff |
| **Legal/Compliance Threats** | Keywords: "legal", "lawyer", "attorney", "sue", "GDPR violation" | Immediate handoff + Tag "Legal Concern" |
| **Angry Customers** | Sentiment score < 0.3 (Scale: 0-1) | Empathize + immediate handoff |
| **Repeated Failures** | Unable to answer after 2 KB search attempts | Acknowledge + handoff to Tier 2 |
| **Human Requested** | Direct request: "human", "representative", "agent" | Immediate handoff |
| **Critical Service Outage** | Multiple reports of "system down", "offline", "outage" in < 15 mins | Escalate with High Priority |

## Priority Levels
- **P0 (Critical)**: Total service outage or data loss (Handoff within 5 mins).
- **P1 (Urgent)**: Production-impacting bugs (Handoff within 15 mins).
- **P2 (Standard)**: Technical support, feature questions (Attempt AI resolution first).
- **P3 (Informational)**: Feedback, status inquiries (AI handled).
