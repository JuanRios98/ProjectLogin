import { Tabs } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { ClientesProvider } from 'context/contextClient'
import { ProductosProvider } from 'context/contextProduct'


export default function TabsLayout() {
  return (
    <ClientesProvider>
      <ProductosProvider>
      <Tabs
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1565c0'
          },
          headerTintColor: 'white',
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 22,
          },
          tabBarStyle: {
            backgroundColor: '#ffffff',
            height: 70,
            paddingBottom: 12,
            paddingTop: 8,
            borderTopWidth: 1,
            borderTopColor: '#f0f0f0',
            elevation: 4,
          },
          tabBarActiveTintColor: '#1565c0',
          tabBarInactiveTintColor: '#9e9e9e',
          tabBarLabelStyle: {
            fontSize: 10
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="home-variant" size={size} color={color} />
            )
          }}
        />

        <Tabs.Screen
          name="clientes"
          options={{
            title: 'Clientes',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="account-group" size={size} color={color} />
            )
          }}
        />

        <Tabs.Screen
          name="productos"
          options={{
            title: 'Productos',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="package-variant-closed" size={size} color={color} />
            )
          }}
        />

        <Tabs.Screen
          name="compras"
          options={{
            title: 'Compras',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="cart-arrow-down" size={size} color={color} />
            )
          }}
        />

        <Tabs.Screen
          name="historialC"
          options={{
            title: 'Historial',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="clipboard-text-clock-outline" size={size} color={color} />
            )
          }}
        />
      </Tabs>
      </ProductosProvider>
    </ClientesProvider>
  )
}