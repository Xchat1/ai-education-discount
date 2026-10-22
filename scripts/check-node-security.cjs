'use strict';
// October 2026 Node.js security release floors. Keep this check dependency-free.
const version = process.versions.node.split('.').map(Number);
const floors = { 22: [23, 4], 24: [22, 1], 26: [12, 1] };
const floor = floors[version[0]];
const safe = floor && (version[1] > floor[0] ||
  (version[1] === floor[0] && version[2] >= floor[1]));
if (!safe) {
  console.error(`Node.js ${process.versions.node} is below this project's security requirement. ` +
    'Run nvm use from the repository root (Node 22.23.4), or select patched ' +
    'Node 24.22.1+ / 26.12.1+ within those major versions.');
  process.exit(1);
}
