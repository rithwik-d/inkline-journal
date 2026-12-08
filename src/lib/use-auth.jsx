import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getSession, signIn, signOut, signUp } from "@/lib/api";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    const { user: sessionUser } = await getSession();
    setUser(sessionUser);
  }, []);

  useEffect(() => {
    refreshSession()
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, [refreshSession]);

  const value = useMemo(
    () => ({
      user,
      loading,
      refreshSession,
      async logInWithEmail(email, password) {
        const { user: sessionUser } = await signIn({ email, password });
        setUser(sessionUser);
      },
      async signUpWithEmail(displayName, email, password) {
        return signUp({ displayName, email, password });
      },
      async logOut() {
        await signOut();
        setUser(null);
      },
      logInWithGoogle() {
        window.location.href = "/api/auth/google";
      },
    }),
    [loading, refreshSession, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
