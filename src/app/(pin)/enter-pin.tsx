import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

import { useState } from "react";
import { usePin } from "@/context/PinContext";

const EnterPinScreen = () => {
  const { unlock } = usePin();

  const [pin, setPinValue] = useState("");

  const handleUnlock = async () => {
    if (pin.length !== 4) {
      Alert.alert("Error", "Enter a 4-digit PIN");
      return;
    }

    const success = await unlock(pin);

    if (!success) {
      Alert.alert("Error", "Incorrect PIN");
      setPinValue("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter PIN</Text>

      <Text style={styles.subtitle}>
        Enter your PIN to unlock the application
      </Text>

      <TextInput
        style={styles.input}
        placeholder="PIN"
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={pin}
        onChangeText={setPinValue}
      />

      <Button title="Unlock" onPress={handleUnlock} color="#6e0e36" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 18,
    textAlign: "center",
  },
});

export default EnterPinScreen;
