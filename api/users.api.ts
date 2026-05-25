// export class UsersApi {

//     constructor(private apiContext: any) {}
  
//     async getUsers() {
//       return await this.apiContext.get('/users?page=2');
//     }
  
//     async createUser(payload: object) {
  
//       return await this.apiContext.post('/users', {
//         data: payload
//       });
//     }
//   }
export class UsersApi {

  constructor(private apiContext: any) {}

  async getUsers() {

    return await this.apiContext.get(
      'https://reqres.in/api/users?page=2'
    );
  }
}