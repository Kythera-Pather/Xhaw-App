import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Pressable, ImageBackground, Linking } from 'react-native';
import { useNavigation, NavigationProp, CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, BottomTabParamList } from '../App';
import { FontAwesome as Icon } from '@expo/vector-icons';

type HomeScreenNavigationProp = CompositeNavigationProp<BottomTabNavigationProp<BottomTabParamList, 'Home'>, StackNavigationProp<RootStackParamList>>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const navLinks: { name: keyof RootStackParamList; label: string }[] = [
    { name: 'Home', label: 'Home' },
    // { name: 'SixMonthCourses', label: 'Six-Month Courses' },
    // { name: 'SixWeekCourses', label: 'Six-Week Courses' },
    { name: 'About', label: 'About' },
    // { name: 'FeeCalculator', label: 'Fee Calculator' },
    { name: 'Contact', label: 'Contact Us' },
  ];

  const handleNavigation = (screen: keyof RootStackParamList) => {
    navigation.navigate(screen);
  };

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't open URL", err));
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text style={styles.orgName}>Empowering the Nation</Text>
      </View>

      {/* Navigation */}
      <View style={styles.navMenu}>
        {navLinks.map(link => (
          <TouchableOpacity key={link.name} style={styles.navLink} onPress={() => handleNavigation(link.name)}>
            <Text style={styles.navLinkText}>{link.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hero Section */}
      <ImageBackground source={require('../assets/hero-background.jpg')} style={styles.hero} resizeMode="cover">
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Empowering the Nation Through Education</Text>
          <Text style={styles.heroSubtitle}>
            Transform your future with our specialized skills training programs designed for domestic workers and gardeners.
          </Text>
          <Pressable style={styles.btn} onPress={() => { /* Navigation to courses is commented out */ }}>
            <Text style={styles.btnText}>EXPLORE OUR COURSES</Text>
          </Pressable>
        </View>
      </ImageBackground>
      {/* Stats Section */}
      <View style={styles.stats}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Students Trained</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Courses Offered</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Years of Excellence</Text>
          </View>
        </View>
      </View>

      {/* Courses Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Popular Courses</Text>

        {/* Example Course Card */}
        <View style={styles.courseCard}>
          <Icon name="medkit" size={50} color="#CFB53B" />
          <Text style={styles.courseTitle}>First Aid Training</Text>
          <Text style={styles.courseText}>Learn essential life-saving skills with our comprehensive first aid course.</Text>
          <Pressable style={styles.btnOutline} onPress={() => { /* handleNavigation('SixMonthCourses') */ }}>
            <Text style={styles.btnOutlineText}>LEARN MORE</Text>
          </Pressable>
        </View>

        <Pressable style={[styles.btn, { marginTop: 20 }]} onPress={() => { /* handleNavigation('SixWeekCourses') */ }}>
          <Text style={styles.btnText}>VIEW ALL COURSES</Text>
        </Pressable>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.bodyText}>
          Founded in 2018 by Precious Radebe, Empowering the Nation provides domestic workers and gardeners with opportunities to upskill and improve their lives.
        </Text>
        <Pressable style={styles.btn} onPress={() => handleNavigation('About')}>
          <Text style={styles.btnText}>LEARN MORE ABOUT US</Text>
        </Pressable>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 Empowering the Nation. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  logo: { width: 50, height: 50, marginRight: 10 },
  orgName: { fontSize: 22, fontWeight: 'bold', color: '#004225' },
  navMenu: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', marginVertical: 10 },
  navLink: { margin: 5, padding: 8, backgroundColor: '#004225', borderRadius: 5 },
  navLinkText: { color: '#fff', fontSize: 14 },
  hero: { width: '100%', height: 300, justifyContent: 'center', alignItems: 'center' },
  heroOverlay: { backgroundColor: 'rgba(0,0,0,0.5)', width: '100%', height: 300, justifyContent: 'center', alignItems: 'center', padding: 20 },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 10 },
  heroSubtitle: { fontSize: 16, color: '#fff', textAlign: 'center', marginBottom: 20 },
  btn: { backgroundColor: '#004225', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 5 },
  btnText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  stats: { padding: 20, backgroundColor: '#CFB53B' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', flexWrap: 'wrap' },
  statCard: { alignItems: 'center', margin: 10 },
  statNumber: { fontSize: 28, fontWeight: 'bold', color: '#004225' },
  statLabel: { fontSize: 14, color: '#000' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#004225', marginBottom: 15, textAlign: 'center' },
  courseCard: { backgroundColor: '#D9D9D9', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 15 },
  courseTitle: { fontSize: 16, fontWeight: 'bold', color: '#CFB53B', marginVertical: 5 },
  courseText: { fontSize: 14, color: '#004225', textAlign: 'center', marginBottom: 10 },
  btnOutline: { backgroundColor: '#004225', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 5 },
  btnOutlineText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  bodyText: { fontSize: 14, color: '#002a18', textAlign: 'center', marginBottom: 10 },
  footer: { backgroundColor: '#002a18', padding: 20, alignItems: 'center' },
  footerText: { color: '#fff', fontSize: 12 },
});

export default HomeScreen;
