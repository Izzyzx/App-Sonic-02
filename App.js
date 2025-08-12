import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './src/screens/home';
import News from './src/screens/news';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLogged ? (
          <Stack.Screen name="Login">
            {props => <Home {...props} setIsLogged={setIsLogged} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Noticias" component={News} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
