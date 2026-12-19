'use strict';
// Minimum Node.js versions by release line. Keep this check dependency-free.
const version = process.versions.node.split('.').map(Number);
const floors = { 22: [24, 0], 24: [24, 0], 26: [15, 1] };
const floor = floors[version[0]];
const isPrerelease = process.versions.node.includes('-');
const safe = floor && !isPrerelease && (version[1] > floor[0] ||
  (version[1] === floor[0] && version[2] >= floor[1]));
if (!safe) {
  console.error(`Node.js ${process.versions.node} is below this project's security requirement. ` +
    'Run nvm use from the repository root (Node 22.24.0), or select patched ' +
    'Node 24.24.0+ / 26.15.1+ within those major versions.');
  process.exit(1);
}
