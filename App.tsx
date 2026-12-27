import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type CredencialProps = {
  titulo: string;
  senha: string;
};

function Credencial({ titulo, senha }: CredencialProps) {
  const [visivel, setVisivel] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>{titulo}</Text>
        <Text style={styles.password}>{visivel ? senha : '••••••••'}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={(visivel ? 'Ocultar senha de ' : 'Mostrar senha de ') + titulo}
        onPress={() => setVisivel(anterior => !anterior)}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.65 }]}
      >
        <Text style={styles.action}>{visivel ? 'Ocultar' : 'Mostrar'}</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="light" />
      <Text style={styles.brand}>PasswordGuard</Text>
      <Text style={styles.heading}>Meu cofre</Text>
      <Text style={styles.note}>Demonstração com senhas fictícias</Text>
      <Credencial titulo="E-mail pessoal" senha="Exemplo-01" />
      <Credencial titulo="Faculdade" senha="Exemplo-02" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#091512' },
  content: { paddingTop: 82, paddingHorizontal: 20, paddingBottom: 50, gap: 14 },
  brand: { color: '#72E7BB', fontWeight: '700', fontSize: 18, marginBottom: 22 },
  heading: { color: '#FAFFFC', fontSize: 36, fontWeight: '700' },
  note: { color: '#AFC5BE', fontSize: 15, marginBottom: 14 },
  card: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12,
    backgroundColor: '#142823', padding: 18, borderRadius: 18,
  },
  info: { flexGrow: 1, gap: 8 },
  title: { color: '#FAFFFC', fontSize: 17, fontWeight: '600' },
  password: { color: '#BDD5CD', fontSize: 16, letterSpacing: 1 },
  button: { paddingHorizontal: 15, paddingVertical: 14, backgroundColor: '#24483C', borderRadius: 14 },
  action: { color: '#95F6CF', fontSize: 15, fontWeight: '600' },
});
