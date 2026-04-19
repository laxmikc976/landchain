import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  principalText: string | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): AuthState {
  const { identity, isLoggingIn, isAuthenticated, login, clear } =
    useInternetIdentity();

  const principalText =
    isAuthenticated && identity ? identity.getPrincipal().toText() : null;

  return {
    isAuthenticated,
    isLoading: isLoggingIn,
    principalText,
    login,
    logout: clear,
  };
}
