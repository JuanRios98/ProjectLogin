import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View, TextInput,  ActivityIndicator } from 'react-native';
import { Cliente } from '@models/cliente';
import { useClientes } from 'context/contextClient';
import CustomCard from '@components/customCard';
import ActionButton from '@components/buttons';
import CustomModal from '@components/modal';
import ClienteForm from '@components/formClients';

export default function ClienteScreen() {
    
    const { clientes, loading, crearCliente, actualizarCliente, eliminarCliente } = useClientes();
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTipo, setModalTipo] = useState<'crear' | 'editar' | 'eliminar'>('crear');
    const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(null);
    const [search, setSearch] = useState('');
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [correo, setCorreo] = useState('');

    const clientesFiltrados = useMemo(() => {
        const busqueda = search.trim().toLowerCase();
        if (!busqueda) return clientes;
        return clientes.filter(c =>
            c.nombre.toLowerCase().includes(busqueda) ||
            c.apellido.toLowerCase().includes(busqueda) ||
            c.correo.toLowerCase().includes(busqueda)
        );
    }, [search, clientes]);

    const cerrarModal = () => {
        setModalVisible(false);
        setClienteSeleccionado(null);
        setNombre('');
        setApellido('');
        setCorreo('');
    };

    const prepararEdicion = (cliente: Cliente) => {
        setClienteSeleccionado(cliente);
        setNombre(cliente.nombre);
        setApellido(cliente.apellido);
        setCorreo(cliente.correo);
        setModalTipo('editar');
        setModalVisible(true);
    };

    const prepararEliminacion = (cliente: Cliente) => {
        setClienteSeleccionado(cliente);
        setModalTipo('eliminar');
        setModalVisible(true);
    };


    const guardarCambios = async () => {
        if (!nombre || !apellido || !correo) {
            alert('Todos los campos son obligatorios');
            return;
        }

        try {
            if (modalTipo === 'editar' && clienteSeleccionado) {
                await actualizarCliente(clienteSeleccionado.id, { nombre, apellido, correo });
                alert('Cliente actualizado');
            } else {
                await crearCliente({ nombre, apellido, correo, fecha: new Date() });
                alert('Cliente registrado');
            }
            cerrarModal();
        } catch (error) {
            alert('No se pudo procesar la solicitud');
            return error
        }
    };

    const ejecutarEliminacion = async () => {
        if (!clienteSeleccionado) return;
        try {
            await eliminarCliente(clienteSeleccionado.id);
            alert('El cliente ha sido removido');
            cerrarModal();
        } catch (error) {
            alert('No se pudo eliminar el cliente');
            return error
        }
    };


    const renderCliente = ({ item }: { item: Cliente }) => (
        <CustomCard
            fields={[
                { label: 'Nombre', value: `${item.nombre} ${item.apellido}`, icon: 'account-circle' },
                { label: 'Correo', value: item.correo, icon: 'email-outline' },
                { label: 'Fecha', value: new Date(item.fecha).toLocaleDateString(), icon: 'calendar' }
            ]}
        >
            <ActionButton 
                label="Editar"
                icon='pencil' 
                color="#1565c0" 
                onPress={() => prepararEdicion(item)} 
            />
            <ActionButton 
                label="Eliminar"
                icon='trash-can' 
                color="#b00020" 
                onPress={() => prepararEliminacion(item)} 
            />
        </CustomCard>
    );

    return (
        <View style={styles.container}>
            
            <TouchableOpacity 
                style={styles.botonCrear}
                onPress={() => { setModalTipo('crear'); setModalVisible(true); }}
            >
                <Text style={styles.textoBoton}>＋ Crear Cliente</Text>
            </TouchableOpacity>

            <TextInput
                placeholder='Buscar cliente...'
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
            />

            {loading ? (
                <ActivityIndicator size="large" color="#1565c0" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={clientesFiltrados}
                    renderItem={renderCliente}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}

            <CustomModal
                visible={modalVisible}
                title={modalTipo === 'eliminar' ? 'Eliminar Cliente' : modalTipo === 'editar' ? 'Editar Cliente' : 'Nuevo Cliente'}
                onClose={cerrarModal}
            >
                {modalTipo === 'eliminar' ? (
                    <View>
                        <Text style={styles.confirmText}>¿Deseas eliminar permanentemente a este cliente?</Text>
                        <Text style={styles.infoPreview}>{clienteSeleccionado?.nombre} {clienteSeleccionado?.apellido}</Text>
                        <TouchableOpacity
                            style={[styles.botonGuardar, { backgroundColor: '#b00020' }]}
                            onPress={ejecutarEliminacion}
                        >
                            <Text style={styles.textoBoton}>Confirmar Eliminación</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <ClienteForm
                        nombre={nombre} apellido={apellido} correo={correo}
                        onChangeNombre={setNombre} onChangeApellido={setApellido} onChangeCorreo={setCorreo}
                        onSubmit={guardarCambios}
                        isEdit={modalTipo === 'editar'}
                    />
                )}
            </CustomModal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
    searchInput: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        elevation: 2
    },
    botonCrear: {
        backgroundColor: '#1565c0',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        width: '50%',
        alignSelf: 'flex-end',
        marginBottom: 12
    },
    textoBoton: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
    confirmText: { fontSize: 16, marginBottom: 10, textAlign: 'center' },
    infoPreview: { fontSize: 14, fontWeight: '600', marginBottom: 20, textAlign: 'center' },
    botonGuardar: { padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 10 }
});

































