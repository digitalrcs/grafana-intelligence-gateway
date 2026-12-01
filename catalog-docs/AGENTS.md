# Plugin documentation

Read the version-matched guides in `node_modules/@grafana/plugin-docs-cli/docs/index.md`, especially authoring.md, validation-rules.md and screenshots.md, before editing pages.

Use the current repository source as the authority for behavior and defaults. Read src/module.ts, types, components and existing user guides. Document every visible option and supported workflow; do not infer features from another plugin or edition. Troubleshooting must correspond to source errors or documented limitations.

Every published page needs title and description frontmatter. Use sentence-case headings, task-focused instructions, exact bold UI labels, relative page/image links and bundled PNG/WebP screenshots. Keep index.md a navigation page. Do not put installation, changelog, developer release evidence, secrets or customer configuration in these user pages.

Run `npm run docs:validate` and resolve all errors, warnings and unfinished briefs. Run `npm run build` then `npm run docs:validate:dist` to verify packaged pages. Preview with `npm run docs:serve` on port 3101 (override with `--port` if occupied). Do not generate mock UI screenshots.

Keep this public plugin documentation within the features implemented in this repository.
