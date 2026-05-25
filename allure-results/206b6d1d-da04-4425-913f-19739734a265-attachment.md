# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\auth.spec.ts >> Validate authentication API
- Location: tests\api\auth.spec.ts:6:5

# Error details

```
SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { ApiClient } from '../../api/ApiClient';
  3  | import { AuthApi } from '../../api/auth.api';
  4  | 
  5  | 
  6  | test('Validate authentication API', async () => {
  7  | 
  8  |   const client = new ApiClient();
  9  | 
  10 |   await client.createContext();
  11 | 
  12 |   const authApi = new AuthApi(client.apiContext);
  13 | 
  14 |   const response = await authApi.login({
  15 |     email: 'eve.holt@reqres.in',
  16 |     password: 'cityslicka'
  17 |   });
  18 | 
  19 |   expect(response.status()).toBe(200);
  20 | 
> 21 |   const body = await response.json();
     |                ^ SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
  22 |   expect(body.token).toBeDefined();
  23 | });
```