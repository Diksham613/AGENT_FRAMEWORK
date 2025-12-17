const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function run(cmd, args, opts = {}) {
  return new Promise((resolve) => {
    const p = spawn(cmd, args, { stdio: 'inherit', shell: true, ...opts });
    p.on('close', (code) => resolve(code));
  });
}

(async () => {
  const cwd = process.cwd();
  console.log('Preparing test run: cleaning previous Allure results if present...');
  const resultsDir = path.join(cwd, 'allure-results');
  if (fs.existsSync(resultsDir)) {
    try {
      fs.rmSync(resultsDir, { recursive: true, force: true });
      console.log('Deleted existing allure-results folder.');
    } catch (e) {
      console.warn('Failed to delete existing allure-results folder:', e.message);
    }
  }
  console.log('Running Playwright tests (headed chromium)...');
  const testCmd = 'npx';
  const testArgs = ['playwright', 'test', '--headed', '--project=chromium'];
  const code = await run(testCmd, testArgs, { cwd });
  console.log('Playwright exit code:', code);

  console.log('Generating Allure report (will run regardless of test exit code)...');
  const genCode = await run('node', [path.join('scripts', 'allure-generate.js')], { cwd });
  console.log('Allure generation exit code:', genCode);

  // exit with the Playwright test exit code so CI can detect failures
  process.exit(code);
})();
