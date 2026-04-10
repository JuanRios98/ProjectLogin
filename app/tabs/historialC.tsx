import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { getEncabezados } from '@services/serviceHeader'
import { getDetalleByEncabezado } from '@services/serviceDetail'

import CustomCard from '@components/customCard'
import ActionButton from '@components/buttons'
import CustomModal from '@components/modal'
import { useFocusEffect } from 'expo-router'


export default function HistorialComprasScreen() {
  const [compras, setCompras] = useState<any[]>([])
  const [detalle, setDetalle] = useState<any[]>([])
  const [modalVisible, setModalVisible] = useState(false)
  const [search, setSearch] = useState('')

  useFocusEffect(
    useCallback(() => {
      cargarCompras()
    }, [])
  )

  const cargarCompras = async () => {
    try {
      const data = await getEncabezados()
      setCompras(data || [])
    } catch (error) {
      console.error('Error al cargar compras:', error)
    }
  }

  const comprasFiltradas = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return compras
    return compras.filter(c =>
      c.id?.toString().includes(q) ||
      c.clientes?.nombre?.toLowerCase().includes(q) ||
      c.clientes?.apellido?.toLowerCase().includes(q)
    )
  }, [search, compras])

  const verDetalle = async (id: number) => {
    try {
      const data = await getDetalleByEncabezado(id)

      setDetalle(data || [])
      setModalVisible(true)
    } catch (error) {
      console.error('Error al obtener detalle:', error)
    }
  }

  const renderCompra = ({ item }: { item: any }) => (
    <CustomCard
      title={`Orden #${item.id}`}
      iconName="receipt"
      iconColor="#8cb2dd"
      fields={[
        { label: 'Cliente', value: `${item.clientes?.nombre} ${item.clientes?.apellido || ''}`, icon: 'account-outline' },
        { label: 'Subtotal', value: `$${item.subtotal?.toLocaleString('es-CO')}`, icon: 'cash' },
        { label: 'Descuento', value: `-$${item.descuentoTotal?.toLocaleString('es-CO')}`, icon: 'sale' },
        { label: 'Total', value: `$${item.total.toLocaleString('es-CO')}`, icon: 'wallet-outline' }
      ]}
    >
      <ActionButton
        label="Ver detalle"
        icon="eye-outline"
        color="#1565c0"
        onPress={() => verDetalle(item.id)}
      />
    </CustomCard>
  )

  return (
    <View style={styles.container}>


      <TextInput
        placeholder="Buscar por ID o Cliente..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput} />


      <FlatList
        data={comprasFiltradas}
        renderItem={renderCompra}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay registros de compras.</Text>}
      />

      <CustomModal
        visible={modalVisible}
        title="Detalles de Factura"
        onClose={() => setModalVisible(false)}
      >
        <FlatList
          data={detalle}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.detalleItem}>
              <View style={styles.detalleHeader}>
                <Text style={styles.detalleNombre}>
                  {item.productos?.nombre || 'Producto'}
                </Text>
                <Text style={styles.detalleCant}>x{item.cantidad}</Text>
              </View>

              <View style={styles.detalleRow}>
                <Text style={styles.detalleInfo}>Unitario: ${item.valor?.toLocaleString('es-CO')}</Text>
                {item.descuento > 0 && (
                  <Text style={styles.descuentoText}>Desc: -${item.descuento.toLocaleString('es-CO')}</Text>
                )}
              </View>

              <Text style={styles.detalleTotal}>
                Subtotal: ${((item.valor * item.cantidad) - (item.descuento || 0)).toLocaleString('es-CO')}
              </Text>
            </View>
          )}
        />
      </CustomModal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
    elevation: 2,
  },
  searchIcon: { marginRight: 8 },

  detalleItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchInput: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 2
  },
  detalleHeader: {
    flexDirection:
      'row',
    justifyContent:
      'space-between',
    marginBottom: 4
  },
  detalleNombre: {
    fontSize: 15,
    fontWeight: '700',
    color:
      '#1a1a1a'
  },
  detalleCant: {
    fontSize: 14,
    color: '#1565c0',
    fontWeight: 'bold'
  },
  detalleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  detalleInfo: {
    fontSize: 13,
    color: '#666'
  },
  descuentoText: {
    fontSize: 13,
    color: '#d32f2f',
    fontWeight: '600'
  },
  detalleTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#272727',
    marginTop: 8,
    textAlign: 'right'
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
    fontSize: 14
  }
})