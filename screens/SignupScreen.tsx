import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { FontAwesome } from "@expo/vector-icons";
import { RootStackParamList } from "../App";
import FormInput from "@components/FormInput";

export default function SignupScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [updates, setUpdates] = useState(false);

  const handleSignup = () => {
    // This is where you would normally add logic to create a user account.
    // After successful signup, we reset the navigation to the main app.
    navigation.reset({ index: 0, routes: [{ name: "Main" }] });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Your Account</Text>

        <TouchableOpacity style={styles.googleButton}>
          <FontAwesome name="google" size={20} color="#000" />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or</Text>

        <FormInput
          label="Email Address"
          placeholder="Enter your email address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <FormInput
          label="Password"
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.switchContainer}>
          <Switch
            value={updates}
            onValueChange={setUpdates}
            thumbColor={updates ? "#b38b00" : "#ccc"}
          />
          <Text style={styles.switchText}>Receive news, updates and deals</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By creating an account you agree to the{" "}
          <Text style={styles.link}>Terms of Services</Text> and{" "}
          <Text style={styles.link}>Privacy Policy</Text>.
        </Text>

        <Text style={styles.signupText}>
          Already have an account?{" "}
          <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
            Log in here
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
    width: "100%", // Ensure it takes full width to align left
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    width: "100%",
    marginBottom: 15,
  },
  googleText: {
    marginLeft: 10,
  },
  orText: {
    marginVertical: 10,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  switchText: {
    marginLeft: 10,
  },
  button: {
    backgroundColor: "#b38b00",
    paddingVertical: 12,
    borderRadius: 8,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  terms: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 10,
  },
  link: {
    color: "#b38b00",
    textDecorationLine: "underline",
  },
  signupText: {
    marginTop: 5,
  },
});
