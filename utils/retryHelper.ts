export class RetryHelper {

    static async retryOperation(operation: Function, retries = 3) {
  
      for (let attempt = 1; attempt <= retries; attempt++) {
  
        try {
          return await operation();
        } catch (error) {
  
          if (attempt === retries) {
            throw error;
          }
        }
      }
    }
  }