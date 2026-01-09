export interface User {
  id: string;
  email: string;
  name: string;
  role: 'citizen' | 'authority' | 'admin';
  createdAt: Date;
}
