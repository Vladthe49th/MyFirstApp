import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

import { useState } from "react";
import { usePin } from "@/context/PinContext";

const CreatePinScreen = () => {
  const { setPin } = usePin();

  const [pin, setPinValue] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const handleCreatePin = async () => {
    if (pin.length !== 4) {
      Alert.alert("Error", "PIN must contain 4 digits");
      return;
    }

    if (!/^\d+$/.test(pin)) {
      Alert.alert("Error", "PIN must contain only digits");
      return;
    }

    if (pin !== confirmPin) {
      Alert.alert("Error", "PIN codes do not match");
      return;
    }

    await setPin(pin);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create PIN</Text>

      <Text style={styles.subtitle}>
        Create a 4-digit PIN to protect the application
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter PIN"
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={pin}
        onChangeText={setPinValue}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm PIN"
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={confirmPin}
        onChangeText={setConfirmPin}
      />

      <Button title="Create PIN" onPress={handleCreatePin} color="#6e0e36" />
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

export default CreatePinScreen;
