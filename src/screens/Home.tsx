import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

export default function Home({ navigation }: any) {
  return (
    <View style={style.container}>

      <Text style={style.titulo}>🏠 Home</Text>

      <TouchableOpacity style={style.moduloCliente} onPress={() => navigation.navigate('Clientes')} >

        <Text style={style.icono}>👥</Text>
        <Text style={style.textoModulo}>Módulo de Clientes</Text>
        <Text style={style.descripcion}>
          Gestiona clientes, registros y consultas
        </Text>
      </TouchableOpacity>

      <View>
        <TouchableOpacity onPress={() => navigation.navigate('LoginProject')}>
          <Text style={style.cerrarSesion}>Cerrar Sesion</Text>
        </TouchableOpacity>
      </View>

    </View>
  )
}


const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dfefc0'
  },
  textoCliente: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',

  },
  moduloCliente: {
    backgroundColor: 'white',
    width: '90%',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 20,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    marginBottom: 30

  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    padding: 30,


  }, icono: {
    fontSize: 40,
    marginBottom: 10
  },

  textoModulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5
  },

  descripcion: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center'
  },
  cerrarSesion: {
    marginBlock: 300,
    backgroundColor: '#f08484',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 3,
    fontWeight: 'bold'
  }


})