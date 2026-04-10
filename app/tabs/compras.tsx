import {View,Text,TextInput,TouchableOpacity,FlatList,StyleSheet,Alert} from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { getClientes } from '@services/serviceClient'
import { descontarStock, getProductos } from '@services/serviceProduct'
import { createEncabezado } from '@services/serviceHeader'
import { createDetalle } from '@services/serviceDetail'
import CustomModal from '@components/modal'
import { Producto } from '@models/producto'
import { ScrollView } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { useCallback } from 'react'


export default function CompraScreen() {

  const [clientes, setClientes] = useState<any[]>([])
  const [productos, setProductos] = useState<any[]>([])
  const [clienteSeleccionado, setClienteSeleccionado] = useState<any>(null)
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null)

  const [searchCliente, setSearchCliente] = useState('')
  const [searchProducto, setSearchProducto] = useState('')

  const [modalClientes, setModalClientes] = useState(false)
  const [modalProductos, setModalProductos] = useState(false)
  const [modalDetalle, setModalDetalle] = useState(false)

  const [detalles, setDetalles] = useState<any[]>([])
  const [cantidad, setCantidad] = useState(1)
  const [descuento, setDescuento] = useState(0)
  const [descuentoInput, setDescuentoInput] = useState('')
  

useFocusEffect(
  useCallback(() => {
    cargarDatos()
    return () => cancelarCompra()
  }, [])
)

const cancelarCompra = () => {
  setDetalles([])
  setClienteSeleccionado(null)
  setProductoSeleccionado(null)
  setCantidad(1)
  setDescuento(0)
  setDescuentoInput('')
}

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    const clientes = await getClientes()
    const productos = await getProductos()
    setClientes(clientes)
    setProductos(productos)
  }

  const clientesFiltrados = useMemo(() => 
    clientes.filter(c => c.nombre.toLowerCase().includes(searchCliente.toLowerCase())), 
  [searchCliente, clientes]);

  const productosFiltrados = useMemo(() => 
    productos.filter(p => p.nombre.toLowerCase().includes(searchProducto.toLowerCase())), 
  [searchProducto, productos]);

  const agregarProducto = () => {
    if (!productoSeleccionado) {
      alert('Seleccione un producto')
      return
    }

    if (cantidad <= 0) {
      alert('Cantidad inválida')
      return
    }

    if (cantidad > productoSeleccionado.stock) {
      alert('Stock insuficiente')
      return
    }

    const total = cantidad * productoSeleccionado.valorUnitario
    
    setDetalles([...detalles, {
      idProducto: productoSeleccionado.id,
      nombre: productoSeleccionado.nombre,
      cantidad,
      valor: productoSeleccionado.valorUnitario,
      total
    }])

    setCantidad(1)
    setProductoSeleccionado(null)

    alert('Producto agregado')
  }

  const subtotal = detalles.reduce((acc, d) => acc + d.total, 0)
  const descuentoValor = subtotal * (descuento / 100)
  const total = subtotal - descuentoValor

    
const guardarCompra = async () => {
    if (!clienteSeleccionado) {
      alert('Seleccione un cliente')
      return
    }

    if (detalles.length === 0) {
      alert('Agregue productos')
      return
    }

    try {

      const encabezadoRes = await createEncabezado({
        idCliente: clienteSeleccionado.id,
        fecha: new Date().toISOString(),
        subtotal: subtotal,
        total: total,
        descuentoTotal: descuentoValor
      })

      const idEncabezado = encabezadoRes?.[0]?.id || encabezadoRes?.id;

      if (!idEncabezado) {
        throw new Error('No se pudo generar el ID del encabezado');
      }

      for (const item of detalles) {

        const detallesAInsertar = detalles.map(d => ({
        idEncabezado: idEncabezado,
        idProducto: d.idProducto,
        cantidad: d.cantidad,
        valor: d.valor,
        descuento: descuentoValor
      }));

      await createDetalle(detallesAInsertar);
      await descontarStock(item.idProducto, item.cantidad)
      }

      alert('Compra registrada correctamente');
      cancelarCompra();
      cargarDatos(); 

    } catch (error) {
      console.error("Error detallado:", error);
      alert('No se pudieron guardar los detalles. Revisa la consola.');
    }
  }

  return (
    <ScrollView style={styles.container}>

      
      <TouchableOpacity style={styles.selector} onPress={() => setModalClientes(true)}>
        <Text>
          {clienteSeleccionado
            ? clienteSeleccionado.nombre
            : 'Seleccionar Cliente'}
        </Text>
      </TouchableOpacity>

   
      <TouchableOpacity style={styles.selector} onPress={() => setModalProductos(true)}>
        <Text>
          {productoSeleccionado
            ? productoSeleccionado.nombre
            : 'Seleccionar Producto'}
        </Text>
      </TouchableOpacity>

  
      {productoSeleccionado && (
        <Text style={styles.stock}>
          Stock: {productoSeleccionado.stock}
        </Text>
      )}


      <TextInput
        placeholder="Cantidad"
        keyboardType="numeric"
        value={cantidad.toString()}
        onChangeText={(t) => setCantidad(Number(t))}
        style={styles.input}
      />


      <TouchableOpacity style={styles.btnAdd} onPress={agregarProducto}>
        <Text style={styles.btnText}>Agregar Producto</Text>
      </TouchableOpacity>

 
      <View style={styles.resumen}>
        <Text style={styles.label}>Descuento (%)</Text>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TextInput
            placeholder="Ej: 10"
            keyboardType="numeric"
            value={descuentoInput}
            onChangeText={setDescuentoInput}
            style={[styles.input, { flex: 1 }]}
          />

          <TouchableOpacity
            style={styles.btnAplicar}
            onPress={() => {
              const valor = Number(descuentoInput)

              if (isNaN(valor) || valor < 0 || valor > 100) {
                alert('Ingrese un porcentaje válido (0 - 100)')
                return
              }

              setDescuento(valor)
              setDescuentoInput('')
            }}
          >
            <Text style={styles.btnText}>Aplicar</Text>
          </TouchableOpacity>
        </View>

        {descuento > 0 && (
          <Text style={styles.descuentoAplicado}>
            ✅ Descuento aplicado: {descuento}%
          </Text>
        )}
      </View>


      <View style={styles.resumen}>
        <Text style={styles.resumenTitulo}>Resumen de compra</Text>

        <View style={styles.row}>
          <Text>Productos:</Text>
          <Text>{detalles.length}</Text>
        </View>

        <View style={styles.row}>
          <Text>Subtotal:</Text>
          <Text>${subtotal.toLocaleString('es-CO')}</Text>
        </View>

        <View style={styles.row}>
          <Text>Descuento ({descuento}%):</Text>
          <Text style={{ color: '#b00020' }}>
            -${descuentoValor.toLocaleString('es-CO')}
          </Text>
        </View>

        <View style={styles.linea} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValor}>
            ${total.toLocaleString('es-CO')}
          </Text>
        </View>

        <TouchableOpacity onPress={() => setModalDetalle(true)}>
          <Text style={styles.link}>Ver detalle</Text>
        </TouchableOpacity>
      </View>

  
      <TouchableOpacity style={styles.btnSave} onPress={guardarCompra}>
        <Text style={styles.btnText}>Guardar Compra</Text>
      </TouchableOpacity>

      


      {/* Modal Detalle */}
      <CustomModal visible={modalDetalle} title="Detalle" onClose={() => setModalDetalle(false)}>
        <FlatList
          data={detalles}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>{item.nombre}</Text>
              <Text>Cant: {item.cantidad}</Text>
              <Text>${item.total.toLocaleString('es-CO')}</Text>
            </View>
          )}
        />
      </CustomModal>

      {/* Modal Clientes */}
      <CustomModal visible={modalClientes} title="Clientes" onClose={() => setModalClientes(false)}>
        <TextInput
          placeholder="Buscar cliente"
          value={searchCliente}
          onChangeText={setSearchCliente}
          style={styles.input}
        />

        <FlatList
          data={clientesFiltrados}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => {
              setClienteSeleccionado(item)
              setModalClientes(false)
            }}>
              <Text style={styles.item}>{item.nombre}</Text>
            </TouchableOpacity>
          )}
        />
      </CustomModal>

      {/* Modal Productos */}
      <CustomModal visible={modalProductos} title="Productos" onClose={() => setModalProductos(false)}>
        <TextInput
          placeholder="Buscar producto"
          value={searchProducto}
          onChangeText={setSearchProducto}
          style={styles.input}
        />

        <FlatList
          data={productosFiltrados}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => {
              setProductoSeleccionado(item)
              setModalProductos(false)
            }}>
              <Text style={styles.item}>
                {item.nombre} - ${item.valorUnitario?.toLocaleString('es-CO')}
              </Text>
            </TouchableOpacity>
          )}
        />
      </CustomModal>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f7fa'
  },

  selector: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  stock: {
    marginBottom: 10,
    color: '#272927'
  },

  btnAdd: {
    backgroundColor: '#1565c0',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10
  },

  btnSave: {
    backgroundColor: '#1565c0',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 20
  },

  btnAplicar: {
    backgroundColor: '#1565c0',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 10
  },

  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  resumen: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 10
  },

  descuentoAplicado: {
    color: '#1565c0',
    marginTop: 5,
    fontWeight: 'bold'
  },

  link: {
    color: '#1565c0',
    marginTop: 8
  },

  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#eee'
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10
  },

  resumenTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },

  linea: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  totalValor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black'
  },
 

})