> Public 1.2.1 documentation; see [Public Edition](Public-Edition) for scope and release status.

# Grafana Intelligence Gateway

Grafana Intelligence Gateway is DigitalRCS's AI assessment panel for Grafana. It turns selected query results or uploaded PNG/JPEG images into an assessment from an administrator-approved local or hosted model, rendered as theme-aware Markdown.

Public version **1.2.1** requires companion **`digitalrcs-intelligencegateway-datasource` 1.1.0 or later**. The companion stores credentials in Grafana `secureJsonData` and enforces provider, model, token, timeout, payload, and rate policies server-side. The panel has no credential or direct provider-URL fields.

![Grafana Intelligence Gateway assessment](images/panel-assessment.png)

## Choose the evidence

| Assessment      | Setup                                                                                                                        | Action                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Data only       | Connect queries, commonly **Queries → Dashboard → Source panel**; leave images unattached.                                   | **Analyze**                             |
| Images only     | Select the secure AI instance, turn **Include query data with images** off, and prepare previews. No query results required. | **Use images**, then **Analyze images** |
| Data and images | Connect query data and leave **Include query data with images** on; prepare previews.                                        | **Use images**, then **Analyze images** |

**Secure AI data source** is the model connection, not the **Queries** data source. Uploaded images supply pixels, not query results. The Current View Exporter plugin is not required. Images are never submitted automatically; **Clear analysis** cancels a request and removes the answer, errors, and pending images without changing measurements.

Start with [Panel Setup and Configuration](Panel-Setup-and-Configuration), then [Image Analysis](Image-Analysis). The six provider choices are OpenAI, LM Studio, Open WebUI, the optional Grafana LLM app, custom OpenAI-compatible Chat Completions, and Copilot Studio Direct Line **preview**. Copilot is not an enterprise SSO integration; see its [authentication boundaries](Copilot-Studio-Notes).

Connect your own local/hosted backend or Copilot Studio agent. Follow [Panel setup](Panel-Setup-and-Configuration); analysis requires a configured secure AI instance and model or agent alias.

## Pages

- [Reviewer Walkthrough](Reviewer-Walkthrough): real backend setup and capability verification
- [Installation](Installation)
- [Public 1.2.1 changes](https://github.com/digitalrcs/grafana-intelligence-gateway/blob/main/docs/RELEASE_NOTES_1.2.0.md)
- [Panel Setup and Configuration](Panel-Setup-and-Configuration)
- [AI Provider Configuration](Configuration-AI-Providers)
- [Connecting Data from Other Panels](Connecting-Data-from-Other-Panels)
- [Image Analysis](Image-Analysis)
- [Copilot Studio Notes](Copilot-Studio-Notes)
- [Prompt Engineering Guide](Prompt-Engineering-Guide)
- [LM Studio Setup](LM-Studio-Setup)
- [OpenAI Setup](OpenAI-Setup)
- [Development and Contributing](Development-and-Contributing)
- [Security Considerations](Security-Considerations)
- [Secure Backend and Secret Storage](Secure-Backend-and-Secrets)
- [Grafana Compatibility and Certification](Grafana-Compatibility-and-Certification)
- [Roadmap](Roadmap)

[Download public 1.2.1](https://github.com/digitalrcs/grafana-intelligence-gateway/releases/tag/v1.2.1) · [Verified release and catalog status](https://github.com/digitalrcs/grafana-intelligence-gateway/wiki/Grafana-Compatibility-and-Certification)

## Versioned documentation

The [multi-page user guide](https://github.com/digitalrcs/grafana-intelligence-gateway/tree/docs/multi-page-documentation/catalog-docs) covers setup, supported workflows, options, and troubleshooting. These development-branch pages will ship with the next release that includes the documentation integration.

The Grafana catalog Documentation tab requires a new plugin release containing these pages and Grafana approval; a GitHub documentation update alone does not update the catalog.
