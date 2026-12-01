---
title: 'Follow-ups and sharing'
description: 'Ask about a frozen assessment and export a reviewed incident brief.'
sidebar_position: 8
---

**Ask about this snapshot** sends the original textual prompt and conversation, even if the dashboard has refreshed. It never silently substitutes new measurements. Up to six follow-ups are allowed; questions are limited to 2,000 characters and prior conversation to 24,000 characters. Oversized conversations are rejected rather than silently truncated. Provider/backend limits still apply. Automatic analysis pauses once a follow-up starts; use **Analyze latest data** to begin a fresh assessment.

Under **Share assessment**, **Copy brief** and **Download brief** create Markdown with the assessment, follow-ups, time range, source, model and dashboard link. Submitted query evidence is excluded by default; explicitly select **Include query evidence in export** to add it. The brief still contains model-generated observations and source metadata, which may themselves be sensitive. Dashboard links use absolute times and omit variable values; reselect variables if needed. Clipboard support depends on browser permissions; downloading is the fallback.

Snapshots and conversations remain in memory, are not saved with the dashboard and are cleared by **Clear analysis**, navigation/unmount or model/provider changes. Clear also cancels active requests. Exports are user-managed files or clipboard contents.
