import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import Ionicons from "@expo/vector-icons/Ionicons";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import HomeScreen from "./screens/HomeScreen"; // Import the new Home screen
import CoursesScreen from "./screens/CoursesScreen"; // Import the new Courses screen
import QuotesScreen from "./screens/QuotesScreen"; // Import the new Quotes screen
import ContactScreen from "./screens/ContactScreen"; // Import the new Contact screen

export type BottomTabParamList = {
  Home: undefined;
  Courses: undefined;
  Quotes: undefined;
  Contact: undefined;
};

export type RootStackParamList = {
  Main: undefined;
  Login: undefined;
  Signup: undefined;
  About: undefined;
  Home: undefined; // Add Home here for navigation from within the stack
  Contact: undefined; // Add Contact here for navigation from within the stack
};

const Tab = createBottomTabNavigator<BottomTabParamList>();
const Stack = createStackNavigator<RootStackParamList>();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") {
            iconName = "home-outline";
          } else if (route.name === "Courses") iconName = "book-outline";
          else if (route.name === "Quotes") iconName = "chatbubbles-outline";
          else if (route.name === "Contact") iconName = "call-outline";
          else {
            iconName = "alert-circle-outline"; // Fallback icon
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#b38b00",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: { paddingBottom: 5, height: 60 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Courses" component={CoursesScreen} />
      <Tab.Screen name="Quotes" component={QuotesScreen} />
      <Tab.Screen name="Contact" component={ContactScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={BottomTabs} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="About" component={ContactScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
