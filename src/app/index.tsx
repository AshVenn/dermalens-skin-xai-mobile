import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>Projet Machine Learning</Text>

      <Text style={styles.title}>Skin Disease AI Assistant</Text>

      <Text style={styles.subtitle}>
        Application expérimentale pour la classification d’images cutanées avec
        un modèle EfficientNet-B0.
      </Text>

      <View style={styles.warningBox}>
        <Text style={styles.warningTitle}>Avertissement</Text>
        <Text style={styles.warningText}>
          Ce résultat ne constitue pas un diagnostic médical. En cas de doute,
          consultez un professionnel de santé qualifié.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/image-input")}
      >
        <Text style={styles.buttonText}>Analyser une image</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#F4F7FA",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E8F2FA",
    color: "#1261A0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontWeight: "700",
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#071A2B",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#1E293B",
    lineHeight: 24,
    marginBottom: 24,
  },
  warningBox: {
    backgroundColor: "#FFF4E6",
    borderLeftWidth: 4,
    borderLeftColor: "#E67E22",
    padding: 16,
    marginBottom: 28,
  },
  warningTitle: {
    fontWeight: "800",
    color: "#E67E22",
    marginBottom: 6,
  },
  warningText: {
    color: "#1E293B",
    lineHeight: 21,
  },
  button: {
    backgroundColor: "#1261A0",
    paddingVertical: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
});