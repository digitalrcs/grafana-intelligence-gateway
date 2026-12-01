---
title: 'Panel options'
description: 'Reference for the connection, evidence, analysis, sharing, prompt, and appearance controls.'
sidebar_position: 4
---

Edit the panel to find these six sections. Save the dashboard to persist settings; assessment snapshots are temporary.

## Connect AI

| Option                | Type               | Default        | Purpose                                                 |
| --------------------- | ------------------ | -------------- | ------------------------------------------------------- |
| Start here            | Setup guide        | Not applicable | Explains the separate AI and query connections.         |
| Secure AI data source | Data source picker | Unset          | Selects a configured secure companion instance.         |
| Model                 | Model picker       | Unset          | Selects an administrator-approved model or agent alias. |

## Choose evidence

| Option                          | Type   | Default              | Purpose                                                                                            |
| ------------------------------- | ------ | -------------------- | -------------------------------------------------------------------------------------------------- |
| Calculate sample statistics     | Toggle | On                   | Computes facts from the retained query rows within the context limit.                              |
| Numeric metric meaning          | Select | Unknown / raw values | Chooses raw, gauge, or counter summaries.                                                          |
| Compare with a baseline         | Toggle | Off                  | Includes two supplied query groups; it does not fetch history.                                     |
| Current query reference ID      | Text   | `A`                  | Selects the current group when comparison is enabled.                                              |
| Baseline query reference ID     | Text   | `B`                  | Selects a different baseline group.                                                                |
| Source panel title or ID (hint) | Text   | Empty                | Adds a prompt label without connecting a query.                                                    |
| When no data arrives            | Select | Warn                 | Allows, warns, or blocks text analysis with no data. Images can support an images-only assessment. |
| Show image controls             | Toggle | On                   | Shows the image-preparation controls; server policy still applies.                                 |
| Include query data with images  | Toggle | On                   | Includes this panel's bounded query results with submitted images.                                 |

## Analysis task

| Option                      | Type      | Default             | Purpose                                                                                      |
| --------------------------- | --------- | ------------------- | -------------------------------------------------------------------------------------------- |
| Analysis task               | Select    | Custom instructions | Adds a preset to existing prompts, or uses the prompts unchanged.                            |
| Skills / additional context | Text area | Empty               | Supplies definitions, thresholds, runbooks, or response requirements.                        |
| Analyze automatically       | Toggle    | Off                 | Requests text analysis after evidence or prompt changes. Images require explicit submission. |
| Auto-analysis debounce (ms) | Number    | `1200`              | Delays automatic analysis; accepts 300 to 30000 milliseconds.                                |
| Show Analyze button         | Toggle    | On                  | Shows the manual analysis control.                                                           |

## Results and sharing

| Option                     | Type   | Default                 | Purpose                                                                                      |
| -------------------------- | ------ | ----------------------- | -------------------------------------------------------------------------------------------- |
| Show evidence details      | Toggle | On                      | Shows the submitted range, sources, rows, and evidence. Out-of-date warnings remain visible. |
| Enable snapshot follow-ups | Toggle | On                      | Allows up to six follow-ups on the original evidence.                                        |
| Assessment title           | Text   | Intelligence assessment | Sets the response heading.                                                                   |
| Description                | Text   | Empty                   | Adds text below the heading.                                                                 |

## Advanced prompts and limits

| Option                              | Type      | Default                                     | Purpose                                                                              |
| ----------------------------------- | --------- | ------------------------------------------- | ------------------------------------------------------------------------------------ |
| System / backend prompt             | Text area | Built-in observability analyst instructions | Defines the role and assessment requirements.                                        |
| User message template               | Text area | Built-in dashboard context template         | Includes the panel, time range, skills, source hint, and `{{data}}`.                 |
| Constructed prompt preview          | Preview   | Generated                                   | Previews substitutions; live query values use a placeholder.                         |
| Recent rows per frame               | Number    | `50`                                        | Includes the last 1 to 1000 rows in supplied order.                                  |
| Maximum context characters          | Number    | `24000`                                     | Bounds serialized query evidence; accepts 1000 to 200000 characters.                 |
| Temperature                         | Slider    | `0.2`                                       | Requests a value from 0 to 2 where the provider supports it.                         |
| Provider/model default output limit | Toggle    | Off                                         | Omits the panel token cap; administrator and provider limits remain.                 |
| Maximum output tokens               | Slider    | `1200`                                      | Sets the hard output/reasoning cap from 64 to 1048576 when the panel cap is enabled. |
| Requested answer max tokens (soft)  | Number    | `0`                                         | Adds an approximate answer-length instruction; zero omits it.                        |
| Response timeout (seconds)          | Number    | `300`                                       | Stops a request after 10 to 600 seconds; shorter upstream deadlines still apply.     |

Keep `{{data}}` in a prompt to include query evidence. Other variables are `{{timeRange}}`, `{{panelTitle}}`, `{{panelId}}`, `{{skills}}`, and `{{sourcePanel}}`. The soft answer target does not reserve tokens for a final answer. Copilot Direct Line owns its generation settings.

## Appearance

| Option           | Type         | Default     | Purpose                                |
| ---------------- | ------------ | ----------- | -------------------------------------- |
| Background color | Color picker | Transparent | Sets the response background.          |
| Text color       | Color picker | Theme color | Overrides the text color when set.     |
| Font size        | Number       | `14`        | Sets text size from 10 to 48.          |
| Padding          | Number       | `16`        | Sets inner spacing from 0 to 64.       |
| Alignment        | Select       | Left        | Aligns content left, center, or right. |

Refer to [Data formats and sampling](data-formats.md) and [Follow-ups and sharing](follow-ups.md) for evidence and retention behavior.
