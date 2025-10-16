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

export default function SixWeekCourses() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Six-Week Courses</Text>
      <Text style={styles.paragraph}>
        These short courses offer practical skills and knowledge to enhance your
        capabilities. Perfect for those wanting to upskill quickly.
      </Text>

      <View style={styles.cardContainer}>
        {courses.map((course) => (
          <View key={course.id} style={styles.card}>
            <Image source={course.image} style={styles.image} />
            <Text style={styles.cardTitle}>{course.title}</Text>
            {course.features.map((f, i) => (
              <Text key={i} style={styles.feature}>
                • {f}
              </Text>
            ))}
            <Text style={styles.price}>{course.price}</Text>
            <TouchableOpacity style={styles.learnButton}>
              <Text style={styles.learnText}>Learn More</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <Text style={styles.subheading}>Why Choose our Six-Week Courses?</Text>
      <View style={styles.benefitsContainer}>
        {["Short Duration", "Affordable", "Certification", "Focused Learning"].map((b, i) => (
          <View key={i} style={styles.benefitBox}>
            <Text style={styles.benefitText}>{b}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", padding: 15 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  paragraph: { fontSize: 14, marginBottom: 10 },
  cardContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    backgroundColor: "#f4f4f4",
    borderRadius: 10,
    padding: 10,
    width: "48%",
    marginBottom: 15,
  },
  image: { width: "100%", height: 100, borderRadius: 10 },
  cardTitle: { fontWeight: "bold", marginVertical: 5 },
  feature: { fontSize: 12, color: "#555" },
  price: { color: "#b38b00", fontWeight: "bold", marginTop: 5 },
  learnButton: {
    backgroundColor: "#b38b00",
    borderRadius: 6,
    paddingVertical: 6,
    marginTop: 8,
  },
  learnText: { textAlign: "center", color: "#fff", fontSize: 13 },
  subheading: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
  benefitsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  benefitBox: {
    backgroundColor: "#eee",
    borderRadius: 10,
    padding: 10,
    width: "48%",
    marginBottom: 10,
  },
  benefitText: { textAlign: "center", fontWeight: "600" },
});
