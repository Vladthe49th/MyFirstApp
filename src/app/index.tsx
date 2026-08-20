import React, { useState } from "react";
import {
  View,
  Text,
  Button,
  FlatList,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";

import { jsonApi } from "../../lib/json-api"; 

interface Post {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

const RestScreen = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const getPostsHandle = async () => {
    try {
      setLoading(true);
      const res = await jsonApi.get("posts");
      console.log("Status:", res.status);
      setPosts(res.data);
    } catch (error) {
      console.error(error);
      Alert.alert("CAN`T LOAD POSTS!!!");
    } finally {
      setLoading(false);

  const updatePostHandle = async () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert("WARNING", "Fill title and body");
      return;
    }

    try {
      setLoading(true);

      const res = await jsonApi.post("posts", {
        title: title.trim(),
        body: body.trim(),
        userId: 1, 
      });

      console.log("Status:", res.status);
      console.log("Created/Updated post:", res.data);


      setPosts((prev) => [res.data, ...prev]);


      setTitle("");
      setBody("");

      Alert.alert("Great,", `Post added(id: ${res.data.id})`);
    } catch (error) {
      console.error(error);
      Alert.alert("Not great,", "No post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
     
      <Text style={styles.formTitle}>Form to make post</Text>

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor="#888"
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Body"
        value={body}
        onChangeText={setBody}
        multiline
        numberOfLines={4}
        placeholderTextColor="#888"
      />

      <View style={styles.buttonsRow}>
        <Button title="Get posts" onPress={getPostsHandle} />
        <View style={{ width: 12 }} />
        <Button title="Send POST (update)" onPress={updatePostHandle} />
      </View>

  
      <View style={styles.container}>
        {loading && posts.length === 0 ? (
          <ActivityIndicator size="large" color="#940e30" />
        ) : (
          <FlatList
            data={posts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.listItem}>
                <Text style={styles.listItemUserId}>
                  UserId: {item.userId ?? "—"}
                </Text>
                <Text style={styles.listItemId}>PostId: {item.id}</Text>
                <Text style={styles.listItemText}>{item.title}</Text>
                <Text style={styles.listItemBody}>{item.body}</Text>
              </View>
            )}
            ListEmptyComponent={
              !loading ? (
                <Text
                  style={{ textAlign: "center", marginTop: 40, color: "#888" }}
                >
                  Press get posts or send a new one
                </Text>
              ) : null
            }
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#940e30",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  buttonsRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  container: {
    flex: 1,
  },
  listItem: {
    padding: 16,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#940e30",
    marginVertical: 8,
    backgroundColor: "#f9f9f9",
  },
  listItemId: {
    fontSize: 11,
    color: "#666",
  },
  listItemUserId: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 2,
  },
  listItemText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
  },
  listItemBody: {
    fontSize: 15,
    fontWeight: "500",
    color: "#238a23",
    marginTop: 6,
  },
});

export default RestScreen;
