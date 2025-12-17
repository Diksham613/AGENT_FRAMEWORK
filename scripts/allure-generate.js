const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const glob = require('glob');

function timestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

function firstSpecName() {
  // prefer TEST_FILES env or npm_config_testfiles, otherwise pick first spec in tests folder
  const envFiles = process.env.TEST_FILES || process.env.npm_config_testfiles;
  if (envFiles) {
    const parts = envFiles.split(',').map(s => path.basename(s).replace(/\.[^.]+$/, ''));
    return parts.join('+');
  }
  const specs = glob.sync('tests/**/*.spec.ts');
  if (specs && specs.length) return path.basename(specs[0]).replace(/\.[^.]+$/, '');
  return 'run';
}

const resultsDir = path.resolve(process.cwd(), 'allure-results');
if (!fs.existsSync(resultsDir)) {
  console.error('No allure-results directory found; ensure tests produced results (reporter: allure-playwright)');
  process.exit(1);
}

const outFolderName = `${firstSpecName()}-${timestamp()}`;
const outFolder = path.resolve(process.cwd(), 'allure-report', outFolderName);
fs.mkdirSync(outFolder, { recursive: true });

console.log('Generating Allure report into:', outFolder);

// generate the report using a shell command so paths and quoting behave like the terminal
const genCmd = `npx allure generate allure-results -o "${outFolder}" --clean`;
let res = spawnSync(genCmd, { shell: true, encoding: 'utf8' });
if (res.status !== 0) {
  console.error('allure generate failed');
  if (res.stdout) console.error('stdout:', res.stdout);
  if (res.stderr) console.error('stderr:', res.stderr);
  process.exit(res.status || 1);
}

// open the report
console.log('Opening Allure report...');
const openCmd = `npx allure open "${outFolder}"`;
res = spawnSync(openCmd, { shell: true, encoding: 'utf8' });
if (res.status !== 0) {
  console.error('allure open failed');
  if (res.stdout) console.error('stdout:', res.stdout);
  if (res.stderr) console.error('stderr:', res.stderr);
  process.exit(res.status || 1);
}
