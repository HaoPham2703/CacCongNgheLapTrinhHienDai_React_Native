import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { AppError, ApiResponse } from '../../../core/errors/appError';
import { RegisterPayload, User, UserRole } from '../types/user';

const DEFAULT_AVATAR = '';

const getDisplayName = (
  firebaseUser: FirebaseAuthTypes.User,
  fallbackName?: string,
): string => {
  if (firebaseUser.displayName && firebaseUser.displayName.trim().length > 0) {
    return firebaseUser.displayName;
  }

  if (fallbackName && fallbackName.trim().length > 0) {
    return fallbackName.trim();
  }

  return firebaseUser.email?.split('@')[0] ?? 'StudyGo User';
};

const mapFirebaseUserToUser = (
  firebaseUser: FirebaseAuthTypes.User,
  role: UserRole,
  fallbackName?: string,
): User => {
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email ?? '',
    name: getDisplayName(firebaseUser, fallbackName),
    role,
    avatar: firebaseUser.photoURL ?? DEFAULT_AVATAR,
  };
};

const mapAuthError = (error: unknown, fallbackMessage: string): AppError => {
  if (typeof error === 'object' && error !== null) {
    const maybeError = error as { message?: string; code?: string };
    return new AppError(
      maybeError.message ?? fallbackMessage,
      maybeError.code,
      error,
    );
  }

  return new AppError(fallbackMessage, 'AUTH_UNKNOWN_ERROR', error);
};

export const authService = {
  async signIn(
    email: string,
    password: string,
    role: UserRole = UserRole.STUDENT,
  ): Promise<ApiResponse<User>> {
    try {
      const result = await auth().signInWithEmailAndPassword(email, password);
      const user = mapFirebaseUserToUser(result.user, role);

      return { data: user };
    } catch (error) {
      return {
        error: mapAuthError(error, 'Failed to sign in. Please try again.'),
      };
    }
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<User>> {
    try {
      const result = await auth().createUserWithEmailAndPassword(
        payload.email,
        payload.password,
      );

      await result.user.updateProfile({
        displayName: payload.name,
      });

      const user = mapFirebaseUserToUser(result.user, payload.role, payload.name);
      return { data: user };
    } catch (error) {
      return {
        error: mapAuthError(error, 'Failed to create account. Please try again.'),
      };
    }
  },

  async signOut(): Promise<ApiResponse<boolean>> {
    try {
      await auth().signOut();
      return { data: true };
    } catch (error) {
      return {
        error: mapAuthError(error, 'Failed to sign out. Please try again.'),
      };
    }
  },

  async getCurrentUser(
    role: UserRole = UserRole.STUDENT,
  ): Promise<ApiResponse<User | null>> {
    try {
      const firebaseUser = auth().currentUser;

      if (!firebaseUser) {
        return { data: null };
      }

      const user = mapFirebaseUserToUser(firebaseUser, role);
      return { data: user };
    } catch (error) {
      return {
        error: mapAuthError(error, 'Failed to get current user.'),
      };
    }
  },

  async getToken(): Promise<ApiResponse<string>> {
    try {
      const firebaseUser = auth().currentUser;

      if (!firebaseUser) {
        return { error: new AppError('No authenticated user found.', 'NO_USER') };
      }

      const token = await firebaseUser.getIdToken();
      return { data: token };
    } catch (error) {
      return {
        error: mapAuthError(error, 'Failed to get auth token.'),
      };
    }
  },
};
