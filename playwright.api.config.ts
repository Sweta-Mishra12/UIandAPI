import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(__dirname, '.env')
});

export default defineConfig({

    testDir: './tests/api',
  
    fullyParallel: true,
  
    retries: 1,
  
    workers: 2,
  
    reporter: [
      ['html'],
      ['list']
    ],
  
    use: {
  
      baseURL: process.env.API_BASE_URL,
  
      extraHTTPHeaders: {
  
        'Content-Type': 'application/json'
      }
    }
  });