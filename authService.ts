
import { User, UserRole, AuthResponse } from './types';

// Simulated DB Keys
const DB_USERS_KEY = 'omnidesk_users';
const DB_TOKEN_KEY = 'omnidesk_token';
const DB_CURRENT_USER = 'omnidesk_current_user';

// Initial Mock Admin
const INITIAL_ADMIN = {
  id: 'u-root',
  name: 'System Root',
  email: 'admin@omnidesk.pro',
  password: 'password', // In production, this would be a bcrypt hash
  role: UserRole.SUPER_ADMIN,
  active: true,
  avatar: 'https://picsum.photos/seed/root/200'
};

const getDBUsers = (): any[] => {
  const users = localStorage.getItem(DB_USERS_KEY);
  if (!users) {
    const initial = [INITIAL_ADMIN];
    localStorage.setItem(DB_USERS_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(users);
};

export const authService = {
  register: async (name: string, email: string, pass: string, role: UserRole = UserRole.CUSTOMER): Promise<AuthResponse> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getDBUsers();
        if (users.find(u => u.email === email)) {
          return reject(new Error('Email already in use.'));
        }

        const newUser = {
          id: `u-${Math.random().toString(36).substr(2, 9)}`,
          name,
          email,
          password: pass, // Simulated hashing
          role,
          active: true,
          avatar: `https://picsum.photos/seed/${email}/200`
        };

        users.push(newUser);
        localStorage.setItem(DB_USERS_KEY, JSON.stringify(users));

        const { password, ...userWithoutPass } = newUser;
        const token = `sim-jwt-${Math.random().toString(36)}`;
        
        localStorage.setItem(DB_TOKEN_KEY, token);
        localStorage.setItem(DB_CURRENT_USER, JSON.stringify(userWithoutPass));

        resolve({ user: userWithoutPass as User, token });
      }, 800);
    });
  },

  login: async (email: string, pass: string): Promise<AuthResponse> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getDBUsers();
        const user = users.find(u => u.email === email && u.password === pass);

        if (!user) {
          return reject(new Error('Invalid email or password.'));
        }

        const { password, ...userWithoutPass } = user;
        const token = `sim-jwt-${Math.random().toString(36)}`;

        localStorage.setItem(DB_TOKEN_KEY, token);
        localStorage.setItem(DB_CURRENT_USER, JSON.stringify(userWithoutPass));

        resolve({ user: userWithoutPass as User, token });
      }, 800);
    });
  },

  logout: () => {
    localStorage.removeItem(DB_TOKEN_KEY);
    localStorage.removeItem(DB_CURRENT_USER);
  },

  getCurrentUser: (): User | null => {
    const user = localStorage.getItem(DB_CURRENT_USER);
    return user ? JSON.parse(user) : null;
  }
};
