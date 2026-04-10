import { Producto } from "@models/producto";
import { createProducto, deleteProducto, getProductos, updateProducto } from "@services/serviceProduct";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";


interface productosContexType {
    productos: Producto[]
    loading: boolean
    cargarProductos: () => Promise<void>
    crearProducto: (producto: Omit<Producto, 'id'>) => Promise<void>
    actualizarProducto: (id: number, producto: Partial<Producto>) => Promise<void>
    eliminarProducto: (id: number) => Promise<void>
}

const ProductoContext = createContext<productosContexType | null>(null)

export const ProductosProvider = ({ children }: { children: ReactNode }) => {

    const [productos, setProductos] = useState<Producto[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    
    useEffect(() => {
        cargarProductos()
    },
    [])

    const cargarProductos = async () => {
        setLoading(true)
        try {
            const data = await getProductos()
            setProductos(data || [])
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }


    const crearNuevoProducto = async (nuevo: Omit<Producto, 'id'>) => {
        try {
            const creado = await createProducto(nuevo as Producto)
            setProductos((prev: Producto[]): Producto[] => [...prev, creado])
        } catch (error) {
            throw error
        }
    }


    const actualizarProductoExistente = async (id: number, cambios: Partial<Producto>) => {
        try {
            const actualizado = await updateProducto(id, cambios as Producto)
            setProductos((prev: Producto[]): Producto[] =>
                prev.map(c => (c.id === id ? actualizado : c))
            )
        } catch (error) {
            throw error
        }
    }


    const eliminarProductoExistente = async (id: number) => {
        try {
            const eliminado = await deleteProducto(id)
            setProductos((prev: Producto[]): Producto[] =>
                prev.filter(c => c.id !== id))
        }
        catch (error) {
            throw error
        }
    }

    return (

        <ProductoContext.Provider value={{
            productos,
            loading,
            cargarProductos,
            crearProducto: crearNuevoProducto,
            actualizarProducto: actualizarProductoExistente,
            eliminarProducto: eliminarProductoExistente
        }}>
            {children}

        </ProductoContext.Provider>
    )
}


export const useProductos = () => {
    const context = useContext(ProductoContext)
    if (!context) {
        throw new Error('useProductos debe usarse dentro de un ClientesProvider')
    }
    return context


}












