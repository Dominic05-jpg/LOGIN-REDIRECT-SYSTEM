import { useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "./_layout";

export default function Dashboard() {
  const { isLoggedIn, setIsLoggedIn, email } = useAuth();
  const router = useRouter();

  // AUTH GUARD: Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text>Welcome, {email}!</Text>
      
      <View style={styles.buttonGap}>
        <Button title="Go to Profile" onPress={() => router.push("/profile")} />
      </View>
      
      <Button title="Logout" color="red" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 10 },
  buttonGap: { marginVertical: 15 }
});