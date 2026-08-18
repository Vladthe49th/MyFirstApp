import { ScrollView, StyleSheet, Text, View } from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import MovieCard from "../../components/MovieCard";
import { franchises } from "../../data/franchises";
import { movies } from "../../data/movies";

export default function FranchiseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const franchise = franchises.find((item) => item.id === id);

  const franchiseMovies = movies.filter((movie) => movie.franchiseId === id);

  if (!franchise) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Franchise not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{franchise.name}</Text>

        <Text style={styles.description}>{franchise.description}</Text>

        <Text style={styles.sectionTitle}>Movies</Text>

        {franchiseMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onPress={() =>
              router.push({
                pathname: "/movies/[id]",
                params: {
                  id: movie.id,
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
  },

  title: {
    color: "#f0c674",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 15,
  },

  description: {
    color: "#cccccc",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },

  sectionTitle: {
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 18,
  },

  errorContainer: {
    flex: 1,
    backgroundColor: "#101010",
    justifyContent: "center",
    alignItems: "center",
  },

  errorText: {
    color: "#ffffff",
    fontSize: 20,
  },
});
