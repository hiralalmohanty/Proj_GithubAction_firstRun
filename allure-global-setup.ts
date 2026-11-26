import { rmSync } from 'node:fs';
import { resolve } from 'node:path';

export default async function globalSetup() {
  rmSync(resolve(process.cwd(), 'allure-results'), { recursive: true, force: true });
  rmSync(resolve(process.cwd(), 'allure-report'), { recursive: true, force: true });
}
