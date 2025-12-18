import { expect } from '../../utils/custom-expect.js';
import { test } from '../../utils/fixtures.js';

test('health endpoint', async ({ api }) => {
  const response = await api.path('/api/healthz').get(200);

  await expect(response).shouldMatchSchema('healthz', 'GET_healthz');
});
