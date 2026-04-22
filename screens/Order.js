import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

export default function Order() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Special Promotions</Text>

      <View style={styles.row}>
        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>My Favorite</Text>
          <Image source={require("../assets/favorite.png")} style={styles.categoryImage} />
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>New Products</Text>
          <Image source={require("../assets/newproducts.png")} style={styles.categoryImage} />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>Best Sellers</Text>
          <Image source={require("../assets/bestsellers.png")} style={styles.categoryImage} />
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>Family Meals</Text>
          <Image source={require("../assets/familymeals.png")} style={styles.categoryImage} />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>Super Meals</Text>
          <Image source={require("../assets/supermeals.png")} style={styles.categoryImage} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "red",
    marginBottom: 20,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  categoryContainer: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 10,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "red",
    marginBottom: 10,
  },
  categoryImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
    resizeMode: "cover",
  },
});
