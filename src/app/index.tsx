import { CameraView } from "expo-camera";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [torchOn, setTorchOn] = useState(false);

  const toggleTorch = () => {
    setTorchOn((current) => !current);
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="back" enableTorch={torchOn} />

      <View style={styles.controls}>
        <Text style={styles.status}>
          Статус ліхтарика: {torchOn ? "УВІМКНЕНО" : "ВИМКНЕНО"}
        </Text>

        <TouchableOpacity style={styles.button} onPress={toggleTorch}>
          <Text style={styles.buttonText}>
            {torchOn ? "Вимкнути ліхтарик" : "Увімкнути ліхтарик"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },

  controls: {
    position: "absolute",
    bottom: 50,
    left: 20,
    right: 20,
    alignItems: "center",
  },

  status: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },

  button: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    backgroundColor: "black",
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
  },
});
