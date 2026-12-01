# Documentation maintenance

These pages describe Grafana Intelligence Gateway. This file and AGENTS.md are maintenance notes and are excluded from the published documentation.

Run `npm ci`, `npm run docs:validate` and `npm run docs:serve`. The preview uses port 3101 so it does not collide with the shared Grafana demo on 3001. The explicit `build` script runs the official docs build and validates `dist` after webpack, before signing or packaging. Explicit commands also work when the repository disables npm lifecycle hooks with `ignore-scripts=true`. Existing signing and provenance gates remain in place.

The Documentation tab appears only after a new plugin release includes these pages and Grafana approves that version. Merging documentation does not publish it to the catalog.

Restart Grafana after deploying the updated plugin metadata. Do not rewrite an existing signed release. Maintain the repository README as an overview and the wiki as supplementary guidance; update these versioned user pages alongside feature changes.

Refer to [Grafana plugin documentation](https://grafana.com/developers/plugin-tools/how-to-guides/plugin-docs) for the format and publication process.
