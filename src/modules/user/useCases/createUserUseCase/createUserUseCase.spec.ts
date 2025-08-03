import { compare } from 'bcrypt';
import { UserRepositoryInMemory } from '../../repositories/UserRepositoryInMemory';
import { CreateUserUseCase } from './createUserUseCase';

let createUserUseCase: CreateUserUseCase;
let userRepositoryInMemory: UserRepositoryInMemory;

describe('Create User', () => {
  beforeEach(() => {
    userRepositoryInMemory = new UserRepositoryInMemory();
    createUserUseCase = new CreateUserUseCase(userRepositoryInMemory);
  });

  it('Show be able to create user', async () => {
    expect(userRepositoryInMemory.users).toEqual([]);

    const user = await createUserUseCase.execute({
      email: 'email@email.com',
      name: 'João',
      password: '12345678',
    });

    expect(userRepositoryInMemory.users).toEqual([user]);
  });

  it('Show be able to create user with password encrypted', async () => {
    const passwordWithoutEncryption = '12345678';

    const user = await createUserUseCase.execute({
      email: 'email@email.com',
      name: 'João',
      password: '12345678',
    });

    const userHasPasswordEncrypted = await compare(
      passwordWithoutEncryption,
      user.password,
    );

    expect(userHasPasswordEncrypted).toBeTruthy();
  });
});
