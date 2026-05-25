export class AuthApi {

  constructor(private apiContext: any) {}

  async login(payload: object) {

    return await this.apiContext.post('/login', {

      data: payload
    });
  }
}