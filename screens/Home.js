import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const bannerImage = require("../assets/banner.png");

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.bannerContainer}>
        <Image source={bannerImage} style={styles.bannerImage} />
      </View>

      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>Welcome to Jollibee!</Text>
      </View>

      <View style={styles.aboutContainer}>
        <Text style={styles.sectionTitle}>About Jollibee</Text>
        <Text style={styles.aboutText}>
          Jollibee is a Filipino multinational chain of fast food restaurants,
          famous for its fried chicken, spaghetti, and burgers. With a
          commitment to delivering great taste and happiness, we have become a
          beloved brand in the Philippines and around the world.
        </Text>
      </View>

      <View style={styles.categoryContainer}>
        <Text style={styles.sectionTitle}>Our Bestsellers</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scrollContainer}
        >
          <TouchableOpacity style={styles.categoryCard}>
            <Image
              source={require("../assets/Burgers.png")}
              style={styles.categoryImage}
            />
            <Text style={styles.categoryText}>Burgers</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryCard}>
            <Image
              source={require("../assets/Chickenboy.png")}
              style={styles.categoryImage}
            />
            <Text style={styles.categoryText}>Chicken</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryCard}>
            <Image
              source={require("../assets/Jollyspaghetti.png")}
              style={styles.categoryImage}
            />
            <Text style={styles.categoryText}>Spaghetti</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryCard}>
            <Image
              source={require("../assets/Burgersteak.png")}
              style={styles.categoryImage}
            />
            <Text style={styles.categoryText}>Burger Steak</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.menuContainer}>
        <Text style={styles.sectionTitle}>Menu Items</Text>
        <ScrollView>
          <TouchableOpacity style={styles.menuCard}>
            <Image
              source={require("../assets/chickenjoy.png")}
              style={styles.categoryImage}
            />
            <View>
              <Text style={styles.menuText}>Chickenjoy</Text>
              <Text style={styles.menuDescription}>
                Crispy, juicy, and tender fried chicken served with gravy and
                drink of your choices.
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard}>
            <Image
              source={require("../assets/spaghetti.png")}
              style={styles.categoryImage}
            />
            <View>
              <Text style={styles.menuText}>Spaghetti</Text>
              <Text style={styles.menuDescription}>
                Sweet-style spaghetti topped with savory hotdog and cheese.
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard}>
            <Image
              source={require("../assets/burgsteak.png")}
              style={styles.categoryImage}
            />
            <View>
              <Text style={styles.menuText}>Burger Steak</Text>
              <Text style={styles.menuDescription}>
                Juicy burger patties smothered in savory mushroom gravy.
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.promotionContainer}>
        <Text style={styles.sectionTitle}>Special Promotions</Text>
        <View style={styles.promoCard}>
          <Text style={styles.promoText}>
            Buy 1 Get 1 on Burgers! Limited time only!
          </Text>
        </View>
        <View style={styles.promoCard}>
          <Text style={styles.promoText}>
            Free Fries on Orders Over 500 PHP!
          </Text>
        </View>
      </View>

      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>Follow Us:</Text>
        <View style={styles.socialLinks}>
          <Text style={styles.socialLink}>Facebook</Text>
          <Text style={styles.socialLink}>Instagram</Text>
          <Text style={styles.socialLink}>Twitter</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "whitesmoke",
  },
  bannerContainer: {
    width: "100%",
    height: height * 0.3,
    justifyContent: "center",
    alignItems: "center",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  welcomeContainer: {
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    marginTop: -40,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "red",
  },
  aboutContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "white",
  },
  aboutText: {
    fontSize: 16,
    color: "dimgray",
    lineHeight: 22,
  },
  categoryContainer: {
    marginVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "white",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "red",
    marginBottom: 10,
  },
  scrollContainer: {
    marginBottom: 15,
  },
  categoryCard: {
    width: 120,
    marginRight: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "whitesmoke",
    borderRadius: 10,
    padding: 10,
  },
  categoryImage: {
    width: 100,
    height: 100,
    resizeMode: "cover",
    borderRadius: 10,
  },
  categoryText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "500",
    color: "dimgray",
  },
  menuContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "white",
  },
  menuCard: {
    marginBottom: 15,
    backgroundColor: "whitesmoke",
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
  },
  menuText: {
    fontSize: 16,
    fontWeight: "600",
    color: "dimgray",
    marginLeft: 15,
  },
  menuDescription: {
    fontSize: 14,
    color: "gray",
    marginLeft: 15,
    marginTop: 5,
  },
  promotionContainer: {
    marginVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: "white",
  },
  promoCard: {
    backgroundColor: "whitesmoke",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  promoText: {
    fontSize: 16,
    fontWeight: "500",
    color: "red",
  },
  footerContainer: {
    paddingHorizontal: 15,
    paddingVertical: 20,
    backgroundColor: "white",
    marginTop: 15,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "dimgray",
  },
  socialLinks: {
    marginTop: 10,
  },
  socialLink: {
    fontSize: 14,
    color: "red",
    marginBottom: 5,
  },
});
