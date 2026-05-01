import { useEffect, useState } from 'react';
import { UserRole } from '../types/User';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { setUser, setLoading, setError, logout as logoutAction, clearError } from '../../../store/slices/authSlice';
import { authService } from '../services/authService';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((user) => {
      if (user) {
        dispatch(setUser(user));
      } else {
        dispatch(logoutAction());
      }
      setIsInitialized(true);
    });

    return unsubscribe;
  }, [dispatch]);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      const user = await authService.login(email, password);
      dispatch(setUser(user));
      return true;
    } catch (error: any) {
      dispatch(setError(error.message));
      return false;
    }
  };

  const register = async (
    email: string,
    password: string,
    name: string,
    role: UserRole
  ): Promise<boolean> => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      const user = await authService.register({
        email,
        password,
        name,
        role,
      });
      dispatch(setUser(user));
      return true;
    } catch (error: any) {
      dispatch(setError(error.message));
      return false;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      dispatch(logoutAction());
    } catch (error: any) {
      dispatch(setError(error.message));
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    isInitialized,
    error,
    login,
    register,
    logout,
    clearError,
  };
};
