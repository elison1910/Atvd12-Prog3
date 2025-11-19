import React, { useEffect, useState } from "react";
import {StyleSheet, Text, View, TouchableOpacity, ScrollView, ActivityIndicator} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://economia.awesomeapi.com.br/json/all");
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.log("Erro ao buscar API:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>My Wallet</Text>
        <Ionicons name="notifications-outline" size={24} color="#000" />
      </View>

      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Current balance</Text>
        <Text style={styles.balanceValue}>$ 3,635</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyText}>Buy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sellButton}>
          <Text style={styles.sellText}>Sell</Text>
        </TouchableOpacity>
      </View>

      {/* Currency List */}
      <ScrollView style={styles.listContainer}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#6C00FF"
            style={{ marginTop: 40 }}
          />
        ) : (
          Object.keys(data).map((key) => {
            const item = data[key];

            const variation = parseFloat(item.pctChange);
            const isPositive = variation >= 0;
            let color = "#FF3333"; 

            if (isPositive) {
              color = "#00AA55"; 
            }

            return (
              <View key={key} style={styles.card}>
                <View style={styles.cardLeft}>
                  <View style={styles.iconCircle}>
                    <Text style={styles.currencySymbol}>{item.code}</Text>
                  </View>
                  <Text style={styles.currencyCode}>{item.code}</Text>
                </View>

                <View style={styles.cardRight}>
                  <Text style={styles.text}>
                    1 {item.code} = R$ {parseFloat(item.ask).toFixed(2)}
                  </Text>
                  <Text style={[styles.usdValue, { color }]}>
                    {isPositive ? "+" : ""}
                    {variation.toFixed(2)}%
                  </Text>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      <View style={styles.navbar}>
        <Ionicons name="home-outline" size={24} color="#6C00FF" />
        <Ionicons name="swap-horizontal-outline" size={24} color="#999" />
        <Ionicons name="settings-outline" size={24} color="#999" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F1FB",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  balanceContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  balanceLabel: {
    fontSize: 14,
    color: "#888",
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: "700",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  buyButton: {
    backgroundColor: "#6C00FF",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  sellButton: {
    backgroundColor: "#EDE4FF",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  buyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  sellText: {
    color: "#6C00FF",
    fontSize: 16,
    fontWeight: "600",
  },
  listContainer: {
    marginTop: 25,
  },
  card: {
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconCircle: {
    backgroundColor: "#6C00FF",
    width: 35,
    height: 35,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  currencySymbol: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardRight: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 16,
    fontWeight: "600",
  },
  usdValue: {
    fontSize: 12,
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 15,
    borderRadius: 30,
    marginTop: 10,
  },
});
