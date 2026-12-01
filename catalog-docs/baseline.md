---
title: 'Compare a baseline'
description: 'Compare current and historical results supplied by your queries.'
sidebar_position: 6
---

1. Configure current query **A** and historical baseline query **B** in Queries, or share a source panel that supplies both reference IDs. Configure the historical period using the data source’s query facilities. This plugin does not retrieve past windows itself.
2. Enable **Compare with a baseline** under **2. Choose evidence**, then enter the exact current and baseline reference IDs.
3. For calculated mean differences and percentage changes, select **Gauge / measured values** and keep **Calculate sample statistics** enabled. Align field names, labels and units between the queries. Duplicate matches are intentionally not compared.
4. Select **Compare these series**, then **Analyze**. Only the two selected query groups are supplied. Missing datasets, identical IDs, or a context limit that removes either dataset block analysis with a setup message.

The dashboard time range and supplied time fields are recorded; query time shifts may make historical timestamps appear aligned to the current window. Describe the actual baseline period in team context. Percent change is unavailable when the baseline mean is zero. Incompatible/ambiguous series can still be reviewed, but have no calculated pair comparison.
