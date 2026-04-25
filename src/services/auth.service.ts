import { LoginCredentials, RegisterData, AuthResponse, User } from '@/types/auth';

const MOCK_USER: User = {
  id: 1,
  name: 'مستخدم تجريبي',
  email: 'test@example.com',
  phone: '01012345678',
  role: 'customer',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export const AuthService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      user: {
        ...MOCK_USER,
        email: credentials.email,
        name: credentials.email.split('@')[0],
      },
      token: 'mock-jwt-token-123456789',
    };
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      user: {
        ...MOCK_USER,
        name: data.name,
        email: data.email,
        phone: data.phone || '01000000000',
      },
      token: 'mock-jwt-token-987654321',
    };
  },

  async logout(): Promise<{ message: string }> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { message: 'تم تسجيل الخروج بنجاح' };
  },

  async getMe(): Promise<{ user: User }> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { user: MOCK_USER };
  },
};
