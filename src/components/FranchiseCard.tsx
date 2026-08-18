import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Franchise } from "../types/movie";

interface FranchiseCardProps {
  franchise: Franchise;
  onPress: () => void;
}

export default function FranchiseCard({
  franchise,
  onPress,
}: FranchiseCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{franchise.name}</Text>

      <Text style={styles.description}>{franchise.description}</Text>

      <Text style={styles.button}>Open franchise →</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#202020",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },

  title: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    color: "#cccccc",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 15,
  },

  button: {
    color: "#f0c674",
    fontSize: 16,
    fontWeight: "bold",
  },
});
