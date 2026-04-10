import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native'
import React from 'react'

interface Props {
  nombre: string
  apellido: string
  correo: string
  onChangeNombre: (text: string) => void
  onChangeApellido: (text: string) => void
  onChangeCorreo: (text: string) => void
  onSubmit: () => void
  isEdit?: boolean
}

export default function ClienteForm({
  nombre,
  apellido,
  correo,
  onChangeNombre,
  onChangeApellido,
  onChangeCorreo,
  onSubmit,
  isEdit
}: Props) {
  return (
    <View>
      <TextInput placeholder="Nombre" style={styles.input} value={nombre} onChangeText={onChangeNombre} />
      <TextInput placeholder="Apellido" style={styles.input} value={apellido} onChangeText={onChangeApellido} />
      <TextInput placeholder="Correo" style={styles.input} value={correo} onChangeText={onChangeCorreo} />

      <TouchableOpacity style={styles.boton} onPress={onSubmit}>
        <Text style={styles.texto}>
          {isEdit ? 'Guardar cambios' : 'Crear Cliente'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12
  },
  boton: {
    backgroundColor: '#1565c0',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center'
  },
  texto: {
    color: '#FFF',
    fontWeight: 'bold'
  }
})