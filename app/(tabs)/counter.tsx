// app/(tabs)/counter.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("#ffffff"); 

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let hex = "#";

        for (let i = 0; i < 6; i++) {
            hex += letters[Math.floor(Math.random() * 16)];
     }
  return hex;
}



  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      <Text style={styles.title}>Counter</Text>

      <View style={styles.counterBox}>
        <Text style={styles.count}>{count}</Text>
      </View>

      <View style={styles.row}>
        <Pressable
          onPress={() => setCount((c) => c - 1)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Ionicons name="remove" size={22} />
          <Text style={styles.btnText}>Decrement</Text>
        </Pressable>

        <Pressable
          onPress={() => setCount((c) => c + 1)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Ionicons name="add" size={22} />
          <Text style={styles.btnText}>Increment</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => 
            (setCount(0),
            setColor("#f7f7fb"))
        }
        style={({ pressed }) => [styles.resetBtn, pressed && styles.pressed]}
      >
        <Text style={styles.resetText}>Reset</Text>
      </Pressable>

      <Pressable
            onPress={() => setColor(getRandomColor())}
            style={({ pressed }) => [styles.colorBtn, pressed && styles.pressed]}
        >
            <Text style={styles.colorText}>Change to Random Color</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f7f7fb",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#4f46e5",
    marginTop: 24,
  },
  counterBox: {
    marginTop: 36,
    width: 160,
    height: 160,
    borderRadius: 12,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
  },
  count: {
    fontSize: 46,
    fontWeight: "800",
    color: "#111827",
  },
  row: {
    flexDirection: "row",
    marginTop: 28,
    gap: 14,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: "#fff",
    elevation: 2,
  },
  pressed: {
    opacity: 0.7,
  },
  btnText: {
    marginLeft: 8,
    fontWeight: "600",
  },
  resetBtn: {
    marginTop: 22,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 999,
    backgroundColor: "#ef4444",
  },
  resetText: {
    color: "white",
    fontWeight: "700",
  },
  colorBtn: {
  marginTop: 20,
  paddingVertical: 12,
  paddingHorizontal: 22,
  borderRadius: 10,
  backgroundColor: "#3b82f6",
},
colorText: {
  color: "white",
  fontWeight: "700",
},

});
