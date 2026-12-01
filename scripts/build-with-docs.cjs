// Forward npm build arguments to webpack, then package and validate documentation.
const { spawnSync } = require('node:child_process');
const path = require('node:path');

function run(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], { stdio: 'inherit' });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run(require.resolve('webpack/bin/webpack.js'), [...["-c", "./webpack.config.ts", "--env", "production", "--no-cache"], ...process.argv.slice(2)]);
const docsCli = path.resolve('node_modules/@grafana/plugin-docs-cli/dist/bin/run.js');
run(docsCli, ['build']);
run(docsCli, ['validate', '--dist']);
