// Estás implementando una función que valida y procesa un pedido recibido desde un formulario web. 
// El pedido contiene el nombre del cliente, el producto solicitado, la cantidad y un código de promoción opcional.
// Tu tarea es verificar los datos, calcular el total, aplicar descuentos y generar un reporte del pedido.

const preciosProductos = {
    "Laptop": 12000,
    "Smartphone": 8000,
    "Tablet": 5000
};

const descuentos = {
    "DESCUENTO10": 0.10,
    "DESCUENTO20": 0.20
};

function procesarPedido(pedido) {
    if (!pedido.cliente || !pedido.producto || !pedido.cantidad || pedido.cantidad <= 0) {
        throw new Error("Datos del pedido inválidos");
    }

    const precioUnitario = preciosProductos[pedido.producto];
    if (!precioUnitario) {
        throw new Error("Producto no disponible");
    }

    const subtotal = precioUnitario * pedido.cantidad;
    let descuentoAplicado = 0;
    let codigoPromo = pedido.codigoPromo || null;

    if (codigoPromo) {
        if (descuentos[codigoPromo]) {
            descuentoAplicado = descuentos[codigoPromo];
        } else {
            throw new Error("Código de promoción inválido");
        }
    }

    const totalFinal = subtotal * (1 - descuentoAplicado);

    const categoriaPedido = getCategoriaPedido(totalFinal);

    return generarReporte(pedido, precioUnitario, subtotal, descuentoAplicado, totalFinal, categoriaPedido);
}

function getCategoriaPedido(total) {
    if (total >= 20000) {
        return "Pedido de alto valor";
    } else if (total >= 10000) {
        return "Pedido de valor medio";
    } else {
        return "Pedido de bajo valor";
    }
}

function generarReporte(pedido, precioUnitario, subtotal, descuentoAplicado, totalFinal, categoriaPedido) {
    return {
        cliente: pedido.cliente,
        producto: pedido.producto,
        cantidad: pedido.cantidad,
        precioUnitario: precioUnitario,
        subtotal: subtotal,
        descuentoAplicado: descuentoAplicado,
        totalFinal: totalFinal,
        categoriaPedido: categoriaPedido
    };
}

function imprimirReporte(reporte) {
    console.log("Reporte del Pedido:");
    console.log(`Cliente: ${reporte.cliente}`);
    console.log(`Producto: ${reporte.producto}`);
    console.log(`Cantidad: ${reporte.cantidad}`);
    console.log(`Precio Unitario: $${reporte.precioUnitario}`);
    console.log(`Subtotal: $${reporte.subtotal}`);
    console.log(`Descuento Aplicado: ${reporte.descuentoAplicado > 0 ? reporte.descuentoAplicado * 100 + "%" : "Ninguno"}`);
    console.log(`Total Final: $${reporte.totalFinal}`);
    console.log(reporte.categoriaPedido);
}

// Ejemplo de uso
const pedidoEjemplo = {
    cliente: "Juan Zarate",
    producto: "Laptop",
    cantidad: 2,
    codigoPromo: "DESCUENTO10"
};

const reporte = procesarPedido(pedidoEjemplo);
imprimirReporte(reporte);