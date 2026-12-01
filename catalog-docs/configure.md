---
title: 'Configure your first assessment'
description: 'Connect the secure AI data source, select query evidence, and run an assessment.'
sidebar_position: 2
---

This guide covers the public edition. Image input is limited to PNG/JPEG uploads; dashboard and selected-panel capture are not included.

Before you begin, use Grafana 11.6 or later and a configured Intelligence Gateway Secure AI companion. The public panel requires companion 1.1.0 or later; use the security-fixed companion 1.1.2 or later. The optional Grafana LLM app has separate requirements.

## Connect and analyze

1. In **Connections → Data sources**, create an **Intelligence Gateway Secure AI** instance. Configure the provider, server-reachable endpoint, credentials if required, approved model and administrator limits. Select **Save & test**.
2. Add an Intelligence Gateway panel. Open **1. Connect AI**, select that instance, and choose an approved model using **Load models securely**.
3. In the **Queries** tab, select **Dashboard → Source panel** to reuse an existing panel’s results. Alternatively, configure this panel’s own queries. This supplies measurements; the Secure AI connection supplies the model.
4. In **3. Analysis task**, choose a preset. Optionally add team definitions, thresholds or runbook instructions under **Skills / additional context**.
5. Return to the panel and select **Analyze**. Review the answer and expand **Evidence** to inspect its inputs. Expand **Ask a follow-up** or **Share assessment** to continue or export.

No AI instance or model is preselected. Configure a real provider before analysis; the Analyze button remains disabled until you select an instance and a model or Copilot agent alias.

## Find the settings

| Section                            | What to configure                                                                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Connect AI**                  | Setup checklist, Secure AI data source and model. Credentials stay in the companion’s encrypted configuration.                                                      |
| **2. Choose evidence**             | Source label, empty-data behavior, image controls, sample statistics, numeric semantics and optional baseline query IDs. The source label does not connect a query. |
| **3. Analysis task**               | Preset, team context, manual/automatic analysis and debounce. Start with manual analysis.                                                                           |
| **4. Results and sharing**         | Evidence details, follow-ups, assessment title and description. Export controls are available after a successful assessment.                                        |
| **5. Advanced prompts and limits** | System/user prompts, preview, row/character limits, temperature, output budget, requested visible-answer length and timeout.                                        |
| **6. Appearance**                  | Background, text color, font size, padding and alignment.                                                                                                           |

Existing saved prompts and settings are preserved. **Custom instructions** remains the default task. Other presets add instructions to your configured prompts rather than replacing them.
