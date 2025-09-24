import React, { useState } from "react";
import { 
  View, Text, SafeAreaView, TouchableOpacity, TextInput, 
  Alert, StyleSheet, Image 
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { FlashList } from "@shopify/flash-list";
import { Ionicons } from "@expo/vector-icons";

const Stack = createNativeStackNavigator();

const transactions = [
  { id: "1", title: "Bebidas", subtitle: "Café e restaurante", amount: -150 },
  { id: "2", title: "Mercado", subtitle: "Mantimentos", amount: -250 },
  { id: "3", title: "Transferência rápida", subtitle: "Jõao", amount: 350 },
];

const contacts = [
  { id: "1", name: "Luiza", image: "https://avatar.iran.liara.run/public/34" },
  { id: "2", name: "Jõao", image: "https://avatar.iran.liara.run/public/8" },
  { id: "3", name: "Ana", image: "https://avatar.iran.liara.run/public/74" },
  { id: "4", name: "Marcos", image: "https://avatar.iran.liara.run/public/20" },
];

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.balanceTitle}>Saldo</Text>
        <Text style={styles.balanceAmount}>$18,500.00</Text>
        <Text style={styles.cardNumber}>**** **** **** 4312</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.btnText}>Adicionar dinheiro</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate("SendMoney")}
        >
          <Text style={styles.btnText}>Enviar dinheiro</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.btnText}>Depositar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.btnText}>Retirar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Histórico de Transações</Text>
      <FlashList
        data={transactions}
        estimatedItemSize={80}
        renderItem={({ item }) => (
          <View style={styles.transactionItem}>
            <Ionicons
              name={
                item.amount > 0 ? "arrow-down-circle" : "arrow-up-circle"
              }
              size={28}
              color={item.amount > 0 ? "green" : "red"}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.transactionTitle}>{item.title}</Text>
              <Text style={styles.transactionSubtitle}>{item.subtitle}</Text>
            </View>
            <Text
              style={[
                styles.transactionAmount,
                { color: item.amount > 0 ? "green" : "red" },
              ]}
            >
              {item.amount > 0 ? "+" : ""}
              ${item.amount}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

function SendMoneyScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        placeholder="Search"
        style={styles.searchInput}
      />
      <Text style={styles.sectionTitle}>Recente</Text>
      <View style={{ flexDirection: "row", marginBottom: 20 }}>
        {contacts.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={{ alignItems: "center", marginHorizontal: 10 }}
            onPress={() => navigation.navigate("Payment", { contact: c })}
          >
            <Image
              source={{ uri: c.image }}
              style={styles.contactImage}
            />
            <Text>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Outros pagamentos</Text>
      <View style={styles.otherPayments}>
        <TouchableOpacity style={styles.iconBox}>
          <Ionicons name="card" size={24} color="#333" />
          <Text>Cartões</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBox}>
          <Ionicons name="cash" size={24} color="#333" />
          <Text>Recarga</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBox}>
          <Ionicons name="bulb" size={24} color="#333" />
          <Text>Electricity</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function PaymentScreen({ route }) {
  const { contact } = route.params;
  const [value, setValue] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.balanceTitle}>Saldo da carteira</Text>
        <Text style={styles.balanceAmount}>$18,500.00</Text>
        <Text style={styles.cardNumber}>**** **** **** 4312</Text>
      </View>
      <Text style={styles.sectionTitle}>
        Enviar para {contact?.name}
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="numeric"
        value={value}
        onChangeText={setValue}
      />
      <TouchableOpacity
        style={[styles.actionButton, { marginTop: 20, width: "100%" }]}
        onPress={() => Alert.alert("Payment", `You sent $${value}`)}
      >
        <Text style={styles.btnText}>Confirmar pagamento</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SendMoney" component={SendMoneyScreen} />
        <Stack.Screen name="Payment" component={PaymentScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f8f8",
  },
  card: {
    backgroundColor: "#2a52be",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  balanceTitle: { color: "white", fontSize: 16 },
  balanceAmount: { color: "white", fontSize: 24, fontWeight: "bold" },
  cardNumber: { color: "white", marginTop: 5 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: "#2a52be",
    width: 190,
    height: 50,
    borderRadius:12,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },
  btnText: { color: "white", fontWeight: "bold" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  transactionTitle: { fontSize: 16, fontWeight: "bold" },
  transactionSubtitle: { color: "#777" },
  transactionAmount: { fontSize: 16, fontWeight: "bold" },
  searchInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
  },
  contactImage: { width: 50, height: 50, borderRadius: 25, marginBottom: 5 },
  otherPayments: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  iconBox: { alignItems: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 12,
    fontSize: 18,
    width: "100%",
  },
});

