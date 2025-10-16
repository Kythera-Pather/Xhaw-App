import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";

const courses = [
  {
    id: 1,
    title: "Child Minding",
    price: "R750",
    features: ["Short Duration", "Certification", "Practical Focus"],
    image: require("../assets/childminding.jpg"),
  },
  {
    id: 2,
    title: "Cooking",
    price: "R750",
    features: ["Basic Dishes", "Hygiene Skills", "Practical Cooking"],
    image: require("../assets/cooking.jpg"),
  },
  {
    id: 3,
    title: "Garden Maintenance",
    price: "R750",
    features: ["Plant Care", "Lawn Maintenance", "Outdoor Design"],
    image: require("../assets/garden.jpg"),
  },
];

export default function FeeCalculator() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Fee Calculator</Text>
      <Text style={styles.paragraph}>
        This is the Fee Calculator screen. Components for calculating fees will be added here.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", padding: 15 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  paragraph: { fontSize: 14, marginBottom: 20 },
});
