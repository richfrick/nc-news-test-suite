import { GETArticleSchema } from './articles/GET_article_schema.js';
import { GETArticlesSchema } from './articles/GET_articles_schema.js';
import { ArticleRequestBody } from '../request-bodies/articles/articles.js';
import { GETHealthzSchema } from './healthz/GET_healthz_schema.js';
import { GETApiSchema } from './api/GET_api_schema.js';

export interface ResponseTypes {
  api: {
    GET: {
      response: GETApiSchema;
      query: {};
    };
  };
  '/api/articles': {
    GET: {
      response: GETArticlesSchema;
      query: { topic?: string; sort_by?: string; order?: string };
    };
    POST: {
      response: GETArticleSchema;
      body: ArticleRequestBody;
    };
  };
  '/api/articles/:article_id': {
    GET: { response: GETArticleSchema; query: {} };
    DELETE: { response: null; query: {} };
  };
  '/api/healthz': {
    GET: { response: GETHealthzSchema; query: {} };
  };
  //   '/api/articles/:article_id/comments': {
  //     response: GETArticleSchema;
  //     query: {};
  //   };
  //   '/api/articles/:article_id/comments/:comment_id': {
  //     response: GETArticleSchema;
  //     query: {};
  //   };
}
