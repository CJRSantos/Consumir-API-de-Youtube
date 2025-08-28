import React, { useState } from "react";
import { ActivityIndicator, FlatList, Image, Linking, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useYoutube } from "../../hooks/useYoutube";

export default function HomeScreen() {
  const [query, setQuery] = useState("react native"); // búsqueda inicial
  const { videos, loading, error } = useYoutube(query);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎥 YouTube Search</Text>
      <TextInput
        style={styles.input}
        placeholder="Buscar en YouTube..."
        value={query}
        onChangeText={setQuery}
      />

      {loading && <ActivityIndicator size="large" color="red" />}
      {error && <Text style={{ color: "red" }}>Error: {error}</Text>}

      <FlatList
        data={videos}
        keyExtractor={(item) => item.id.videoId}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${item.id.videoId}`)}
          >
            <Image
              source={{ uri: item.snippet.thumbnails.medium.url }}
              style={styles.thumbnail}
            />
            <View style={styles.info}>
              <Text style={styles.videoTitle}>{item.snippet.title}</Text>
              <Text style={styles.channel}>{item.snippet.channelTitle}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10, borderRadius: 8 },
  card: { flexDirection: "row", marginBottom: 15 },
  thumbnail: { width: 120, height: 90, borderRadius: 8 },
  info: { flex: 1, marginLeft: 10 },
  videoTitle: { fontSize: 14, fontWeight: "bold" },
  channel: { fontSize: 12, color: "#666" },
});
