import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Contact = {
  id: number;
  name: string;
  phone: string;
};

export default function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 1,
      name: "Кратос Зевсович",
      phone: "+380 99 123 45 67",
    },
  ]);

  const addContact = () => {
    if (!name.trim() || !phone.trim()) {
      return;
    }

    const newContact: Contact = {
      id: Date.now(),
      name: name.trim(),
      phone: phone.trim(),
    };

    setContacts([...contacts, newContact]);

    setName("");
    setPhone("");
  };

  const deleteContact = (id: number) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мои контакты</Text>

      <TextInput
        style={styles.input}
        placeholder="Имя"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Телефон"
        value={phone}
        onChangeText={setPhone}
      />

      <Button title="Добавить контакт" onPress={addContact} />

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>{item.phone}</Text>

            <Button title="Удалить" onPress={() => deleteContact(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },

  card: {
    padding: 15,
    marginTop: 15,
    borderWidth: 1,
  },
});
