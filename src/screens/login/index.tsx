import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { styles } from './styles';

export default function LoginScreen() {
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Password Guard</Text>
      <Text style={styles.subtitle}>Seu Cofre de Senhas</Text>

      <TextInput
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
}
