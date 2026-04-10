import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Cliente } from '@models/cliente'
import { createCliente, deleteCliente, getClientes, updateCliente } from '@services/serviceClient'

interface clientesContexType {
    clientes: Cliente[]
    loading: boolean
    cargarClientes: () => Promise<void>
    crearCliente: (cliente: Omit<Cliente, 'id'>) => Promise<void>
    actualizarCliente: (id: number, cliente: Partial<Cliente>) => Promise<void>
    eliminarCliente: (id: number) => Promise<void>
}


const ClientesContext = createContext<clientesContexType | null>(null)

export const ClientesProvider = ({ children }: { children: ReactNode }) => {
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        cargarClientes()
    }, [])

    const cargarClientes = async () => {
        setLoading(true)
        try {
            const data = await getClientes()
            setClientes(data || [])
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const crearNuevoCliente = async (nuevo: Omit<Cliente, 'id'>) => {
        try {
            
            const creado = await createCliente(nuevo as Cliente)
            setClientes((prev: Cliente[]): Cliente[] => [...prev, creado])
        } catch (error) {
            throw error
        }
    }

    const actualizarClienteExistente = async (id: number, cambios: Partial<Cliente>) => {
        try {
            const actualizado = await updateCliente(id, cambios as Cliente)
            setClientes((prev: Cliente[]): Cliente[] => 
                prev.map(c => (c.id === id ? actualizado : c))
            )
        } catch (error) {
            throw error
        }
    }

    const eliminarClienteExistente = async (id: number) => {
        try {
            await deleteCliente(id)
            setClientes((prev: Cliente[]): Cliente[] => 
                prev.filter(c => c.id !== id)
            )
        } catch (error) {
            throw error
        }
    }

    return (
        <ClientesContext.Provider value={{
            clientes,
            loading,
            cargarClientes,
            crearCliente: crearNuevoCliente,
            actualizarCliente: actualizarClienteExistente,
            eliminarCliente: eliminarClienteExistente
        }}>
            {children}
        </ClientesContext.Provider>
    )
}


export const useClientes = () => {
    const context = useContext(ClientesContext)
    if (!context) {
        throw new Error('useClientes debe usarse dentro de un ClientesProvider')
    }
    return context
}