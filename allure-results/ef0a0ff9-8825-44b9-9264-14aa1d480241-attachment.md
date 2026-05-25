# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\auth.spec.ts >> Validate authentication API
- Location: tests\api\auth.spec.ts:5:5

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
  5  | test('Validate authentication API', async () => {
  6  | 
  7  |   const client = new ApiClient();
  8  | 
  9  |   await client.createContext();
  10 | 
  11 |   const authApi = new AuthApi(client.apiContext);
  12 | 
  13 |   const response = await authApi.login({
  14 | 
  15 |     email: 'eve.holt@reqres.in',
  16 | 
  17 |     password: 'cityslicka'
  18 |   });
  19 | 
  20 |   expect(response.status()).toBe(200);
  21 | 
> 22 |   const body = await response.json();
     |                ^ SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
  23 | 
  24 |   expect(body.token).toBeDefined();
  25 | });
```