import 'next-auth';
import { User } from './auth';

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    user?: User
  }
}