import {supabase} from '../config/supabaseConfig'
import { Detalle } from '../models/detalle';

export const getDetalle = async () => {
    const {data, error} = await supabase.from('detalles').select('*')
    if (error) {
        console.error('Error al obtener detalles:', error)
        throw error
    }
    return data
}

export const getDetalleByEncabezado = async (idEncabezado: number) => {
    const { data, error } = await supabase
        .from('detalles')
        .select(`
            *,
            productos (
                nombre
            )`)
        .eq('idEncabezado', idEncabezado)

    if (error) {
        console.error('Error al obtener detalle por compra:', error)
        throw error
    }

    return data
}
export const createDetalle = async (detallesArray: Detalle[]) => {
    const { data, error } = await supabase
        .from('detalles')
        .insert(detallesArray); 

    if (error) throw error;
    return data;
};