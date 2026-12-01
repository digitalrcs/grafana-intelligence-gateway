---
title: 'Troubleshooting'
description: 'Diagnose connection, evidence, budget, timeout, and image-policy problems.'
sidebar_position: 9
---

Keep `{{data}}` in a prompt to send query evidence. Other variables are `{{timeRange}}`, `{{panelTitle}}`, `{{panelId}}`, `{{skills}}`, and `{{sourcePanel}}`. The preview substitutes placeholders for live query values. Treat field names, labels, logs and uploaded text as untrusted evidence.

**Maximum output tokens** is a hard request cap, including hidden reasoning on many models. **Requested answer max tokens (soft)** is only a visible-answer length instruction. The provider-default option omits the panel cap but does not bypass administrator/provider limits. Local reasoning models may need both panel and backend caps increased to produce a visible answer. Align panel and backend timeouts; the shortest provider/proxy deadline still wins. Copilot Direct Line owns its generation policy; the optional Grafana LLM app has its own upstream limits. Responses are buffered, not streamed.

| Symptom                    | Check                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| No AI instance/models      | Install the companion, configure an instance, Save & test, and check its approved model list.                             |
| No query data              | Check Queries → Dashboard → Source panel and the active time range. AI connection selection does not supply measurements. |
| Baseline setup error       | Check different reference IDs, nonempty results and sufficient character budget for both datasets.                        |
| No calculated comparison   | Use gauge semantics and statistics; match unique field names, labels and units.                                           |
| Out-of-date assessment     | Select Analyze latest data, or keep asking about the clearly labeled original snapshot.                                   |
| No visible answer          | Check both output caps; reasoning may exhaust the budget before the final answer.                                         |
| Timeout                    | Reduce context or align panel/backend/provider timeouts.                                                                  |
| Images rejected            | Check companion version, enabled vision policy, approved vision model and image limits.                                   |
| Old interface after update | Restart Grafana after replacing the plugin and reload the browser page.                                                   |

If these checks do not resolve the problem, [report an issue](https://github.com/digitalrcs/grafana-intelligence-gateway/issues) with Grafana and plugin versions, browser details, and a sanitized reproducer. Omit credentials, customer records, and sensitive dashboard content.
