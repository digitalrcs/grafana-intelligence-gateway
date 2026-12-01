---
title: 'Data formats and sampling'
description: 'Understand query results, bounded rows, statistics, and the evidence snapshot.'
sidebar_position: 3
---

The panel accepts Grafana query frames, including time series and tables. Field names, labels, units, values, and the selected time range provide context. It does not require domain-specific column names.

## Share existing query results

In **Queries**, choose **Dashboard** and **Source panel** to reuse another panel's results. Do not duplicate that source query merely to analyze its loaded results. Grafana still controls initial queries and scheduled refreshes. **Secure AI data source** selects the model connection; it does not supply measurements. The source-panel hint is a label, not a connection.

Alternatively, configure this panel's own queries. For images-only analysis, query results are optional. Refer to [Image analysis](images.md).

## Inspect the included samples

Each successful assessment keeps a temporary snapshot of its prompt, bounded query evidence, model, time range, source label and submission timestamp. Evidence details show included/omitted row counts. Changes to query data, the dashboard time range or relevant analysis settings mark the answer **out of date**, including changes outside the sampled rows. Failed refreshes retain the previous snapshot.

Row limits include the last rows in the supplied frame order; they do not sort or fetch data. Character limits remove whole oldest rows and recompute statistics, keeping valid JSON. Large metadata can cause entire frames to be omitted. Statistics describe the retained samples, not the full query window. Review the payload under **Submitted query evidence**.

**Numeric metric meaning** applies to every numeric field in the panel:

- **Unknown / raw values:** report raw numeric summaries without assuming a metric’s meaning; no calculated baseline percentages.
- **Gauge / measured values:** sample minimum, maximum, unweighted mean, first/last values and change. Baseline comparisons match unique field names, labels and units.
- **Cumulative counter:** raw minimum/maximum and adjacent observed increases, with decreases treated as resets to zero. No gauge mean or rate is reported. Missing values break adjacency. These are observed sample increments, not a replacement for source-side `rate()`/`increase()` calculations.

For mixed counter/gauge data, calculate rates in the source query or use separate analysis panels. Missing counts identify explicit null/non-finite values in supplied rows; absent timestamps cannot be counted without an expected cadence. Sample means are not time-weighted averages.

## Example query shape

| time                 | site-a | site-b |
| -------------------- | -----: | -----: |
| 2026-08-01T20:00:00Z |    120 |     80 |
| 2026-08-01T20:05:00Z |     90 |    110 |

These synthetic measurements let you ask which site changed. Configure numeric semantics to match your actual fields; never infer counter or gauge semantics from the example names. Refer to [Baseline comparisons](baseline.md) to compare separate query groups.
