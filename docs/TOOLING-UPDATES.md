# Maintaining Grafana plugin tooling

Run tooling updates in a clean branch of the public repository. On Windows, run Grafana's updater through WSL. Install dependencies first, then run the pinned target version, for example:

```sh
npm ci
npx @grafana/create-plugin@10.0.0 update
npm ci
npm run typecheck
npm run lint
npm run test:ci
npm run build
npm audit --audit-level=high
```

The updater manages `.config`; do not hand-edit its generated files. Review changes to the lockfile, root configuration and GitHub workflows, and open a pull request. Require the repository's browser and compatibility checks before merging. Tooling updates do not require changing the plugin version or publishing a release by themselves.

## Automated update permissions

The monthly **Create Plugin Update** workflow uses `GH_PAT_TOKEN` when configured, otherwise the default `GITHUB_TOKEN`. The default token cannot push migrations that change workflow files. Run 46657200095 reached that restriction while migrating from create-plugin 7.9.2 to 10.0.0; its branch push was rejected and PR creation was skipped.

For such updates, use an authenticated maintainer to push a reviewed branch and open a normal PR. Rerunning the unchanged automated workflow does not resolve its missing permission. Keeping automation fully unattended instead requires an appropriately scoped credential configured by a repository administrator; never put credentials in source files or logs.

Keep public and private edition checkouts independent. Existing signed release artifacts and running Grafana installations are not changed by opening a tooling PR.
