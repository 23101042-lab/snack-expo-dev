import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Modal,
  TouchableOpacity,
  Pressable,
} from "react-native";

export default function Order() {
  const [visible, setVisible] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);

  const handlePress = (promo) => {
    setSelectedPromo(promo);
    setVisible(true);
  };

  const promoDetails = {
    fries: {
      title: "Crispy Bucket Fries",
      description: "Get a bucket of our signature crispy fries for only ₱100! Perfect for sharing.",
      image: require("../assets/fries.png"),
    },
    bucket: {
      title: "Bucket Meal",
      description: "Enjoy a hearty meal with our Bucket Meal for only ₱500. Comes with Chickenjoy, rice, drinks, and more!",
      image: require("../assets/chickenbucket.png"),
    },
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Special Promotions</Text>

      <TouchableOpacity style={styles.promoCard} onPress={() => handlePress("fries")}>
        <View style={styles.textContainer}>
          <Text style={styles.promoTitle}>Crispy Bucket Fries</Text>
          <Text style={styles.promoDescription}>
            Get a bucket of our signature crispy fries for only ₱100! Perfect for sharing.
          </Text>
        </View>
        <Image source={require("../assets/fries.png")} style={styles.promoImage} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.promoCard} onPress={() => handlePress("bucket")}>
        <View style={styles.textContainer}>
          <Text style={styles.promoTitle}>Bucket Meal</Text>
          <Text style={styles.promoDescription}>
            Enjoy a hearty meal with our Bucket Meal for only ₱500.
          </Text>
        </View>
        <Image source={require("../assets/chickenbucket.png")} style={styles.promoImage} />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.drawer}>
            <Text style={styles.drawerTitle}>
              {promoDetails[selectedPromo]?.title}
            </Text>
            <Image source={promoDetails[selectedPromo]?.image} style={styles.drawerImage} />
            <Text style={styles.drawerDescription}>
              {promoDetails[selectedPromo]?.description}
            </Text>

            <Pressable style={styles.orderButton} onPress={() => setVisible(false)}>
              <Text style={styles.orderButtonText}>Order Now</Text>
            </Pressable>

            <Pressable style={styles.closeButton} onPress={() => setVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  promoCard: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
    elevation: 2,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "red",
    marginBottom: 5,
  },
  promoDescription: {
    fontSize: 14,
    color: "black",
  },
  promoImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    resizeMode: "cover",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "white",
  },
  drawer: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "red",
    marginBottom: 10,
  },
  drawerImage: {
    width: 150,
    height: 150,
    borderRadius: 15,
    marginBottom: 15,
  },
  drawerDescription: {
    fontSize: 16,
    color: "black",
    textAlign: "center",
    marginBottom: 20,
  },
  orderButton: {
    backgroundColor: "red",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 10,
  },
  orderButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  closeButton: {
    backgroundColor: "lightgray",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  closeButtonText: {
    color: "black",
    fontWeight: "600",
    fontSize: 16,
  },
});
