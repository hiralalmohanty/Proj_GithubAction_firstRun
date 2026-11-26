import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

export default async function globalTeardown() {
  const allureCli = require.resolve('allure-commandline/bin/allure');
  const projectDir = process.cwd();

  execFileSync(
    process.execPath,
    [
      allureCli,
      'generate',
      resolve(projectDir, 'allure-results'),
      '--clean',
      '-o',
      resolve(projectDir, 'allure-report'),
    ],
    { cwd: projectDir, stdio: 'inherit' },
  );
}
