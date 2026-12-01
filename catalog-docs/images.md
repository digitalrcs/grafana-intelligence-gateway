---
title: 'Image analysis'
description: 'Review and explicitly submit visual evidence through an approved vision model.'
sidebar_position: 7
---

This guide covers the public edition. Image input is limited to PNG/JPEG uploads; dashboard and selected-panel capture are not included.

For images-only analysis, turn off **Include query data with images**. No query is required, even with empty-data behavior set to Block. Open **Images**, add PNG/JPEG files, review the previews, choose **Use images**, then **Analyze images**. Administrator-approved vision support is required. Images are never submitted automatically.

Successful image analysis clears the image files. Follow-ups use the textual assessment and any originally supplied query data; they cannot inspect the images again. Reattach images to request a new visual assessment. Images are not included in exports or saved dashboards. Public-edition dashboard/selected-panel capture, PDF, CSV and office-file uploads are not implemented.

## Image limits and review

Use PNG or JPEG files. The image limits are eight attachments, 4 MiB per image, 12 MiB combined, 4096 pixels per side, 16 million pixels per image, and 32 million pixels combined. Large images may be resized. The provider can impose smaller limits.

The secure companion must enable image analysis and approve the selected vision model. Inspect every preview, remove unwanted attachments, and confirm the provider is approved for the visible content. Metadata removal does not redact visible secrets. **Use images** closes preparation without running inference; **Analyze images** submits the images.

Use **Remove**, **Remove all images**, or **Clear analysis** to discard pending attachments. Clearing cannot retract content already sent to a provider.

## Illustrated example

![A real local-model assessment of a synthetic uploaded image. Model output varies.](img/panel-analysis.png)

A real local-model assessment of a synthetic uploaded image. Model output varies.
