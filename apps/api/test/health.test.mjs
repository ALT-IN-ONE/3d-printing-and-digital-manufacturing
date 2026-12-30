import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
process.env.DATABASE_URL ??= 'postgresql://local:test@localhost:5432/test';
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/app.module.js');
const { validateEnvironment } = require('../dist/configuration.js');

test('configuration requires a PostgreSQL URL', () => {
  assert.throws(
    () => validateEnvironment({ PORT: 4000 }),
    /configuration is invalid/,
  );
  assert.throws(
    () =>
      validateEnvironment({ PORT: 4000, DATABASE_URL: 'https://example.com' }),
    /configuration is invalid/,
  );
});

test('GET /health responds from a running Nest application', async () => {
  const app = await NestFactory.create(AppModule, { logger: false });
  await app.listen(0, '127.0.0.1');
  try {
    const response = await fetch(`${await app.getUrl()}/health`);
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { status: 'ok' });
  } finally {
    await app.close();
  }
});
