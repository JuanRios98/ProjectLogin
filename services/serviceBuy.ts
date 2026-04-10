import { supabase } from '../config/supabaseConfig'; 
import {  Detalle } from '../models/detalle';
import { Encabezado } from '@models/encabezado'; 

export const registrarCompraCompleta = async (
  datosEncabezado: Omit<Encabezado, 'id'>, 
  listaDetalles: Omit<Detalle, 'id' | 'idEncabezado'>[]
) => {
  try {
    const { data: encabezadoCreado, error: errorEnc } = await supabase
      .from('Encabezado')
      .insert([datosEncabezado])
      .select()
      .single();

    if (errorEnc) throw new Error(`Error en Encabezado: ${errorEnc.message}`);

    const detallesRelacionados: Detalle[] = listaDetalles.map(detalle => ({
      ...detalle,
      idEncabezado: encabezadoCreado.id 
    }));

    const { error: errorDet } = await supabase
      .from('detalles')
      .insert(detallesRelacionados);

    if (errorDet) throw new Error(`Error en Detalles: ${errorDet.message}`);

    return { success: true, idFactura: encabezadoCreado.id };

  } catch (error: any) {
    console.error("Error al procesar la compra:", error.message);
    return { success: false, error: error.message };
  }
};



export const obtenerHistorialCompleto = async () => {
  const { data, error } = await supabase
    .from('encabezados')
    .select(`
      *,
      clientes (nombre, apellido), 
      detalles (
        *,
        productos (nombre)
      )
    `)
    .order('fecha', { ascending: false });

  if (error) throw error;
  return data;
};