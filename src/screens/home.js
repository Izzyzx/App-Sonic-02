import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';

export default function Home({ setIsLogged }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    if (username && password) {
      Alert.alert('Login bem-sucedido', 'Bem-vindo!');
      setIsLogged(true); // agora ele troca para a tela de notícias
    } else {
      Alert.alert('Erro', 'Preencha usuário e senha!');
    }
  };

  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/soniclogo.png')} 
        style={styles.logo}
      />

      <TextInput
        placeholder="Usuário"
        placeholderTextColor={"#ccc"}
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        placeholder="Senha"
        placeholderTextColor={"#ccc"}
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor:'#0f1d2cff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20 
  },
  logo: { 
    width: 260, 
    height: 120, 
    marginBottom: 20 
  },
  input: { 
    width: '100%',
    color:'#fff',
    borderWidth: 1, 
    borderColor: '#ffd000ff', 
    borderRadius: 8, 
    padding: 10, 
    marginBottom: 15 
  },
  button: { 
    backgroundColor: '#8a1212ff', 
    padding: 15, 
    borderRadius: 8, 
    width: '100%', 
    alignItems: 'center' 
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold' 
  },
});
