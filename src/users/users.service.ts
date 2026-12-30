import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'a', email: 'b' },
    { id: 2, name: 'c', email: 'd' },
  ];

  findAll(): User[] {
    return this.users;
  }
}
