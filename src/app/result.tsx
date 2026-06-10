import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router } from "expo-router";

import { getLatestPrediction } from "../services/predictionStore";

export default function ResultScreen() {
  const stored = getLatestPrediction();

  if (!stored) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.errorTitle}>Aucun résultat disponible</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/image-input" as any)}
        >
          <Text style={styles.buttonText}>Analyser une image</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { imageUri, prediction } = stored;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Résultat de l'analyse</Text>

      <Text style={styles.sectionTitle}>Image originale</Text>
      <Image source={{ uri: imageUri }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.label}>Classe prédite</Text>
        <Text style={styles.prediction}>{prediction.topClass}</Text>

        <Text style={styles.confidence}>
          Confiance : {(prediction.confidence * 100).toFixed(2)}%
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Top 3 prédictions</Text>

        {prediction.topK.map((item, index) => (
          <View key={`${item.className}-${index}`} style={styles.row}>
            <Text style={styles.rowText}>
              {index + 1}. {item.className}
            </Text>
            <Text style={styles.rowScore}>
              {(item.confidence * 100).toFixed(2)}%
            </Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Carte Grad-CAM</Text>
      <Image
        source={{ uri: prediction.heatmapDataUri }}
        style={styles.heatmap}
      />

      <View style={styles.warningBox}>
        <Text style={styles.warningTitle}>Avertissement</Text>
        <Text style={styles.warningText}>{prediction.warning}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/explanation" as any,
            params: {
              predictedClass: prediction.topClass,
              confidence: prediction.confidence.toString(),
            },
          })
        }
      >
        <Text style={styles.buttonText}>Voir explication générale</Text>
      </TouchableOpacity>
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
  emptyContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#F4F7FA",
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#071A2B",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#071A2B",
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: 240,
    resizeMode: "cover",
    marginBottom: 16,
    backgroundColor: "#D5DFEA",
  },
  heatmap: {
    width: "100%",
    height: 280,
    resizeMode: "contain",
    marginBottom: 16,
    backgroundColor: "#111827",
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
  prediction: {
    fontSize: 24,
    fontWeight: "900",
    color: "#071A2B",
  },
  confidence: {
    marginTop: 8,
    color: "#168A5B",
    fontWeight: "800",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  rowText: {
    color: "#1E293B",
    flex: 1,
    paddingRight: 10,
  },
  rowScore: {
    color: "#1261A0",
    fontWeight: "800",
  },
  warningBox: {
    backgroundColor: "#FFF4E6",
    padding: 14,
    marginBottom: 16,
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
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#1261A0",
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#071A2B",
    marginBottom: 16,
  },
});