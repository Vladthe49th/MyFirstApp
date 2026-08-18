import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import FranchiseCard from "../components/FranchiseCard";
import { franchises } from "../data/franchises";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>VlaDB</Text>

        <Text style={styles.subtitle}>Movie & Franchise Archive</Text>

        <Text style={styles.sectionTitle}>Franchises</Text>

        {franchises.map((franchise) => (
          <FranchiseCard
            key={franchise.id}
            franchise={franchise}
            onPress={() =>
              router.push({
                pathname: "/franchises/[id]",
                params: {
                  id: franchise.id,
                },
              })
            }
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },

  content: {
    padding: 20,
    paddingTop: 30,
  },

  logo: {
    color: "#f0c674",
    fontSize: 40,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#aaaaaa",
    fontSize: 16,
    marginTop: 4,
    marginBottom: 35,
  },

  sectionTitle: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 18,
  },
});
