import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/Home";
import PromosScreen from "./screens/Promos";
import OrderScreen from "./screens/Order";
import StoresScreen from "./screens/Stores";

const Tab = createBottomTabNavigator();

const iconMap = {
  Home: "home",
  Promos: "pricetag",
  Order: "fast-food",
  Stores: "location",
};

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const iconName = iconMap[route.name];
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "red",
          tabBarInactiveTintColor: "gray",
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Promos" component={PromosScreen} />
        <Tab.Screen name="Order" component={OrderScreen} />
        <Tab.Screen name="Stores" component={StoresScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
