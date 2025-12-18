import { expect } from '../../utils/custom-expect.js';
import { test } from '../../utils/fixtures.js';

test('Api Endpoints', async ({ api }) => {
  const response = await api.path('/api').get(200);
  await expect(response).shouldMatchSchema('api', 'GET_api');
});
