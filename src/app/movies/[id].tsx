import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { movies } from "../../data/movies";

export default function MovieScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log("Could not open URL:", error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* POSTER */}

      <Image source={{ uri: movie.poster }} style={styles.poster} />

      {/* MAIN INFORMATION */}

      <Text style={styles.title}>{movie.title}</Text>

      <Text style={styles.info}>
        {movie.year} • {movie.duration} min
      </Text>

      <Text style={styles.rating}>⭐ {movie.rating}</Text>

      <Text style={styles.director}>Director: {movie.director}</Text>

      {/* DESCRIPTION */}

      <Text style={styles.sectionTitle}>Description</Text>

      <Text style={styles.description}>{movie.description}</Text>

      {/* TRAILER */}

      <Text style={styles.sectionTitle}>Trailer</Text>

      <TouchableOpacity
        style={styles.trailerButton}
        onPress={() => openLink(movie.trailer)}
      >
        <Text style={styles.trailerButtonText}>🎬 Watch trailer</Text>
      </TouchableOpacity>

      {/* CHARACTERS */}

      <Text style={styles.sectionTitle}>Characters</Text>

      {movie.characters.map((character) => (
        <View key={character.id} style={styles.characterCard}>
          <Text style={styles.characterName}>{character.name}</Text>

          <Text style={styles.characterActor}>Played by {character.actor}</Text>
        </View>
      ))}

      {/* FACTS */}

      <Text style={styles.sectionTitle}>Interesting facts</Text>

      {movie.facts.map((fact, index) => (
        <View key={`${movie.id}-fact-${index}`} style={styles.fact}>
          <Text style={styles.factBullet}>•</Text>

          <Text style={styles.factText}>{fact}</Text>
        </View>
      ))}

      {/* QUOTES */}

      <Text style={styles.sectionTitle}>Quotes</Text>

      {movie.quotes.map((quote) => (
        <View key={quote.id} style={styles.quoteCard}>
          <Text style={styles.quoteText}>"{quote.text}"</Text>

          <Text style={styles.quoteCharacter}>— {quote.character}</Text>
        </View>
      ))}

      {/* LINKS */}

      <Text style={styles.sectionTitle}>External links</Text>

      {movie.links.map((link) => (
        <TouchableOpacity
          key={link.url}
          style={styles.linkButton}
          onPress={() => openLink(link.url)}
        >
          <Text style={styles.linkText}>{link.title} →</Text>
        </TouchableOpacity>
      ))}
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
    paddingBottom: 40,
  },

  poster: {
    width: "100%",
    height: 480,
    borderRadius: 16,
    marginBottom: 20,
  },

  title: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },

  info: {
    color: "#aaaaaa",
    fontSize: 16,
    marginBottom: 8,
  },

  rating: {
    color: "#f0c674",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  director: {
    color: "#cccccc",
    fontSize: 16,
    marginBottom: 10,
  },

  sectionTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    marginTop: 25,
  },

  description: {
    color: "#cccccc",
    fontSize: 16,
    lineHeight: 24,
  },

  trailerButton: {
    backgroundColor: "#f0c674",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,
  },

  trailerButtonText: {
    color: "#101010",
    fontSize: 17,
    fontWeight: "bold",
  },

  characterCard: {
    backgroundColor: "#202020",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  characterName: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 5,
  },

  characterActor: {
    color: "#aaaaaa",
    fontSize: 14,
  },

  fact: {
    flexDirection: "row",
    marginBottom: 10,
  },

  factBullet: {
    color: "#f0c674",
    fontSize: 18,
    marginRight: 8,
  },

  factText: {
    flex: 1,
    color: "#cccccc",
    fontSize: 15,
    lineHeight: 22,
  },

  quoteCard: {
    backgroundColor: "#202020",
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
  },

  quoteText: {
    color: "#ffffff",
    fontSize: 17,
    fontStyle: "italic",
    lineHeight: 25,
  },

  quoteCharacter: {
    color: "#f0c674",
    fontSize: 14,
    marginTop: 10,
    textAlign: "right",
  },

  linkButton: {
    backgroundColor: "#202020",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  linkText: {
    color: "#f0c674",
    fontSize: 16,
    fontWeight: "bold",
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
