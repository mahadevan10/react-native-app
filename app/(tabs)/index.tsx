import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello User</Text>
      <Text style={styles.subtitle}>You’re now viewing my app</Text>

      <Link href="/about" style={styles.link}>
        Go to About Page →
      </Link>
      
      <Link href="/counter" style={styles.link}>
        Go to counter Page →
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f7f7fb",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#4f46e5",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#6b7280",
  },
  link: {
    marginTop: 20,
    fontSize: 16,
    color: "#2563eb",
    textDecorationLine: "underline",
  },
});
