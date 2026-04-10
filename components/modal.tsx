import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

interface Props {
  visible: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
}

export default function CustomModal({ visible, title, children, onClose }: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalFondo}>
        <View style={styles.modalContenido}>

          <Text style={styles.modalTitulo}>{title}</Text>

          {children}

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancelar}>Cancelar</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalFondo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContenido: {
    backgroundColor: '#FFF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    elevation: 5
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center'
  },
  cancelar: {
    textAlign: 'center',
    marginTop: 15,
    color: '#b00020',
    fontWeight: 'bold'
  }
})