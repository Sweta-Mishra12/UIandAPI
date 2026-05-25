import { request, APIRequestContext } from '@playwright/test';

export class ApiClient {

  apiContext!: APIRequestContext;

  async createContext() {

    this.apiContext = await request.newContext({

      baseURL: process.env.API_BASE_URL,

      extraHTTPHeaders: {

        'Content-Type': 'application/json'
      }
    });
  }
}