import { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, Button, Pressable,
  Switch, Alert, FlatList, StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Halo-halo' },
  { id: '5', name: 'Pancit' },
];

const LIGHT = { bg: '#ffffff', text: '#222222', input: '#ffffff', border: '#999999', item: '#eeeeee' };
const DARK = { bg: '#121212', text: '#eeeeee', input: '#1e1e1e', border: '#555555', item: '#1e1e1e' };

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode ? DARK : LIGHT;
  const inputStyle = [styles.input, { backgroundColor: theme.input, borderColor: theme.border, color: theme.text }];

  const showAlert = () => {
    Alert.alert('Hello!', 'You pressed the alert button.', [{ text: 'OK' }]);
  };

  // Everything above the list goes in the header so the whole screen scrolls as one list.
  // It is a JSX element (not a component function) so the TextInputs keep focus while typing.
  const header = (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>Input Lab</Text>

      {/* 1. TextInput with state */}
      <Text style={[styles.label, { color: theme.text }]}>Your name</Text>
      <TextInput
        style={inputStyle}
        value={name}
        onChangeText={setName}
        placeholder="Type your name"
        placeholderTextColor="#888"
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name || 'stranger'}!
      </Text>

      {/* 2. TextInput props */}
      <Text style={[styles.label, { color: theme.text }]}>Age (numeric keyboard)</Text>
      <TextInput
        style={inputStyle}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor="#888"
        keyboardType="numeric"
        maxLength={3}
      />

      <Text style={[styles.label, { color: theme.text }]}>Password (secureTextEntry)</Text>
      <TextInput
        style={inputStyle}
        value={password}
        onChangeText={setPassword}
        placeholder="Hidden text"
        placeholderTextColor="#888"
        secureTextEntry
      />

      <Text style={[styles.label, { color: theme.text }]}>Notes (multiline)</Text>
      <TextInput
        style={[inputStyle, styles.multiline]}
        value={notes}
        onChangeText={setNotes}
        placeholder="Write a few lines..."
        placeholderTextColor="#888"
        multiline
      />

      {/* 3. Counter with Button */}
      <Text style={[styles.label, { color: theme.text }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount(count - 1)} color="#555555" />
        <Text style={[styles.count, { color: theme.text }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} color="#555555" />
      </View>

      {/* 4. Pressable: color changes while pressed; tap resets counter */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? '#8a8a8a' : '#333333' },
        ]}
      >
        {({ pressed }) => (
          <Text style={styles.pressableText}>
            {pressed ? 'Releasing resets...' : 'Reset counter (Pressable)'}
          </Text>
        )}
      </Pressable>

      {/* 5. Switch for Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* 6. Alert */}
      <Button title="Show Alert" onPress={showAlert} color="#555555" />

      <Text style={[styles.sectionTitle, { color: theme.text }]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
        <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

        {/* 7. FlatList with renderItem and keyExtractor */}
        <FlatList
          data={FOODS}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={[styles.foodItem, { backgroundColor: theme.item }]}>
              <Text style={{ color: theme.text }}>{index + 1}. {item.name}</Text>
            </View>
          )}
          ListHeaderComponent={header}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 13, marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 16 },
  multiline: { height: 80, textAlignVertical: 'top' },
  greeting: { fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  count: { fontSize: 28, fontWeight: 'bold' },
  pressable: { marginTop: 16, padding: 12, borderRadius: 8, alignItems: 'center' },
  pressableText: { color: '#ffffff', fontWeight: 'bold' },
  switchRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginVertical: 16,
  },
  switchLabel: { fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 24, marginBottom: 8 },
  foodItem: { padding: 10, borderRadius: 6, marginBottom: 8 },
});