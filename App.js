import React from "react";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { FlatList } from "react-native";
import { Card, Text, Image } from "react-native-elements";
import styles from "./styles";

const DATA = [
  { id: "1", title: "Pupusas", calories: "350 kcal", src: require("./src/img/pupusa.jpg") },
  { id: "2", title: "Tamal de Elote", calories: "280 kcal", src: require("./src/img/tamal.jpg") },
  { id: "3", title: "Yuca Frita con Chicharrón", calories: "450 kcal", src: require("./src/img/yuca.jpg") },
];

const Item = ({ title, calories, img }) => (
  <Card containerStyle={styles.card}>
    <Image source={img} style={styles.image} resizeMode="cover" />
    <Card.Title style={styles.title}>{title}</Card.Title>
    <Text style={styles.calories}>{calories}</Text>
  </Card>
);

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Item title={item.title} calories={item.calories} img={item.src} />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}