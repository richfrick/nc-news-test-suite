import { expect } from '@playwright/test';
import { test } from '../utils/fixtures.js';
import articleRequestPayload from '../request-objects/POST-article.json' with { type: 'json' };
import { generateRandomArticleBody } from '../utils/datd-generator.js';

test('Retrieve all articles', async ({ api }) => {
  const response = await api
    .path('/api/articles')
    .params({ sort_by: 'comment_count' })
    .get(200);

  expect(response.articles[0].article_id).toEqual(16);
});

test.fixme('Get articles ordered by topic', async ({ api }) => {});
test.fixme('Get articles sorted by', async ({ api }) => {});
test.fixme('Sort Articles in asc order', async ({ api }) => {});
test.fixme('Sort Articles in desc order', async ({ api }) => {});

test('Retrieve an article', async ({ api }) => {
  const response = await api.path('/api/articles/34').get(200);

  expect(response.article.title).toEqual(
    'The Notorious MSG’s Unlikely Formula For Success'
  );
});

test('create and delete article', async ({ api }) => {
  const articleRequestBody = await generateRandomArticleBody();
  const createArticleResponse = await api
    .path('/api/articles')
    .body(articleRequestBody)
    .post(201);

  expect(createArticleResponse.article.article_id).toBeGreaterThan(0);

  await api
    .path(`/api/articles/${createArticleResponse.article.article_id}`)
    .delete(204);

  const getDeletedArticle = await api
    .path(`/api/articles/${createArticleResponse.article.article_id}`)
    .get(404);

  expect(getDeletedArticle.msg).toEqual(
    `Not Found: article_id ${createArticleResponse.article.article_id}`
  );
});

test.fixme('Up vote article', async ({ api }) => {});
test.fixme('down vote article', async ({ api }) => {});
test.fixme('Add comment to article', async ({ api }) => {});
test.fixme('Delete comment to article', async ({ api }) => {});
