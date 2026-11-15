import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.join(site, 'apps/koibunny-villa');
const npmCLI = process.env.npm_execpath;
if (!npmCLI) throw Error('Run with npm run build:cottage');
const build = spawnSync(process.execPath, [npmCLI, 'run', 'build'], { cwd: app, stdio: 'inherit' });
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);
const destination = path.resolve(site, 'static/play/koibunny-villa');
// Only this exact generated directory can be removed; never a source directory.
if (destination !== path.join(site, 'static', 'play', 'koibunny-villa')) throw Error('Unsafe build destination');
if (!fs.existsSync(path.join(app, 'dist/index.html'))) throw Error('Villa build did not emit index.html');
fs.rmSync(destination, { recursive: true, force: true });
function copy(source, target) {
  if (fs.statSync(source).isDirectory()) {
    fs.mkdirSync(target, { recursive: true });
    for (const name of fs.readdirSync(source)) copy(path.join(source, name), path.join(target, name));
  } else fs.writeFileSync(target, fs.readFileSync(source));
}
copy(path.join(app, 'dist'), destination);
console.log('Villa packaged at static/play/koibunny-villa/');
