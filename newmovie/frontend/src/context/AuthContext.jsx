import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({
  children,
}) => {
  // Store JWT token
  const [token, setToken] = useState(
    localStorage.getItem("token") || null
  );

  // Store login status
  const [isAuthenticated,
    setIsAuthenticated] = useState(false);

  // Store current user
  const [user, setUser] = useState(null);

  // Loading state
  const [loading, setLoading] =
    useState(true);

  // Check token on app load
  useEffect(() => {
    const savedToken =
      localStorage.getItem("token");

    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
    }

    setLoading(false);
  }, []);

  // LOGIN FUNCTION
  const login = (jwtToken, userData = null) => {
    localStorage.setItem(
      "token",
      jwtToken
    );

    setToken(jwtToken);

    setUser(userData);

    setIsAuthenticated(true);
  };

  // LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem("token");

    setToken(null);

    setUser(null);

    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// CUSTOM HOOK
export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthContext;