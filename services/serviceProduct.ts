import { Producto } from '@models/producto'
import { supabase } from '../config/supabaseConfig'
import productos from 'app/tabs/productos'

export const getProductos = async () => {
    const {data, error} = await supabase.from('productos').select('*').order('id')
    if (error){
        console.error('Error al obtener productos:', error)
        throw error
    }
    return data
}

export const createProducto = async (producto: Producto): Promise<Producto>=> {
    const {data, error} = await supabase.from('productos').insert([producto]).select().single()
    if(error){
        console.error('Error al agregar producto:', error)
        throw error
    }
    return data
}

export const updateProducto = async (id: number, producto: Producto)=> {
    const {data, error} = await supabase.from('productos').update(producto).eq('id', id).select().single()
    if (error){
        console.error('Error al actualizar producto:', error)
        throw error
    }
    return data
}

export const deleteProducto = async (id: number)=> {
    const {data, error} = await supabase.from('productos').delete().eq('id', id)
    if (error){
        console.error('Error al eliminar producto:', error)
        throw error
    }
    return data

}

export const descontarStock = async (idProducto: number, cantidadARestar: number) => {
  const { data: producto } = await supabase
    .from('productos')
    .select('stock')
    .eq('id', idProducto)
    .single();

  if (producto) {
    const nuevoStock = producto.stock - cantidadARestar;

    const { error } = await supabase
      .from('productos')
      .update({ stock: nuevoStock })
      .eq('id', idProducto);

    if (error) throw error;
  }
};