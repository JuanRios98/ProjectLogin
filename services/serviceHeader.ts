import { supabase } from "@config/supabaseConfig";
import { Encabezado } from "@models/encabezado";

export const createEncabezado = async (encabezado: Encabezado) => {
    const {data, error} = await supabase.from('encabezados').insert([encabezado]).select().single()
    if (error){
        console.error('Error al agregar encabezado:', error)
        throw error
    }
    return data
}

export const getEncabezados = async () => {
  const { data, error } = await supabase
    .from('encabezados')
    .select(`
      id,
      fecha,
      subtotal,
      total,
      descuentoTotal,
      clientes (
        nombre,
        apellido
      )
    `)
    .order('id', { ascending: false })

  if (error) {
    console.error('Error al obtener compras:', error)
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
        nombre,
        descripcion
      )
    `) 
    .eq('idEncabezado', idEncabezado); 

  if (error) throw error;
  console.log('ESTRUCTURA RECIBIDA:', JSON.stringify(data[0], null, 2));
  return data;
}
