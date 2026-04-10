import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native'
import React from 'react'

interface Props {
  nombre: string
  descripcion: string
  valorUnitario: string
stock: string
  onChangeNombre: (text: string) => void
  onChangeDescripcion: (text: string) => void
  onChangeValorUnitario: (text: string) => void
  onChangeStock: (text: string) => void
  onSubmit: () => void
  isEdit?: boolean
}

export default function ProductoForm({
  nombre,
  descripcion,
  valorUnitario,
  stock,
  onChangeNombre,
  onChangeDescripcion,
  onChangeValorUnitario,
  onChangeStock,
  onSubmit,
  isEdit
}: Props) {
  return (
    <View>
      <TextInput placeholder="Nombre" style={styles.input} value={nombre} onChangeText={onChangeNombre} />
      <TextInput placeholder="Descripcion" style={styles.input} value={descripcion} onChangeText={onChangeDescripcion} />
      <TextInput placeholder="Valor Unitario" style={styles.input} value={valorUnitario} onChangeText={onChangeValorUnitario} />
      <TextInput placeholder="Stock" style={styles.input} value={stock} onChangeText={onChangeStock} />

      <TouchableOpacity style={styles.boton} onPress={onSubmit}>
        <Text style={styles.texto}>
          {isEdit ? 'Guardar cambios' : 'Crear Producto'}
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