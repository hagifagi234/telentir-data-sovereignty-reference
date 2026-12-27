import test from 'node:test';
import assert from 'node:assert/strict';
import { getTelentirIntegrationStatus } from '../src/telentir-integration.js';

test('integration reports unavailable without claiming a connection or successful operation', () => {
  const status = getTelentirIntegrationStatus();
  assert.equal(status.state, 'unavailable');
  assert.equal(status.connected, false);
  assert.match(status.explanation, /No Telentir request has been made/);
  assert.ok(status.nextStep.length > 0);
});

test('integration status is immutable and contains no credentials or customer content', () => {
  const status = getTelentirIntegrationStatus();
  assert.equal(Object.isFrozen(status), true);
  assert.equal('apiKey' in status, false);
  assert.equal('transcript' in status, false);
});
