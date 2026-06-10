import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function ExplanationScreen() {
  const params = useLocalSearchParams<{
    predictedClass: string;
    confidence: string;
  }>();

  const predictedClass = params.predictedClass;
  const confidence = Number(params.confidence);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Explication générale</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Classe analysée</Text>
        <Text style={styles.predictedClass}>{predictedClass}</Text>
        <Text style={styles.confidence}>
          Confiance du modèle : {(confidence * 100).toFixed(2)}%
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Interprétation</Text>
        <Text style={styles.text}>
          Cette section sera plus tard connectée à un module RAG en ligne. Elle
          affichera des informations générales et pédagogiques sur la classe
          prédite.
        </Text>
      </View>

      <View style={styles.warningBox}>
        <Text style={styles.warningTitle}>Important</Text>
        <Text style={styles.warningText}>
          Cette application ne remplace pas une consultation médicale. Le modèle
          peut se tromper, surtout lorsque les images sont floues, mal cadrées,
          ou différentes des données d'entraînement.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FA",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#071A2B",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: "#1261A0",
  },
  label: {
    color: "#64748B",
    fontWeight: "700",
    marginBottom: 6,
  },
  predictedClass: {
    fontSize: 22,
    fontWeight: "900",
    color: "#071A2B",
  },
  confidence: {
    marginTop: 8,
    color: "#168A5B",
    fontWeight: "800",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#071A2B",
    marginBottom: 8,
  },
  text: {
    color: "#1E293B",
    lineHeight: 22,
  },
  warningBox: {
    backgroundColor: "#FFF4E6",
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#E67E22",
  },
  warningTitle: {
    color: "#E67E22",
    fontWeight: "900",
    marginBottom: 6,
  },
  warningText: {
    color: "#1E293B",
    lineHeight: 22,
  },
});