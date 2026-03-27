import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native';
import Home from '../screens/Home';
import LoginProject from '../screens/LoginProject';
import ClienteScreen from '../screens/ClienteScreen';


const Stack = createNativeStackNavigator();

export default function StackNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false}}>
                <Stack.Screen  name='LoginProject' component={LoginProject}/>
                <Stack.Screen name='Home' component={Home} />
                <Stack.Screen name= 'Clientes' component={ClienteScreen}/>
                
                
            </Stack.Navigator>
        </NavigationContainer>
    )
}