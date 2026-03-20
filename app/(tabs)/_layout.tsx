import { Stack } from "expo-router";
import { createContext, useContext, useState } from "react";

// 1. Create the Auth Context
const AuthContext = createContext<any>(null);

export default function RootLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, email, setEmail }}>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthContext.Provider>
  );
}

// Custom hook for easy access
export const useAuth = () => useContext(AuthContext);