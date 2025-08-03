import { User } from '../entities/User';

type Override = Partial<User>;

export const makeUSer = ({ id, ...override }: Override) => {
  return new User(
    {
      email: 'email@gmail.com',
      name: 'João',
      password: '12345678',
      ...override,
    },
    id,
  );
};
