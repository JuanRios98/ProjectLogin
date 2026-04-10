import { Cliente } from '@models/cliente'
import { supabase } from '../config/supabaseConfig'

export const getClientes = async () => {
    const {data, error} = await supabase.from('clientes').select('*')
    if (error) {
        console.error('Error al obtener clientes:', error)
        throw error
    }
    return data
}

export const createCliente = async (cliente: Cliente): Promise<Cliente> => {
    const {data, error} = await supabase.from('clientes').insert([cliente]).select().single()
    if (error){
        console.error('Error al agregar cliente:', error)
        throw error
    }
    return data

}

export const updateCliente = async (id: number, cliente: Cliente)=> {
    const {data, error} = await supabase.from('clientes').update(cliente).eq('id',id).select().single()
    if (error){
        console.error('Error al actualizar cliente:', error)
        throw error
    }
    return data
}

export const deleteCliente = async (id: number) => {
    const {data, error} = await supabase.from('clientes').delete().eq('id', id)
    if (error){
        console.error('Error al eliminar cliente:', error)
        throw error
    }
    return data
}