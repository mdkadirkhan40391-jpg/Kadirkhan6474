import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [tagText, setTagText] = useState('');
  const [tags, setTags] = useState([]);

  const addTag = () => {
    if (tagText.trim() === '') return;
    setTags([...tags, { id: Date.now().toString(), text: tagText.trim() }]);
    setTagText('');
  };

  const removeTag = (id) => {
    setTags(tags.filter((tag) => tag.id !== id));
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>ট্যাগ যোগ করুন</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="ট্যাগ লিখুন..."
          placeholderTextColor="#94A3B8"
          value={tagText}
          onChangeText={setTagText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTag}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tags}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.tag} onPress={() => removeTag(item.id)}>
            <Text style={styles.tagText}>{item.text} ✕</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19', paddingTop: 60, paddingHorizontal: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#F8FAFC', marginBottom: 20 },
  inputRow: { flexDirection: 'row', marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(56,189,248,0.3)',
    backgroundColor: '#1E293B',
    color: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
  },
  addButton: { backgroundColor: '#38BDF8', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  addButtonText: { color: '#0B0F19', fontSize: 20, fontWeight: 'bold' },
  tag: { backgroundColor: '#1E293B', borderColor: '#38BDF8', borderWidth: 1, borderRadius: 20, paddingVertical: 6, paddingHorizontal: 12, margin: 4 },
  tagText: { color: '#F8FAFC', fontSize: 14 },
});
