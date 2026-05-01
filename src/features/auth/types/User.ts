export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends AuthCredentials {
  name: string;
  role: UserRole;
}
