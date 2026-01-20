export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
}
