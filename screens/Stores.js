import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";

export default function Stores() {
  const [address, setAddress] = useState("enter your adress!");

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Find a Jollibee near you!</Text>

      <TextInput
        style={styles.input}
        placeholder=""
        value={address}
        onChangeText={setAddress}
      />

      <TouchableOpacity style={styles.searchButton}>
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 15,
  },
  text: {
    fontSize: 18,
    fontWeight: "600",
    color: "red",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    height: 40,
    borderColor: "red",
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingLeft: 10,
  },
  searchButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 20,
    alignItems: "center",
  },
  searchButtonText: {
    color: "white",
    fontSize: 16,
  },
});
