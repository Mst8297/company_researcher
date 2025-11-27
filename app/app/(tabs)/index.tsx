import { ImageBackground } from "expo-image";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  ScrollView,
  Linking,
  StyleSheet,
  SafeAreaView,
} from "react-native";

const baseUrl = process.env.EXPO_PUBLIC_API_URL;

export default function IndexScreen() {
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const buildUrl = (company: string) => {
    const encoded = encodeURIComponent(company.trim());
    return `${baseUrl}/research/${encoded}`;
  };

  const handleSubmit = async () => {
    if (!companyName.trim()) {
      setError("Please enter a company name.");
      return;
    }
    if (!baseUrl) {
      setError("Backend URL is not configured. Check EXPO_PUBLIC_API_URL.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const url = buildUrl(companyName);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/background.png")}
      style={styles.image}
    >
      {/* Dark overlay to improve contrast */}
      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <Text style={styles.title}>Company Researcher</Text>
          <Text style={styles.subtitle}>
            Search for a company and get AI-powered insights.
          </Text>

          {/* Search area */}
          <View style={styles.searchContainer}>
            <TextInput
              value={companyName}
              onChangeText={setCompanyName}
              placeholder="Enter a company (e.g., IBM)"
              placeholderTextColor="#a5b4fc"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              onSubmitEditing={handleSubmit}
              returnKeyType="search"
            />

            <Pressable
              disabled={loading}
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.button,
                loading && styles.buttonDisabled,
                pressed && !loading && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>
                {loading ? "Searching..." : "Search"}
              </Text>
            </Pressable>
          </View>

          {/* Error */}
          {error ? <Text style={styles.error}>{error}</Text> : null}

          {/* Loading indicator */}
          {loading ? (
            <ActivityIndicator size="large" />
          ) : null}

          {/* Result card */}
          {!loading && result ? (
            <View style={styles.card}>
              {"company" in result ? (
                <Text style={styles.cardTitle}>{result.company}</Text>
              ) : null}       

              {"openai_response" in result ? (
                <>
                  <Text style={styles.sectionTitle}>AI Analysis</Text>
                  <Text style={styles.body}>{result.openai_response}</Text>
                </>
              ) : null}

              {Array.isArray(result.sources) && result.sources.length > 0 ? (
                <>
                  <Text style={styles.sectionTitle}>Sources</Text>
                  {result.sources.map((url: string, i: number) => (
                    <Text
                      key={i}
                      style={styles.link}
                      onPress={() => Linking.openURL(url)}
                    >
                      {url}
                    </Text>
                  ))}
                </>
              ) : null}
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(7, 10, 26, 0.7)", // dark overlay over background
  },
  safeArea: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#97f7f7ff",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#e5e7eb",
    textAlign: "center",
    marginBottom: 32,
  },
  searchContainer: {
    width: "100%",
    maxWidth: 600,
    marginBottom: 20,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#634ce4ff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#ffffff",
    backgroundColor: "rgba(15, 23, 42, 0.8)", // dark semi-transparent bg
    fontSize: 16,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    paddingVertical: 12,
    backgroundColor: "#1e88e5",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonDisabled: {
    backgroundColor: "#9ec7f1",
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
  error: {
    color: "#ff6b6b",
    marginTop: 4,
    marginBottom: 8,
    textAlign: "center",
  },
  card: {
    width: "100%",
    maxWidth: 800,
    marginTop: 16,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.5)",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    gap: 8,
  },
  cardTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 4,
  },
  sectionTitle: {
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 4,
    color: "#a1eafbff",
    fontSize: 14,
  },
  body: {
    lineHeight: 20,
    fontSize: 14,
    color: "#e5e7eb",
  },
  link: {
    color: "#bfdbfe",
    textDecorationLine: "underline",
    marginTop: 2,
  },
});
