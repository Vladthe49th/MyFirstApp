import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
}

export default function MovieCard({ movie, onPress }: MovieCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: movie.poster }} style={styles.poster} />

      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>

        <Text style={styles.movieInfo}>
          {movie.year} {movie.duration} min
        </Text>

        <Text style={styles.rating}>{movie.rating}</Text>

        <Text style={styles.description} numberOfLines={3}>
          {movie.description}
        </Text>

        <Text style={styles.button}>View movie →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#202020",
    borderRadius: 16,
    marginBottom: 14,
    padding: 10,
    overflow: "hidden",
  },

  poster: {
    width: 110,
    height: 165,
    borderRadius: 10,
  },

  info: {
    flex: 1,
    padding: 8,
    paddingLeft: 14,
  },

  title: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 6,
  },

  movieInfo: {
    color: "#aaaaaa",
    fontSize: 14,
    marginBottom: 5,
  },

  rating: {
    color: "#f0c674",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 8,
  },

  description: {
    color: "#cccccc",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },

  button: {
    color: "#f0c674",
    fontSize: 14,
    fontWeight: "bold",
  },
});
