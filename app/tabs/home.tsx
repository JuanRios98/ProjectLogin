import { View, Text, StyleSheet, TouchableOpacity,  ScrollView } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'

export default function HomeScreen() {

  const router = useRouter()

  return (
    <View style={styles.container}>

      <ScrollView style={styles.contenido}>

        <View>
          <Text style={styles.bienvenida}>Bienvenido... 👋</Text>
        </View>

        <TouchableOpacity
          style={styles.cardPrincipal}
          onPress={() => router.push('/tabs/compras')}
          activeOpacity={0.1}>

          <View style={styles.cardCompra}>
            <View>
              <Text style={styles.tituloPrincipal}>Nueva Compra</Text>
              <Text style={styles.subtituloPrincipal}>Registra una compra ahora</Text>
            </View>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="cart-plus" size={30} color="#1565c0" />
            </View>
          </View>
        </TouchableOpacity>

        <Text style={styles.tituloModulos}>Gestión de Módulos</Text>


        <View style={styles.gridClienteProducto}>
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('/tabs/clientes')}
          >
            <View style={[styles.circuloIcono, { backgroundColor: '#e3f2fd' }]}>
              <MaterialCommunityIcons name="account-group" size={26} color="#1565c0" />
            </View>
            <Text style={styles.tituloClienteProducto}>Clientes</Text>
            <Text style={styles.subTClienteProducto}>Base de datos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('/tabs/productos')}
          >
            <View style={[styles.circuloIcono, { backgroundColor: '#f3e5f5' }]}>
              <MaterialCommunityIcons name="package-variant-closed" size={26} color="#7b1fa2" />
            </View>
            <Text style={styles.tituloClienteProducto}>Productos</Text>
            <Text style={styles.subTClienteProducto}>Inventario</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.botonlogout}
          onPress={() => router.replace('/auth/login')}
        >
          <MaterialCommunityIcons name="logout" size={20} color="#d32f2f" />
          <Text style={styles.textoLogout}>Cerrar sesión</Text>
        </TouchableOpacity>

      </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fc',
  },
  contenido: {
    flex: 1,
    paddingHorizontal: 20,
  },
  bienvenida: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    paddingBlockStart: 20,
    paddingBlockEnd: 10,
  },
  cardCompra: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardPrincipal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  circuloIcono: {
    padding: 12,
    borderRadius: 50,
    marginBottom: 12,
  },
  tituloPrincipal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtituloPrincipal: {
    color: '#666',
    marginTop: 4,
    fontSize: 14,
  },
  iconCircle: {
    backgroundColor: '#f0f4ff',
    padding: 12,
    borderRadius: 15,
  },
  tituloModulos: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
    marginLeft: 5,
  },
  gridClienteProducto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  card: {
    backgroundColor: 'white',
    width: '47%',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  tituloClienteProducto: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  subTClienteProducto: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  botonlogout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ffcdd2',
    borderRadius: 15,
    backgroundColor: '#fff',
    marginTop: 20,
  },
  textoLogout: {
    color: '#d32f2f',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 15,
  }
})