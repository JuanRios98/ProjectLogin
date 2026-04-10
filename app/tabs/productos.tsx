import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useMemo, useState } from 'react'
import { useProductos } from 'context/contextProduct'
import { Producto } from '@models/producto'
import CustomCard from '@components/customCard'
import ActionButton from '@components/buttons'
import CustomModal from '@components/modal'
import ProductoForm from '@components/formProduct'
import { useFocusEffect } from 'expo-router'

export default function productos() {

    const { productos, loading, crearProducto, actualizarProducto, eliminarProducto, cargarProductos} = useProductos()
    const [modalVisible, setModalVisible] = useState(false)
    const [modalTipo, setModalTipo] = useState<'crear' | 'editar' | 'eliminar'>('crear');
    const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null)
    const [search, setSearch] = useState('');
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [valorUnitario, setValorUnitario] = useState('');
    const [stock, setStock] = useState('')
    
    useFocusEffect(
        useCallback(() => {
            cargarProductos(); 
        }, [])
    );
    
    const productosFiltrados = useMemo(() => {
        const busqueda = search.trim().toLowerCase()
        if (!busqueda) return productos
        return productos.filter(c =>
            c.nombre.toLowerCase().includes(busqueda) ||
            c.descripcion.toLowerCase().includes(busqueda)
        )
    }, [search, productos])

    const formatearCOP = (valorUnitario: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency', currency: 'COP', minimumFractionDigits: 0
        }).format(valorUnitario);
    }

    const cerrarModal = () => {
        setModalVisible(false);
        setProductoSeleccionado(null);
        resetForm()
    };

    const resetForm = () => {
        setNombre('');
        setDescripcion('');
        setValorUnitario('');
        setStock('');
    };

    const prepararEdicion = (producto: Producto) => {
        setProductoSeleccionado(producto);
        setNombre(producto.nombre);
        setDescripcion(producto.descripcion);
        setValorUnitario(producto.valorUnitario.toString());
        setStock(producto.stock.toString())
        setModalTipo('editar');
        setModalVisible(true);
    };

    const prepararEliminacion = (producto: Producto) => {
        setProductoSeleccionado(producto);
        setModalTipo('eliminar');
        setModalVisible(true);
    };


    const guardarCambios = async () => {
        if (!nombre || !descripcion || !valorUnitario || !stock) {
            alert('Todos los campos son obligatorios');
            return;
        }

        try {
            const data = {
                nombre,
                descripcion,
                valorUnitario: parseFloat(valorUnitario),
                stock: parseInt(stock)
            }
            if (modalTipo === 'editar' && productoSeleccionado) {
                await actualizarProducto(productoSeleccionado.id, data);
                alert('Producto actualizado');
            } else {
                await crearProducto(data);
                alert('Producto registrado');
            }
            cerrarModal();
        } catch (error) {
            alert('No se pudo procesar la solicitud');
            return error
        }
    };

    const ejecutarEliminacion = async () => {
        if (!productoSeleccionado) return;
        try {
            await eliminarProducto(productoSeleccionado.id);
            alert('El Producto ha sido removido');
            cerrarModal();
        } catch (error) {
            alert('No se pudo eliminar el producto');
            return error
        }
    };

    const renderProductos = ({ item }: { item: Producto }) => (
        <CustomCard
            fields={[
                { label: 'Nombre', value: `${item.nombre}`, icon: 'cart-outline' },
                { label: 'Detalle', value: item.descripcion, icon: 'text' },
                { label: 'Precio', value: formatearCOP(item.valorUnitario), icon: 'tag-outline' },
                { label: 'Stock', value: `${item.stock} unidades`, icon: 'cube-outline' },
                
            ]}
        >
            <ActionButton
                label="Editar"
                icon="pencil-outline"
                color="#1565c0"
                onPress={() => prepararEdicion(item)}
            />
            <ActionButton
                label="Eliminar"
                icon="trash-can-outline"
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
                <Text style={styles.textoBoton}>＋ Crear Producto</Text>
            </TouchableOpacity>

            <TextInput
                placeholder='Buscar producto...'
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
            />

            {loading ? (
                <ActivityIndicator size="large" color="#1565c0" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={productosFiltrados}
                    renderItem={renderProductos}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}

            <CustomModal
                visible={modalVisible}
                title={modalTipo === 'eliminar' ? 'Eliminar Producto' : modalTipo === 'editar' ? 'Editar Producto' : 'Nuevo Producto '}
                onClose={cerrarModal}
            >
                {modalTipo === 'eliminar' ? (
                    <View>
                        <Text style={styles.confirmText}>¿Deseas eliminar permanentemente a este producto?</Text>
                        <Text style={styles.infoPreview}>{productoSeleccionado?.nombre}</Text>
                        <TouchableOpacity
                            style={[styles.botonGuardar, { backgroundColor: '#b00020' }]}
                            onPress={ejecutarEliminacion}
                        >
                            <Text style={styles.textoBoton}>Confirmar Eliminación</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <ProductoForm
                        nombre={nombre} descripcion={descripcion} valorUnitario={valorUnitario} stock={stock}
                        onChangeNombre={setNombre}
                        onChangeDescripcion={setDescripcion}
                        onChangeValorUnitario={setValorUnitario}
                        onChangeStock={setStock}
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
    textoBoton:
    {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14
    },
    confirmText:
    {
        fontSize: 16,
        marginBottom: 10,
        textAlign: 'center'
    },
    infoPreview: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 20,
        textAlign: 'center'
    },
    botonGuardar: {
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10
    }
})