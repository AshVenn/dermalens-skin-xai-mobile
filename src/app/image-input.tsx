import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import { runApiInference } from "../services/apiInference";
import { setLatestPrediction } from "../services/predictionStore";

export default function ImageInputScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function pickImage() {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission refusée",
        "L'application a besoin d'accéder à la galerie."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  async function analyzeImage() {
    if (!imageUri) {
      Alert.alert("Image manquante", "Veuillez choisir une image d'abord.");
      return;
    }

    try {
      setLoading(true);

      const prediction = await runApiInference(imageUri);

      setLatestPrediction({
        imageUri,
        prediction,
      });

      setLoading(false);

      router.push("/result" as any);
    } catch (error) {
      setLoading(false);

      console.error(error);

      Alert.alert(
        "Erreur API",
        "Impossible d'obtenir une prédiction depuis le serveur. Vérifiez que l'API FastAPI est active."
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sélectionner une image</Text>

      <Text style={styles.description}>
        Choisissez une image depuis la galerie. L'image sera envoyée à l'API
        FastAPI pour obtenir une prédiction et une carte Grad-CAM.
      </Text>

      <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
        <Text style={styles.secondaryButtonText}>Choisir depuis la galerie</Text>
      </TouchableOpacity>

      {imageUri && <Image source={{ uri: imageUri }} style={styles.preview} />}

      <TouchableOpacity
        style={[styles.button, !imageUri && styles.disabledButton]}
        onPress={analyzeImage}
        disabled={!imageUri || loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Lancer l'analyse</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#F4F7FA",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#071A2B",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: "#1E293B",
    lineHeight: 22,
    marginBottom: 20,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#1261A0",
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  secondaryButtonText: {
    color: "#1261A0",
    fontWeight: "800",
  },
  preview: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
    marginBottom: 20,
    backgroundColor: "#D5DFEA",
  },
  button: {
    backgroundColor: "#1261A0",
    paddingVertical: 16,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#9CA3AF",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
});