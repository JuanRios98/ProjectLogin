import { FlatList, StyleSheet, Text, TouchableOpacity, View, Modal, TextInput, Alert } from 'react-native'
import React, { useState } from 'react'



export default function ClienteScreen({navigation}: any) {

    const [modalVisible, setModalVisible] = useState(false)
    const [modalEditar, setModalEditar] = useState(false)
    const [modalEliminar,setmodalEliminar] = useState(false)
    const [clienteEditar, setClienteEditar] = useState<string | null>(null)
    const [clienteEliminar, setclienteEliminar] = useState<any>(null)
    const [nombre, setNombre] = useState('')
    const [apellido, setApellido] = useState('')
    const [correo, setCorreo] = useState('')


    const [clientes, setClientes] = useState([
        { Id: '1', Nombre: 'Juan', Apellido: 'Rios', Correo: 'juan@tdea.edu.co', Fecha: '20/11/2025' },
        { Id: '2', Nombre: 'Cristian', Apellido: 'Rios', Correo: 'cristian@tdea.edu.co', Fecha: '20/11/2025' },
        { Id: '3', Nombre: 'Darwin', Apellido: 'Agudelo', Correo: 'darwin@tdea.edu.co', Fecha: '20/11/2025' }
    ])

    const editarCliente = (cliente: any) => {
        setClienteEditar(cliente.Id)
        setNombre(cliente.Nombre)
        setApellido(cliente.Apellido)
        setCorreo(cliente.Correo)
        setModalEditar(true)
        setModalVisible(true)
    }

    const eliminarCliente = (cliente: any) =>{
        setclienteEliminar(cliente)
        setmodalEliminar(true)
        setModalVisible(true)
    }

    const confirmarEliminar = () => {
        const clienteSeleccionado = clientes.filter(c => c.Id !== clienteEliminar.Id)
        setClientes(clienteSeleccionado)

        alert('Cliente eliminado correctamente')
        setModalVisible(false)
        setmodalEliminar(false)
        setclienteEliminar(null)
    }

    const guardarCliente = () => {

        if (!nombre || !apellido || !correo){
            alert('Debe completar todos los campos')
            return
        }


        if (modalEditar && clienteEditar) {
            const clientesActualizados = clientes.map(cliente =>
                cliente.Id === clienteEditar
                    ? { ...cliente, Nombre: nombre, Apellido: apellido, Correo: correo }
                    : cliente
            )
            alert('El cliente fue editado correctamente')
            setClientes(clientesActualizados)
            } else {
            const nuevoCliente = {
                Id: (clientes.length + 1).toString(),
                Nombre: nombre,
                Apellido: apellido,
                Correo: correo,
                Fecha: new Date().toLocaleDateString()
                
            }
            alert('El cliente fue creado correctamente')
            setClientes([...clientes, nuevoCliente])
        }
        setModalVisible(false)
        setModalEditar(false)
        setClienteEditar(null)
        setNombre('')
        setApellido('')
        setCorreo('')
    }

    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <Text style={styles.info}>🆔 Id: {item.Id}</Text>
            <Text style={styles.info}>
                👤 Nombre: {item.Nombre} {item.Apellido}
            </Text>
            <Text style={styles.info}>✉️ Correo: {item.Correo}</Text>
            <Text style={styles.info}>📅 Fecha: {item.Fecha}</Text>

            <View style={styles.acciones}>
                <TouchableOpacity onPress={() => editarCliente(item)}>
                    <Text style={styles.editar}>✏️ Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> eliminarCliente(item)}>
                    <Text style={styles.eliminar}>🗑 Eliminar</Text>
                </TouchableOpacity>
            </View>

        </View>
    )

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Clientes Registrados</Text>

            <FlatList
                data={clientes}
                renderItem={renderItem}
                keyExtractor={(item) => item.Id}
                showsVerticalScrollIndicator={false}
            />

            <Modal visible={modalVisible} animationType="slide" transparent={true}>
                <View style={styles.modalFondo}>
                    <View style={styles.modalContenido}>

                        {modalEliminar ? (
                            <>
                                <Text style={styles.modalTitulo}>Eliminar Cliente</Text>
                                <Text style={{ marginBottom: 10 }}>¿Deseas eliminar este cliente?</Text>

                                <Text style={styles.info}>👤 {clienteEliminar?.Nombre} {clienteEliminar?.Apellido}</Text>
                                <Text style={styles.info}>✉️ {clienteEliminar?.Correo}</Text>
                                <Text style={styles.info}>🆔 Id: {clienteEliminar?.Id}</Text>

                                <TouchableOpacity style={[styles.botonGuardar, { backgroundColor: '#b00020' }]} onPress={confirmarEliminar}>
                                    <Text style={styles.textoBoton}>Eliminar</Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => {
                                    setModalVisible(false)
                                    setmodalEliminar(false)
                                    setclienteEliminar(null)
                                }}>
                                    <Text style={styles.cancelar}>Cancelar</Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <>
                                <Text style={styles.modalTitulo}>{modalEditar ? 'Editar Cliente' : 'Crear Cliente'}</Text>

                                <TextInput placeholder="Nombre" style={styles.input} value={nombre} onChangeText={setNombre} />
                                <TextInput placeholder="Apellido" style={styles.input} value={apellido} onChangeText={setApellido} />
                                <TextInput placeholder="Correo" style={styles.input} value={correo} onChangeText={setCorreo} />

                                <TouchableOpacity style={styles.botonGuardar} onPress={guardarCliente}>
                                    <Text style={styles.textoBoton}>
                                        {modalEditar ? 'Guardar cambios' : 'Guardar Cliente'}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => {
                                    setModalVisible(false)
                                    setModalEditar(false)
                                    setClienteEditar(null)
                                }}>
                                    <Text style={styles.cancelar}>Cancelar</Text>
                                </TouchableOpacity>
                            </>
                        )}

                    </View>
                </View>
            </Modal>

            
            <TouchableOpacity style={styles.botonCrear}
                onPress={() => {
                    setModalEditar(false)
                    setClienteEditar(null)
                    setNombre('')
                    setApellido('')
                    setCorreo('')
                    setModalVisible(true)
                }}>
                <Text style={styles.textoBoton}>＋ Crear Cliente</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.tituloVolver}>⬅ Volver al Home</Text>
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#c0f3a3'
    },

    titulo: {
        textAlign: 'center',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20
    },

    card: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 3
    },

    nombreCompleto: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6
    },

    info: {
        fontSize: 14,
        marginBottom: 6
    },

    acciones: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 12
    },

    editar: {
        marginRight: 20,
        fontWeight: 'bold'
    },

    eliminar: {
        fontWeight: 'bold',
        color: '#b00020'
    },

    botonCrear: {
        backgroundColor: '#2e7d32',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10
    },

    textoBoton: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16
    },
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

    input: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        marginBottom: 12
    },

    botonGuardar: {
        backgroundColor: '#2e7d32',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 5
    },

    cancelar: {
        textAlign: 'center',
        marginTop: 15,
        color: '#b00020',
        fontWeight: 'bold'
    },
    tituloVolver: {
        fontSize: 15,
        padding: 10
    }

})