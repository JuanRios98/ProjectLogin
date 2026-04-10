export interface Detalle {
    id?: number,
    idEncabezado?: number,
    idProducto: number,
    cantidad: number,
    valor: number,
    descuento: number
    productos?: {
        nombre: string;
        descripcion?: string;
    };

}