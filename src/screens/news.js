import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

const newsData = [
  {
    id: '1',
    title: 'Novo jogo do Sonic anunciado!',
    description: 'Sonic Adventure 3 está em desenvolvimento!',
    image: require('../../assets/sonicadv3.jpg'),
  },
  {
    id: '2',
    title: 'Filme do Sonic 4 confirmado!',
    description: 'Sonic e Knuckles retornam às telonas.',
    image: require('../../assets/sonic4.webp'),
  },
];

export default function News() {
  return (
    <View style={styles.container}>
      <FlatList
        data={newsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} resizeMode="cover" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 10,
    backgroundColor: '#0f1d2c',
  },

  card: { 
    backgroundColor: '#1a2a42',
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15, 
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },

  image: { 
    width: '100%', 
    height: 150, 
    borderRadius: 10, 
    marginBottom: 10 
  },

  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 5,
    color: '#ffd000', 
  },

  description: { 
    fontSize: 14, 
    color: '#ccc', 
  },
});
