import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  TextInput,
  StatusBar,
  SafeAreaView,
  Dimensions,
} from "react-native";
import axios from "axios";

const API = "http://192.168.31.6:5000/api/notes";
const { width } = Dimensions.get("window");

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [visible, setVisible] = useState(false);

  const loadNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const saveNote = async () => {
    if (!text.trim()) return;

    if (editingNote) {
      await axios.put(`${API}/${editingNote._id}`, { text });
    } else {
      await axios.post(API, { text });
    }

    setText("");
    setEditingNote(null);
    setVisible(false);
    loadNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadNotes();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>Notes</Text>
        <Text style={styles.subtitle}>Simple. Clean. Yours.</Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.note}>{item.text}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => {
                  setEditingNote(item);
                  setText(item.text);
                  setVisible(true);
                }}
              >
                <Text style={styles.edit}>✏ Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteNote(item._id)}>
                <Text style={styles.delete}>🗑 Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Floating Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setEditingNote(null);
          setText("");
          setVisible(true);
        }}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {editingNote ? "Edit Note" : "New Note"}
            </Text>

            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Write here..."
              multiline
              style={styles.input}
            />

            <TouchableOpacity onPress={saveNote} style={styles.saveBtn}>
              <Text style={styles.saveText}>
                {editingNote ? "Update" : "Save"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ecf0f3",
  },

  header: {
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#ecf0f3",
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
    borderRadius: 20,

    shadowColor: "#ffffff",
    shadowOffset: { width: -6, height: -6 },
    shadowOpacity: 1,
    shadowRadius: 6,

    elevation: 4,
  },

  note: {
    fontSize: 16,
    color: "#0f172a",
    marginBottom: 15,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  edit: {
    color: "#2563eb",
    fontWeight: "600",
  },

  delete: {
    color: "#dc2626",
    fontWeight: "600",
  },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#2563eb",
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
  },

  fabText: {
    color: "#fff",
    fontSize: 34,
  },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },

  modal: {
    backgroundColor: "#ecf0f3",
    borderRadius: 20,
    padding: 20,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },
   
  input: {
    minHeight: 120,
    backgroundColor: "#ecf0f3",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    textAlignVertical: "top",
  },

  saveBtn: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },

  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
