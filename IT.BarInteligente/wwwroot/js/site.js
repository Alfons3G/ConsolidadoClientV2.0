function InicializarDatePicker(dpcontrol) {
    $('#' + dpcontrol).datepicker({
        format: 'yyyy-mm-dd',
        autoclose: true
    });
}
    function InicializarTabla(urlAccion, verboHttp, formulario, tabla) {

        $("#" + tabla).dataTable(
            {
                responsive: true,
                className: 'btn-outline-secondary btn-sm',
                pagingType: "simple_numbers",
                select: true,
                "language": {
                    "url": "//cdn.datatables.net/plug-ins/2.3.5/i18n/es-ES.json"
                }
            });

        $('[data-toggle=confirmation]').confirmation({
            rootSelector: '[data-toggle=confirmation]',
            title: '¿Eliminar este registro?',
            buttons: [
                {
                    "class": 'btn btn-danger',
                    label: 'Si',
                    value: 'Si'
                },
                {
                    "class": 'btn btn-primary',
                    label: 'No',
                    cancel: true
                }
            ],
            onConfirm: function (value) {
                var varTabla = $("#" + tabla).DataTable();
                varTabla.row($(this).parents('tr')).remove().draw(false);
                EliminarRegistro(urlAccion, verboHttp, formulario, $(this).parents('tr').find('td:eq(0)').text().trim());
            },
        });
    }

    function InicializarTablaReportes(tabla) {

        $("#" + tabla).dataTable(
            {
                responsive: true,
                //className: 'btn-outline-secondary btn-sm',
                pagingType: "simple_numbers",
                //select: true,
                paging: true,
                lengthChange: false,
                dom:
                    /*	--- Layout Structure 
                        --- Options
                        l	-	length changing input control
                        f	-	filtering input
                        t	-	The table!
                        i	-	Table information summary
                        p	-	pagination control
                        r	-	processing display element
                        B	-	buttons
                        R	-	ColReorder
                        S	-	Select
    
                        --- Markup
                        < and >				- div element
                        <"class" and >		- div with a class
                        <"#id" and >		- div with an ID
                        <"#id.class" and >	- div with an ID and a class
    
                        --- Further reading
                        https://datatables.net/reference/option/dom
                        --------------------------------------
                     */
                    "<'row mb-3'<'col-sm-12 col-md-6 d-flex align-items-center justify-content-start'f><'col-sm-12 col-md-6 d-flex align-items-center justify-content-end'lB>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-12 col-md-5'i><'col-sm-12 col-md-7'p>>",
                buttons: [
                    /*{
                        extend:    'colvis',
                        text:      'Column Visibility',
                        titleAttr: 'Col visibility',
                        className: 'mr-sm-3'
                    },*/
                    {
                        extend: 'pdfHtml5',
                        text: 'PDF',
                        titleAttr: 'Generate PDF',
                        className: 'btn-outline-danger btn-sm mr-1'
                    },
                    {
                        extend: 'excelHtml5',
                        text: 'Excel',
                        titleAttr: 'Generate Excel',
                        className: 'btn-outline-success btn-sm mr-1'
                    },
                    {
                        extend: 'csvHtml5',
                        text: 'CSV',
                        titleAttr: 'Generate CSV',
                        className: 'btn-outline-primary btn-sm mr-1'
                    },
                    {
                        extend: 'copyHtml5',
                        text: 'Copy',
                        titleAttr: 'Copy to clipboard',
                        className: 'btn-outline-primary btn-sm mr-1'
                    },
                    {
                        extend: 'print',
                        text: 'Print',
                        titleAttr: 'Print Table',
                        className: 'btn-outline-primary btn-sm'
                    }
                ],

                "language": {
                    "url": "//cdn.datatables.net/plug-ins/2.3.5/i18n/es-ES.json"
                }
            });

        
    }

function InicializarTablaConsolidacion(tabla) {

    $("#" + tabla).dataTable(
        {
            responsive: true,
            //className: 'btn-outline-secondary btn-sm',
            //pagingType: "simple_numbers",
            //select: true,
            searching: false,
            paging: false,
            info: false,
            lengthChange: false,
            dom:
                /*	--- Layout Structure 
                    --- Options
                    l	-	length changing input control
                    f	-	filtering input
                    t	-	The table!
                    i	-	Table information summary
                    p	-	pagination control
                    r	-	processing display element
                    B	-	buttons
                    R	-	ColReorder
                    S	-	Select
 
                    --- Markup
                    < and >				- div element
                    <"class" and >		- div with a class
                    <"#id" and >		- div with an ID
                    <"#id.class" and >	- div with an ID and a class
 
                    --- Further reading
                    https://datatables.net/reference/option/dom
                    --------------------------------------
                 */
                "<'row mb-3'<'col-sm-12 col-md-6 d-flex align-items-center justify-content-start'f><'col-sm-12 col-md-6 d-flex align-items-center justify-content-end'lB>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-12 col-md-5'i><'col-sm-12 col-md-7'p>>",
            buttons: [
                /*{
                    extend:    'colvis',
                    text:      'Column Visibility',
                    titleAttr: 'Col visibility',
                    className: 'mr-sm-3'
                },*/
                {
                    extend: 'pdfHtml5',
                    text: 'PDF',
                    titleAttr: 'Generate PDF',
                    className: 'btn-outline-danger btn-sm mr-1'
                },
                {
                    extend: 'excelHtml5',
                    text: 'Excel',
                    titleAttr: 'Generate Excel',
                    className: 'btn-outline-success btn-sm mr-1'
                },
                {
                    extend: 'csvHtml5',
                    text: 'CSV',
                    titleAttr: 'Generate CSV',
                    className: 'btn-outline-primary btn-sm mr-1'
                },
                {
                    extend: 'copyHtml5',
                    text: 'Copy',
                    titleAttr: 'Copy to clipboard',
                    className: 'btn-outline-primary btn-sm mr-1'
                },
                {
                    extend: 'print',
                    text: 'Print',
                    titleAttr: 'Print Table',
                    className: 'btn-outline-primary btn-sm'
                }
            ],

            "language": {
                "url": "//cdn.datatables.net/plug-ins/2.3.5/i18n/es-ES.json"
            }
        });

    //$('#js_pill_border_icon-2').tab('show');

}
    function InicializarFormulario(formulario) {

        $("#" + formulario).submit(function (event) {
            event.preventDefault();
        });
    }



    function EjecutarAccion(urlVista, verboHttp) {

        $.ajax({
            url: urlVista, // Url
            contentType: 'application/x-www-form-urlencoded; charset=utf-8', // 👈 importante
            type: verboHttp,  // Verbo HTTP
            async: false
        })
            // Se ejecuta si InicializarTablaReportestodo fue bien.
            .done(function (result) {
                if (result.length > 0) {
                    $('#dvContenido').html(result);
                }
            })
            // Se ejecuta si se produjo un error.
            .fail(function (xhr, status, error) {

            })
            // Hacer algo siempre, haya sido exitosa o no.
            .always(function () {

            });
    };

function EjecutarConsolidado(urlVista, verboHttp) {

    $.ajax({
        url: urlVista, // Url
        type: verboHttp  // Verbo HTTP
    })
        // Se ejecuta si todo fue bien.
        .done(function (result) {
            if (result.length > 0) {
                $('#js_pill_border_icon-2').html(result);
            }
        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {

        })
        // Hacer algo siempre, haya sido exitosa o no.
        .always(function () {

        });
};


    function EjecutarAccionFormulario(urlVista, verboHttp, formulario) {

        if (!ValidarFormulario(formulario)) {
            return false;
        }

        $.ajax({
            url: urlVista, // Url
            data: $('#' + formulario).serialize(),
            contentType: 'application/x-www-form-urlencoded; charset=utf-8', // 👈 importante
            type: verboHttp, // Verbo HTTP
            async: false
        })
            // Se ejecuta si todo fue bien.
            .done(function (result) {
                if (result.length > 0) {
                    $('#dvContenido').html(result);
                }
            })
            // Se ejecuta si se produjo un error.
            .fail(function (xhr, status, error) {
                alert(error);
            })
            // Hacer algo siempre, haya sido exitosa o no.
            .always(function () {
            });
    };

    function EjecutarAccionReporte(urlVista, verboHttp, formulario) {

        if (!ValidarFormulario(formulario)) {
            return false;
        }

        $.ajax({
            url: urlVista, // Url
            data: $('#' + formulario).serialize(),
            type: verboHttp  // Verbo HTTP
        })
            // Se ejecuta si todo fue bien.
            .done(function (result) {
                if (result.length > 0) {
                    $('#js_pill_border_icon-1').html(result);
                }
            })
            // Se ejecuta si se produjo un error.
            .fail(function (xhr, status, error) {
                alert(error);
            })
            // Hacer algo siempre, haya sido exitosa o no.
            .always(function () {
            });
    };

    function EjecutarAccionFormularioAtras(urlVista, verboHttp, formulario) {

        $.ajax({
            url: urlVista, // Url
            data: $('#' + formulario).serialize(),
            type: verboHttp  // Verbo HTTP
        })
            // Se ejecuta si todo fue bien.
            .done(function (result) {
                if (result.length > 0) {
                    $('#dvContenido').html(result);
                }
            })
            // Se ejecuta si se produjo un error.
            .fail(function (xhr, status, error) {
                alert(error);
            })
            // Hacer algo siempre, haya sido exitosa o no.
            .always(function () {
            });


    }





    function ValidarFormulario(formulario) {

        var totalErrores = 0

        $(".requerido").each(function () {
            if ($(this).val() == "") {
                $(this).addClass("claseerror");
                totalErrores++;
            } else {
                $(this).removeClass("claseerror");


            }
        });



        $(".iguales").each(function () {
            if ($('#Clave').val() != $('#ConfirmarClave').val()) {
                //alert("Error Correo Electronico Diferente");            
                $('#Clave').addClass("claseerror");
                $('#ConfirmarClave').addClass("claseerror");
                totalErrores++;
            } else if (totalErrores == 0) {
                $('#Clave').removeClass("claseerror");
                $('#ConfirmarClave').removeClass("claseerror");
            }
        });





        $(".emailvalido").each(function () {

            var regex = /[\w-\.]{2,}@([\w-]{2,}\.)*([\w-]{2,}\.)[\w-]{2,4}/;

            if (regex.test($(this).val().trim())) {
                $(this).removeClass("claseerror");
            } else {
                $(this).addClass("claseerror");
                totalErrores++;
            }

        });


        $(".numero").each(function () {

            if ($.isNumeric($(this).val().trim())) {
                $(this).removeClass("claseerror");
            } else {
                $(this).addClass("claseerror");
                totalErrores++;
            }

        });





        $(".cedulavalida").each(function () {
            if (!verificarCedula($(this).val())) {
                $(this).addClass("claseerror");
                totalErrores++;
            } else {
                $(this).removeClass("claseerror");
            }
        });

        if (totalErrores > 0)
            return false;
        else
            return true;
    }



    function verificarCedula(cedula) {

        if (cedula.trim().length == 0) {
            return false;
        }

        if (typeof (cedula) == 'string' && cedula.length == 10 && /^\d+$/.test(cedula)) {
            var digitos = cedula.split('').map(Number);
            var codigo_provincia = digitos[0] * 10 + digitos[1];

            //if (codigo_provincia >= 1 && (codigo_provincia <= 24 || codigo_provincia == 30) && digitos[2] < 6) {

            if (codigo_provincia >= 1 && (codigo_provincia <= 24 || codigo_provincia == 30)) {
                var digito_verificador = digitos.pop();

                var digito_calculado = digitos.reduce(
                    function (valorPrevio, valorActual, indice) {
                        return valorPrevio - (valorActual * (2 - indice % 2)) % 9 - (valorActual == 9) * 9;
                    }, 1000) % 10;
                return digito_calculado === digito_verificador;
            }
        }
        return true;
    }


function ConsultarDatosPorCedula(urlVista, verboHttp, formulario) {
    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario);
    if (response != undefined) {
        $('#RepresentanteId').val(response.id);
        $('#Apellidos').val(response.apellido);
        $('#Nombres').val(response.nombre);
        $('#Telefono').val(response.telefono);
        $('#email').val(response.email);
    } else {
        $('#RepresentanteId').val('');
        $('#Apellidos').val('');
        $('#Nombres').val('');
        $('#Telefono').val('');
        $('#email').val('');
    }
}

function ConsultarDatosPorCedulaGrid(urlVista, verboHttp, formulario, control) {
    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario);
    if (response != undefined) {
        actualizarFilaConRespuesta($(control).closest("tr"), response);
        filaEnEdicion = false;
    } 
} 

function actualizarFilaConRespuesta(fila, data) {
    fila.removeAttr('data-nuevo');
    fila.attr('data-id', data.id);

    fila.find('td').eq(0).html('<span>' + data.id + '</span>');
    fila.find('td').eq(1).html('<span>' + data.identificacion + '</span>');
    fila.find('td').eq(2).html('<span>' + data.nombre + '</span>');
    fila.find('td').eq(3).html('<span>' + data.apellido + '</span>');
    fila.find('td').eq(4).html('<span>' + data.telefono + '</span>');
    fila.find('td').eq(5).html('<span><button type="button" class="btn btn-secondary btn-sm btn-icon rounded-circle waves-effect waves-themed" onclick="return false;" title="Invitado" style="cursor: default;"><i class="fal fa-eye"></i></button></span>');

    fila.find('td').eq(6).html(`
                <button class="btn btn-danger btn-xs btn-icon rounded-circle waves-effect waves-themed btn-eliminar">
                    <i class="fal fa-times"></i>
                </button>
            `);
}

function CambioEstadoRegistro(urlAccion, verboHttp, id, estado, formulario) {

    $('#Id').val(id);
    $('#EstadoCatalogoDetalle').val(estado);

    var response = EjecutarAccionRetorno(urlAccion, verboHttp, formulario);

}


function EjecutarAccionRetorno(urlVista, verboHttp, formulario) {

    var dtoRespuesta;

    $.ajax({
        url: urlVista, // Url
        type: verboHttp,  // Verbo HTTP
        data: $('#' + formulario).serialize(),
        async: false,
    })
        // Se ejecuta si InicializarTablaReportestodo fue bien.
        .done(function (result) {
            dtoRespuesta = result;

        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {
            return error;
        })
        // Hacer algo siempre, haya sido exitosa o no.
        .always(function () {

        });
    return dtoRespuesta;
};

function toggleEstado(button, id) {
    // Determinar el nuevo estado
    const currentState = button.getAttribute('data-current-state');
    const newState = currentState === 'R' ? 'A' : 'R';

    // Actualizar inmediatamente el atributo
    button.setAttribute('data-current-state', newState);

    // Cambiar la apariencia del botón inmediatamente (feedback visual)
    if (newState === 'R') {
        // Cambiar a estado "Registrado"
        button.className = 'btn btn-dark btn-icon rounded-circle waves-effect waves-themed toggle-btn';
        button.innerHTML = '<i class="fal fa-times"></i>';
        button.setAttribute('data-current-state', 'R');

        // Cambiar imagen en la segunda columna a "off"
        const qrCol = document.getElementById('qr-col-' + id);
        qrCol.innerHTML = '<img src="Recursos/img/qr/qroff.png" class="profile-image rounded-circle" alt="Qr Off" style="width:20px; height:20px;">';

    } else {
        // Cambiar a estado "Admitido"
        button.className = 'btn btn-success btn-icon rounded-circle waves-effect waves-themed toggle-btn';
        button.innerHTML = '<i class="fal fa-edit"></i>';
        button.setAttribute('data-current-state', 'A');

        // Cambiar imagen en la segunda columna a "on"
        const qrCol = document.getElementById('qr-col-' + id);
        qrCol.innerHTML = '<img src="Recursos/img/qr/qron.webp" class="profile-image rounded-circle" alt="Qr On" style="width:20px; height:20px;">';
    }

    // Llamar a la función original para actualizar en el servidor
    CambioEstadoRegistro('../../Operacion/Reservacion/RegistrarIngresoPersona/' + id,
        'PUT', id, newState, 'frGenerico');
}

function EliminarRegistro(urlAccion, verboHttp, formulario, id) { 
    $("#Id").val(id);
    EjecutarAccionFormulario(urlAccion, verboHttp, formulario);
}

function toggleEstadoSalida(button, id) {
    // Determinar el nuevo estado
    const currentState = button.getAttribute('data-current-state');
    const newState = currentState === 'P' ? 'S' : 'P';

    // Actualizar inmediatamente el atributo
    button.setAttribute('data-current-state', newState);

    // Cambiar la apariencia del botón inmediatamente (feedback visual)
    if (newState === 'P') {
        // Cambiar a estado "Registrado"
        button.className = 'btn btn-dark btn-icon rounded-circle waves-effect waves-themed toggle-btn';
        button.innerHTML = '<i class="fal fa-times"></i>';
        button.setAttribute('data-current-state', 'P');
    } else {
        // Cambiar a estado "Admitido"
        button.className = 'btn btn-success btn-icon rounded-circle waves-effect waves-themed toggle-btn';
        button.innerHTML = '<i class="fal fa-edit"></i>';
        button.setAttribute('data-current-state', 'S');
    }

    // Llamar a la función original para actualizar en el servidor
    CambioEstadoRegistro('../../Operacion/Reservacion/RegistrarSalidaPersona/' + id,
        'PUT', id, newState, 'frGenerico');
}


/// inicia filtrado de productos

let productosSeleccionados = [];
let categoriaActual = '@categoria';


function vincularEventos() {
    // Búsqueda de productos
    $('#btnBuscar').click(buscarProductos);
    $('#filtroNombre').keypress(function (e) {
        if (e.which === 13) buscarProductos();
    });
    $('#btnLimpiarBusqueda').click(limpiarBusqueda);

    // Carrito
    $('#btnVaciarCarrito').click(vaciarCarrito);
    $('#btnFinalizar').click(finalizarSeleccion);

    // Eventos delegados para productos cargados dinámicamente
    $(document).on('click', '.btn-agregar', function () {
        const productoId = $(this).data('id');
        agregarProducto(productoId, this);
    });

    // Exportar
    $(document).on('click', '#btnExportar', exportarSeleccion);
}

// ============================================
// FUNCIONES DE PRODUCTOS (MÓDULO IZQUIERDO)
// ============================================
function buscarProductos() {
    const filtro = $('#filtroNombre').val().trim();

    // Mostrar loading
    $('#listaProductos').hide();
    $('#loadingProductos').removeClass('d-none');

    // Actualizar estado del filtro
    if (filtro) {
        $('#estadoFiltro').html(`
                    <i class="fas fa-filter"></i> 
                    Filtrando por: <strong>"${filtro}"</strong>
                `);
    } else {
        $('#estadoFiltro').html(`
                    <i class="fas fa-eye"></i> 
                    Mostrando todos los productos
                `);
    }

    // Simular búsqueda (en producción harías AJAX)
    setTimeout(() => {
        // Filtrar productos localmente
        filtrarProductosLocalmente(filtro);

        // Ocultar loading
        $('#loadingProductos').addClass('d-none');
        $('#listaProductos').fadeIn();
    }, 100);
}

function filtrarProductosLocalmente(filtro) {
    const items = $('.producto-item');
    let visibles = 0;

    items.each(function () {
        const nombre = $(this).data('nombre').toLowerCase();
        const categoria = $(this).data('categoria').toLowerCase();
        const busqueda = filtro.toLowerCase();

        if (filtro === '' || nombre.includes(busqueda) || categoria.includes(busqueda)) {
            $(this).show();
            visibles++;
        } else {
            $(this).hide();
        }
    });

    actualizarContadorProductos(visibles);

    if (visibles === 0 && filtro !== '') {
        $('#listaProductos').html(`
            <div class="text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">No se encontraron productos</h5>
                <p class="text-muted">No hay resultados para "${filtro}"</p>
                <button class="btn btn-outline-primary btn-sm" onclick="limpiarBusqueda()">
                    <i class="fas fa-redo"></i> Limpiar búsqueda
                </button>
            </div>
        `);
    }
}


function limpiarBusqueda() {
    $('#filtroNombre').val('');
    buscarProductos();
}

function recargarProductos() {
    // Simular recarga
    $('#listaProductos').fadeOut(300, function () {
        $(this).fadeIn(300);
    });

    // Mostrar notificación
    mostrarNotificacion('Productos actualizados', 'success');
}

function actualizarContadorProductos(visibles = null) {
    const total = $('.producto-card').length;
    const visiblesCount = visibles !== null ? visibles : total;

    if (visiblesCount === total) {
        $('#contadorProductos').html(`Mostrando ${total} productos`);
    } else {
        $('#contadorProductos').html(`Mostrando ${visiblesCount} de ${total} productos`);
    }
}

// ============================================
// FUNCIONES DE SELECCIÓN (MÓDULO DERECHO)
// ============================================
function agregarProducto(productoId, elemento) {
    // Encontrar la tarjeta del producto
    const card = $(elemento).closest('.producto-card');
    const productoData = {
        id: productoId,
        nombre: $("#nombre_" + productoId).val(),
        categoria: $("#subCategoria_" + productoId).val(),
        precio: $("#precio_" + productoId).val(),
        stock: $("#stock_" + productoId).val()
    };

    // Validar stock
    if (productoData.stock <= 0) {
        mostrarNotificacion('Producto sin stock disponible', 'warning');
        return;
    }

    // Verificar si ya está seleccionado
    if (productosSeleccionados.some(p => p.id === productoId)) {
        // Incrementar cantidad si ya existe
        const producto = productosSeleccionados.find(p => p.id === productoId);
        if (producto.cantidad < producto.stock) {
            producto.cantidad++;
            mostrarNotificacion(`Cantidad aumentada: ${producto.nombre}`, 'info');
        } else {
            mostrarNotificacion(`Stock máximo alcanzado para: ${producto.nombre}`, 'warning');
        }
    } else {
        // Agregar nuevo producto
        productosSeleccionados.push({
            id: productoId,
            nombre: productoData.nombre,
            categoria: productoData.categoria,
            precio: productoData.precio,
            stock: productoData.stock,
            cantidad: 1
        });

        // Efecto visual en la tarjeta
        card.addClass('selected');
        setTimeout(() => {
            card.removeClass('selected');
        }, 1000);

        mostrarNotificacion(`Producto agregado: ${productoData.nombre}`, 'success');
    }

    // Actualizar interfaz
    actualizarCarrito();

    // Guardar en localStorage
    guardarEnLocalStorage();
}

function actualizarCarrito() {
    const estadoVacio = $('#estadoVacio');
    const contenidoSeleccionados = $('#contenidoSeleccionados');
    const btnVaciar = $('#btnVaciarCarrito');
    const btnFinalizar = $('#btnFinalizar');

    // Mostrar/ocultar estados
    if (productosSeleccionados.length === 0) {
        estadoVacio.show();
        contenidoSeleccionados.addClass('d-none');
        btnVaciar.prop('disabled', true);
        btnFinalizar.prop('disabled', true);
        return;
    }

    estadoVacio.hide();
    contenidoSeleccionados.removeClass('d-none');
    btnVaciar.prop('disabled', false);
    btnFinalizar.prop('disabled', false);

    // Limpiar y rellenar tabla
    const tbody = $('#cuerpoSeleccionados');
    tbody.empty();

    let totalProductos = 0;
    let totalPagar = 0;

    productosSeleccionados.forEach((producto, index) => {
        const subtotal = producto.precio * producto.cantidad;
        totalProductos += producto.cantidad;
        totalPagar += subtotal;

        // Fila con solo 2 columnas: Producto y Cantidad
        const fila = `
            <tr class="fade-in" data-producto-id="${producto.id}">
                <!-- COLUMNA PRODUCTO -->
                <td>
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong class="d-block">${producto.nombre}</strong>
                            <div class="small text-muted">
                                <span class="badge bg-light text-dark border me-2">
                                   categoria
                                </span>
                                <span class="text-success">
                                    10 c/u
                                </span>
                                <span class="ms-2">
                                    <i class="fas fa-box"></i> 12 disp.
                                </span>
                            </div>
                        </div>
                        <div class="d-flex align-items-center">
                            <button class="btn btn-sm btn-outline-danger me-2" 
                                    onclick="removerProducto(${producto.id})"
                                    title="Eliminar producto">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </td>
                
                <!-- COLUMNA CANTIDAD -->
                <td class="text-center">
                    <div class="d-flex justify-content-center align-items-center">
                        <button class="btn btn-sm btn-outline-secondary" 
                                onclick="modificarCantidad(${producto.id}, -1)"
                                ${producto.cantidad <= 1 ? 'disabled' : ''}
                                title="Disminuir cantidad">
                            <i class="fas fa-minus"></i>
                        </button>
                        
                        <div class="mx-3 position-relative">
                            <input type="number" 
                                   class="form-control form-control-sm text-center cantidad-input" 
                                   style="width: 80px;"
                                   value="${producto.cantidad}"
                                   min="1"
                                   max="${producto.stock}"
                                   onchange="actualizarCantidadManual(${producto.id}, this.value)"
                                   onblur="validarCantidadInput(${producto.id}, this)">
                            <div class="position-absolute top-100 start-50 translate-middle-x small text-muted mt-1">
                                Stock: ${producto.stock}
                            </div>
                        </div>
                        
                        <button class="btn btn-sm btn-outline-secondary" 
                                onclick="modificarCantidad(${producto.id}, 1)"
                                ${producto.cantidad >= producto.stock ? 'disabled' : ''}
                                title="Aumentar cantidad">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;

        tbody.append(fila);
    });
}


function modificarCantidad(productoId, cambio) {
    const producto = productosSeleccionados.find(p => p.id === productoId);
    if (producto) {
        const nuevaCantidad = producto.cantidad + cambio;
        if (nuevaCantidad >= 1 && nuevaCantidad <= producto.stock) {
            producto.cantidad = nuevaCantidad;
            actualizarCarrito();
            guardarEnLocalStorage();
        }
    }
}

function actualizarCantidadManual(productoId, cantidad) {
    const producto = productosSeleccionados.find(p => p.id === productoId);
    if (producto) {
        let nuevaCantidad = parseInt(cantidad) || 1;
        nuevaCantidad = Math.max(1, Math.min(nuevaCantidad, producto.stock));
        producto.cantidad = nuevaCantidad;
        actualizarCarrito();
        guardarEnLocalStorage();
    }
}

function removerProducto(productoId) {
    if (confirm('¿Eliminar este producto de la selección?')) {
        productosSeleccionados = productosSeleccionados.filter(p => p.id !== productoId);
        actualizarCarrito();
        guardarEnLocalStorage();
        mostrarNotificacion('Producto eliminado', 'info');
    }
}

function vaciarCarrito() {
    if (productosSeleccionados.length === 0) return;

    if (confirm('¿Está seguro de vaciar todos los productos seleccionados?')) {
        productosSeleccionados = [];
        actualizarCarrito();
        localStorage.removeItem('productosSeleccionados');
        mostrarNotificacion('Carrito vaciado', 'info');
    }
}

// ============================================
// FUNCIONES DE PERSISTENCIA
// ============================================
function guardarEnLocalStorage() {
    localStorage.setItem('productosSeleccionados', JSON.stringify(productosSeleccionados));
}

function cargarDesdeLocalStorage() {
    const guardados = localStorage.getItem('productosSeleccionados');
    if (guardados) {
        try {
            productosSeleccionados = JSON.parse(guardados);
            actualizarCarrito();
        } catch (e) {
            console.error('Error al cargar datos:', e);
        }
    }
}

// ============================================
// FUNCIONES DE FINALIZACIÓN
// ============================================
function finalizarSeleccion() {
    if (productosSeleccionados.length === 0) {
        mostrarNotificacion('No hay productos seleccionados', 'warning');
        return;
    }

    // Validar cantidades
    const productosInvalidos = productosSeleccionados.filter(p => p.cantidad > p.stock);
    if (productosInvalidos.length > 0) {
        mostrarNotificacion('Algunos productos exceden el stock disponible', 'error');
        return;
    }

    escanearQRProducto('Nombre', '2'); return;

    // Preparar datos para enviar
    const datosEnvio = productosSeleccionados.map(p => ({
        ProductoId: p.id,
        ReservacionPersonaId: 5016,
        Cantidad: p.cantidad,
        Observaciones: $('#observaciones').val() || ''
    }));

    // Mostrar confirmación
    if (!confirm(`¿Confirmar la selección de ${productosSeleccionados.length} productos?`)) {
        return;
    }

    // Deshabilitar botón y mostrar loading
    const btn = $('#btnFinalizar');
    const originalHtml = btn.html();
    btn.prop('disabled', true).html(`
                <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                Guardando...
            `);

    // Enviar al servidor a pagar
    $.ajax({
        url: '../../Operacion/Pedido/GuardarPedido',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(datosEnvio),
        success: function (response) {
            mostrarNotificacion('Productos guardados exitosamente', 'success');

            // Resetear carrito
            productosSeleccionados = [];
            actualizarCarrito();
            $('#observaciones').val('');
            localStorage.removeItem('productosSeleccionados');

            //// Recargar página después de 2 segundos
            //setTimeout(() => {
            //    window.location.reload();
            //}, 2000);
        },
        error: function (xhr) {
            mostrarNotificacion('Error al guardar: ' + (xhr.responseText || 'Error desconocido'), 'error');
        },
        complete: function () {
            btn.html(originalHtml).prop('disabled', false);
        }
    });

}

function guardarPedidoDetalle() {

    // Preparar datos para enviar
    const datosEnvio = productosSeleccionados.map(p => ({
        ProductoId: p.id,
        ReservacionPersonaId: $('#ReservaPersonaId').val(),
        Cantidad: p.cantidad,
        Observaciones: $('#Observaciones').val() || ''
    }));

    // Deshabilitar botón y mostrar loading
    const btn = $('#btnFinalizar');
    const originalHtml = btn.html();
    btn.prop('disabled', true).html(`
                <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                Guardando...
            `);

    // Enviar al servidor a pagar
    $.ajax({
        url: '../../Operacion/Pedido/GuardarPedido',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(datosEnvio),
        success: function (response) {
            mostrarNotificacion('Productos guardados exitosamente', 'success');

            // Resetear carrito
            productosSeleccionados = [];
            actualizarCarrito();
            $('#observaciones').val('');
            localStorage.removeItem('productosSeleccionados');

            $('#productQRModal').modal('hide');

            //// Recargar página después de 2 segundos
            //setTimeout(() => {
            //    window.location.reload();
            //}, 2000);
        },
        error: function (xhr) {
            mostrarNotificacion('Error al guardar: ' + (xhr.responseText || 'Error desconocido'), 'error');
        },
        complete: function () {
            btn.html(originalHtml).prop('disabled', false);
        }
    });

}

// ============================================
// FUNCIONES AUXILIARES
// ============================================
function actualizarContadores() {
    $('#contadorSeleccionados').text(productosSeleccionados.length);
    actualizarContadorProductos();
}

function actualizarHora() {
    const now = new Date();
    const hora = now.getHours().toString().padStart(2, '0');
    const minutos = now.getMinutes().toString().padStart(2, '0');
    const segundos = now.getSeconds().toString().padStart(2, '0');
    $('#horaActual').text(`${hora}:${minutos}:${segundos}`);
}

function exportarSeleccion() {
    if (productosSeleccionados.length === 0) {
        mostrarNotificacion('No hay productos para exportar', 'warning');
        return;
    }

    // Crear contenido CSV
    let csv = 'Producto,Categoría,Precio Unitario,Cantidad,Subtotal\n';
    let total = 0;

    productosSeleccionados.forEach(p => {
        const subtotal = p.precio * p.cantidad;
        total += subtotal;
        csv += `"${p.nombre}","${p.categoria}",${p.precio},${p.cantidad},${subtotal}\n`;
    });

    csv += `\nTotal,,,${productosSeleccionados.reduce((a, b) => a + b.cantidad, 0)},${total}`;

    // Crear y descargar archivo
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seleccion-productos-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    mostrarNotificacion('Exportación completada', 'success');
}

function mostrarNotificacion(mensaje, tipo = 'info') {
    // Remover notificaciones anteriores
    $('.notificacion-flotante').remove();

    // Configurar colores según tipo
    const colores = {
        success: 'bg-success',
        error: 'bg-danger',
        warning: 'bg-warning',
        info: 'bg-info'
    };

    const color = colores[tipo] || 'bg-info';
    const icono = tipo === 'success' ? 'fa-check-circle' :
        tipo === 'error' ? 'fa-exclamation-circle' :
            tipo === 'warning' ? 'fa-exclamation-triangle' :
                'fa-info-circle';

    // Crear notificación
    const notificacion = $(`
                <div class="notificacion-flotante position-fixed ${color} text-white p-3 rounded shadow-lg" 
                     style="top: 20px; right: 20px; z-index: 9999; max-width: 300px; animation: slideIn 0.3s ease;">
                    <div class="d-flex align-items-center">
                        <i class="fas ${icono} fa-2x me-3"></i>
                        <div>
                            <strong>${mensaje}</strong>
                        </div>
                    </div>
                </div>
            `);

    $('body').append(notificacion);

    // Auto-remover después de 3 segundos
    setTimeout(() => {
        notificacion.fadeOut(300, function () {
            $(this).remove();
        });
    }, 3000);
}


function imprimirDirectamente() {
    if (productosSeleccionados.length === 0) return;

    // Crear HTML simple para impresión rápida
    let htmlImpresion = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Pedido Rápido</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 12px; }
                h2 { text-align: center; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #000; padding: 5px; }
                th { background: #eee; }
                .total { font-weight: bold; font-size: 14px; }
                .text-right { text-align: right; }
                @media print {
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="no-print" style="text-align: center; margin-bottom: 20px;">
                <button onclick="window.print()" style="padding: 10px 20px;">Imprimir</button>
                <button onclick="window.close()" style="padding: 10px 20px;">Cerrar</button>
            </div>
            
            <h2>PEDIDO RÁPIDO</h2>
            <p><strong>Fecha:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>N° Productos:</strong> pedido</p>
            
            <table>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Cantidad</th>
                        <th>Precio</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
    `;

    let total = 0;
    productosSeleccionados.forEach(p => {
        const subtotal = p.precio * p.cantidad;
        total += subtotal;

        htmlImpresion += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.cantidad}</td>
                <td class="text-right">10</td>
                <td class="text-right">12</td>
            </tr>
        `;
    });

    htmlImpresion += `
                </tbody>
                <tfoot>
                    <tr class="total">
                        <td colspan="3" class="text-right">TOTAL:</td>
                        <td class="text-right">13</td>
                    </tr>
                </tfoot>
            </table>
            
            <div style="margin-top: 20px;">
                <p><strong>Observaciones:</strong>Ninguna</p>
            </div>
            
            <div style="margin-top: 40px; border-top: 1px solid #000; padding-top: 10px; font-size: 10px;">
                <p>Documento generado automáticamente - ${new Date().toLocaleDateString()}</p>
            </div>
        </body>
        </html>
    `;

    // Abrir ventana de impresión
    const printWindow = window.open('', '_blank');
    printWindow.document.open();
    printWindow.document.write(htmlImpresion);
    printWindow.document.close();

    // Esperar a que cargue e imprimir
    printWindow.onload = function () {
        printWindow.print();
    };
}

function finalizarSeleccionNuevo() {
    if (productosSeleccionados.length === 0) {
        mostrarNotificacion('No hay productos seleccionados', 'warning');
        return;
    }

    // Validar cantidades
    const productosInvalidos = productosSeleccionados.filter(p => p.cantidad > p.stock);
    if (productosInvalidos.length > 0) {
        mostrarNotificacion('Algunos productos exceden el stock disponible', 'error');
        return;
    }

    // Preparar datos
    const observaciones = $('#observaciones').val() || '';

    // Mostrar confirmación
    const confirmacion = `
        ¿Desea guardar el pedido de ${productosSeleccionados.length} productos?
        <br><br>
        <strong>Se requerirá escanear código QR de autorización</strong>
        <br>
        <small class="text-muted">Total: $${productosSeleccionados.reduce((sum, p) => sum + (p.precio * p.cantidad), 0).toFixed(2)}</small>
    `;

    if (!confirm(confirmacion.replace(/<[^>]*>/g, ''))) {
        return;
    }

    // Deshabilitar botón temporalmente
    const btn = $('#btnFinalizar');
    const originalHtml = btn.html();
    btn.prop('disabled', true).html(`
        <span class="spinner-border spinner-border-sm me-2" role="status"></span>
        Preparando...
    `);

    // Iniciar proceso de guardado con QR
    setTimeout(async () => {
        try {
            const resultado = await QRScanner.iniciarGuardadoConQR(productosSeleccionados, observaciones);

            if (resultado) {
                // El proceso continuará en el modal de QR
                console.log('Proceso de QR iniciado');
            } else {
                mostrarNotificacion('No se pudo iniciar el escaneo QR', 'error');
            }

        } catch (error) {
            console.error('Error al iniciar QR:', error);
            mostrarNotificacion('Error al iniciar escaneo QR', 'error');
        } finally {
            // Restaurar botón
            btn.prop('disabled', false).html(originalHtml);
        }
    }, 500);
}
