import { test as base } from '@playwright/test';

import { APILogger } from './logger.js';
import { config } from '../api-test.config.js';
import { createAuthToken } from '../helpers/createAuthToken.js';
import { setCustomExpectLogger } from './custom-expect.js';
import { PlaywrightHttpClient } from '../http/playwrightHttpClient.js';
import { RequestHandler } from '../http/requestHandler.js';

export type TestOpions = {
  api: RequestHandler<any>;
  config: typeof config;
};

export type WorkerFixture = {
  authToken: string;
};

export const test = base.extend<TestOpions, WorkerFixture>({
  authToken: [
    async ({}, use) => {
      const authToken = await createAuthToken(config.email, config.password);
      await use(authToken);
    },
    { scope: 'worker' },
  ],

  api: async ({ request, authToken }, use) => {
    const logger = new APILogger();
    setCustomExpectLogger(logger);
    const http = new PlaywrightHttpClient(request);
    const requestHandler = new RequestHandler(
      http,
      config.appUrl,
      logger,
      authToken
    );
    await use(requestHandler);
  },
  config: async ({}, use) => {
    await use(config);
  },
});
