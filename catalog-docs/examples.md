---
title: 'Analysis tasks and examples'
description: 'Use presets with synthetic measurements and explicit evidence boundaries.'
sidebar_position: 5
---

- **Explain this spike:** identify changes and timestamps, distinguish possible causes from observations, and suggest checks.
- **Compare these series:** compare supplied series and any configured baseline, respecting units and sample coverage.
- **Summarize for handover:** organize observations, supported impact, uncertainty and next checks.
- **Check data quality:** inspect explicit null/invalid values and coverage limitations without inventing missing timestamps.
- **Custom instructions:** use your existing system and user prompts.

You can also change the task using the selector on the panel. Selecting a preset does not immediately submit a manual request. With automatic analysis enabled, task changes can trigger analysis after the debounce.

## Example: explain a traffic shift

1. Supply two numeric site series from the same time range through **Queries**.
2. Select **Gauge / measured values** only if those series are gauge measurements.
3. Choose **Compare these series** and add your site definitions under **Skills / additional context**.
4. Ask: "Compare site A and site B. Cite timestamps and supplied values. Separate observations from hypotheses and suggest three checks."
5. Select **Analyze** and inspect **Evidence**, including omitted rows, before using the answer.

The expected result is a model-generated comparison, not a fixed response or proof of cause. For a historical comparison, follow [Baseline comparisons](baseline.md).

## Example: prepare a handover

Select **Summarize for handover**, describe operational thresholds in the context, and analyze an approved incident window. Review the answer, then use [sharing controls](follow-ups.md) to export a brief. Source data and model output can contain sensitive information.

## Example: images without query data

Turn off **Include query data with images**, prepare a synthetic PNG/JPEG, and follow [Image analysis](images.md). Ask the model to identify visible labels and state what it cannot determine. A successful text request does not establish image understanding.
