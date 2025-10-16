import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SixMonthCoursesScreen = () => {
  const courses = [
    {
      title: "First Aid",
      description: "Learn essential life-saving techniques for everyday emergencies.",
      price: "R1500",
      features: ["Certification", "Practical Training", "Experienced Instructors"],
      image: require("../assets/firstaid.jpg"),
    },
    {
      title: "Sewing",
      description: "Master the art of sewing and tailoring with practical workshops.",
      price: "R1500",
      features: ["Material Included", "Practical Classes", "Fashion Skills"],
      image: require("../assets/sewing.jpg"),
    },
    {
      title: "Landscaping",
      description: "Design outdoor spaces and learn modern landscaping techniques.",
      price: "R1500",
      features: ["Creative Design", "Hands-on Training", "Professional Tools"],
      image: require("../assets/landscaping.jpg"),
    },
    {
      title: "Life Skills",
      description: "Develop essential skills for personal growth and confidence.",
      price: "R1500",
      features: ["Communication", "Goal Setting", "Confidence Building"],
      image: require("../assets/lifeskills.jpg"),
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Six-Month Courses</Text>
        <Text style={styles.subText}>
          Our comprehensive six-month courses provide in-depth training and practical skills to help you excel in your chosen field.
        </Text>

        <View style={styles.courseGrid}>
          {courses.map((course, index) => (
            <View key={index} style={styles.card}>
              <Image source={course.image} style={styles.image} />
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseDesc}>{course.description}</Text>
              <Text style={styles.price}>{course.price}</Text>

              <View style={styles.featureList}>
                {course.features.map((item, i) => (
                  <Text key={i} style={styles.featureText}>• {item}</Text>
                ))}
              </View>

              <TouchableOpacity style={styles.learnButton}>
                <Text style={styles.learnText}>Learn More</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose our Six-Month Courses?</Text>
          <Text style={styles.sectionText}>
            Our six-month courses combine theoretical knowledge with hands-on experience, giving you the confidence to excel in your chosen field.
            All courses include certification upon completion, providing valuable credentials to enhance your career prospects.
          </Text>
          <TouchableOpacity style={styles.enrollButton}>
            <Text style={styles.enrollText}>ENROLL NOW</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SixMonthCoursesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
    marginLeft: 20,
    color: "#000",
  },
  subText: {
    fontSize: 14,
    color: "#444",
    marginHorizontal: 20,
    marginBottom: 10,
  },
  courseGrid: {
    paddingHorizontal: 16,
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    width: "47%",
    backgroundColor: "#333",
    borderRadius: 10,
    marginBottom: 16,
    padding: 10,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 10,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginTop: 6,
  },
  courseDesc: {
    fontSize: 12,
    color: "#ddd",
    marginVertical: 4,
  },
  price: {
    fontSize: 14,
    color: "#FFD700",
    fontWeight: "bold",
  },
  featureList: {
    marginTop: 5,
  },
  featureText: {
    fontSize: 12,
    color: "#ddd",
  },
  learnButton: {
    backgroundColor: "#DAA520",
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 8,
    alignItems: "center",
  },
  learnText: {
    color: "#fff",
    fontWeight: "600",
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 16,
  },
  enrollButton: {
    backgroundColor: "#CFA043",
    borderRadius: 8,
    alignItems: "center",
    paddingVertical: 10,
  },
  enrollText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
