import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserRole, RegisterData } from '../types/User';

class AuthService {
  private readonly usersKey = 'studygo_users';
  private readonly currentUserKey = 'studygo_current_user_id';
  private authListeners = new Set<(user: User | null) => void>();
  private readonly demoUserEmail = 'ridoy@studygo.com';
  private readonly demoUserPassword = '12345678';

  private createDemoUser(): User & { password: string } {
    const now = new Date();
    return {
      id: 'demo-user',
      email: this.demoUserEmail,
      name: 'Ridoy Ahmed',
      role: UserRole.STUDENT,
      createdAt: now,
      updatedAt: now,
      password: this.demoUserPassword,
    };
  }

  private async getUsers(): Promise<Array<User & { password: string }>> {
    const raw = await AsyncStorage.getItem(this.usersKey);
    if (!raw) {
      const demoUser = this.createDemoUser();
      await this.saveUsers([demoUser]);
      return [demoUser];
    }

    const users = JSON.parse(raw) as Array<User & { password: string }>;
    const normalizedUsers = users.map((user) => ({
      ...user,
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
    }));

    const hasDemoUser = normalizedUsers.some(
      (user) => user.email.toLowerCase() === this.demoUserEmail
    );

    if (!hasDemoUser) {
      const demoUser = this.createDemoUser();
      const allUsers = [...normalizedUsers, demoUser];
      await this.saveUsers(allUsers);
      return allUsers;
    }

    return normalizedUsers;
  }

  private async saveUsers(users: Array<User & { password: string }>): Promise<void> {
    await AsyncStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  private async getCurrentUserId(): Promise<string | null> {
    return AsyncStorage.getItem(this.currentUserKey);
  }

  private async setCurrentUserId(userId: string | null): Promise<void> {
    if (!userId) {
      await AsyncStorage.removeItem(this.currentUserKey);
      return;
    }
    await AsyncStorage.setItem(this.currentUserKey, userId);
  }

  private notifyAuthState(user: User | null): void {
    this.authListeners.forEach((listener) => listener(user));
  }

  async login(email: string, password: string): Promise<User> {
    try {
      const users = await this.getUsers();
      const matchedUser = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!matchedUser) {
        throw new Error('Account not found or wrong password');
      }

      await this.setCurrentUserId(matchedUser.id);
      const { password: _password, ...user } = matchedUser;
      this.notifyAuthState(user);
      return user;
    } catch (error: any) {
      throw this.handleAuthError(error);
    }
  }

  async register(data: RegisterData): Promise<User> {
    try {
      const users = await this.getUsers();
      const existedUser = users.find(
        (u) => u.email.toLowerCase() === data.email.toLowerCase()
      );
      if (existedUser) {
        throw new Error('Email already in use');
      }

      const user: User = {
        id: `${Date.now()}`,
        email: data.email,
        name: data.name,
        role: data.role,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      users.push({
        ...user,
        password: data.password,
      });
      await this.saveUsers(users);
      await this.setCurrentUserId(user.id);
      this.notifyAuthState(user);

      return user;
    } catch (error: any) {
      throw this.handleAuthError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await this.setCurrentUserId(null);
      this.notifyAuthState(null);
    } catch (error: any) {
      throw this.handleAuthError(error);
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const currentUserId = await this.getCurrentUserId();
      if (!currentUserId) return null;

      const users = await this.getUsers();
      const matchedUser = users.find((u) => u.id === currentUserId);
      if (!matchedUser) return null;

      const { password: _password, ...user } = matchedUser;
      return user;
    } catch (error: any) {
      throw this.handleAuthError(error);
    }
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    this.authListeners.add(callback);
    this.getCurrentUser()
      .then((user) => callback(user))
      .catch(() => callback(null));

    return () => {
      this.authListeners.delete(callback);
    };
  }

  private handleAuthError(error: any): Error {
    const errorCode = String(error?.code || '');
    const fallbackMessage = String(error?.message || 'An error occurred');
    let message = fallbackMessage;

    if (errorCode.includes('email-already-in-use')) {
      message = 'Email already in use';
    } else if (errorCode.includes('invalid-email')) {
      message = 'Invalid email address';
    } else if (errorCode.includes('weak-password')) {
      message = 'Password is too weak';
    } else if (errorCode.includes('user-not-found')) {
      message = 'Account not found';
    } else if (errorCode.includes('wrong-password')) {
      message = 'Incorrect password';
    } else if (errorCode.includes('network-request-failed')) {
      message = 'Network error. Please check your connection';
    }

    return new Error(message);
  }
}

export const authService = new AuthService();
