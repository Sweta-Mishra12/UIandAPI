import { faker } from '@faker-js/faker';

export class FakerUtil {

  static generateUser() {

    return {
      name: faker.person.firstName(),
      job: faker.person.jobTitle()
    };
  }
}