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
                ordering: false,
                "language": {
                    url: "//cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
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

function EjecutarAccionCargaDiv(urlVista, verboHttp, divContenido) {

    $.ajax({
        url: urlVista, // Url
        contentType: 'application/x-www-form-urlencoded; charset=utf-8', // 👈 importante
        type: verboHttp,  // Verbo HTTP
        async: false
    })
        // Se ejecuta si InicializarTablaReportestodo fue bien.
        .done(function (result) {
            if (result.length > 0) {
                $('#' + divContenido).html(result);
            }
        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {
            alert(xhr.responseJSON.error);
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
                    cerrarModalYBackdrop("modalPago");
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


function LimpiarFormulario(formulario) {
    var $form = $("#" + formulario);

    $form.find(".LimpiarControl").each(function () {
        var $control = $(this);

        // Dependiendo del tipo de control, se limpia de manera adecuada
        if ($control.is("input[type=text], input[type=password], input[type=email], input[type=number], input[type=date], input[type=tel]")) {
            $control.val("");
        } else if ($control.is("textarea")) {
            $control.val("");
        } else if ($control.is("select")) {
            $control.prop("selectedIndex", 0); // Reinicia al primer valor
        } else if ($control.is("input[type=checkbox], input[type=radio]")) {
            $control.prop("checked", false);
        }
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

function ConsultarReservacioIdentificacion(urlVista, verboHttp, formulario) {
    if ($('#Identificacion').val() == '')
        return;

    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario);
    if (response != undefined) {
        $('#ReservacionPersonaId').val(response.reservacionPersona[response.reservacionPersona.length - 1].id);
        $('#ReservacionPersonaIdOrden').val(response.reservacionPersona[response.reservacionPersona.length - 1].id);
        $('#ReservaPersonaId').val(response.reservacionPersona[response.reservacionPersona.length - 1].id);
        $('#Nombres').val(response.nombre + " " + response.apellido);
        $('#IdentificacionCliente').val(response.identificacion);
    } else {
        $('#ReservacionPersonaId').val('');
        $('#ReservacionPersonaIdOrden').val('');
        $('#ReservaPersonaId').val('');
            $('#Nombres').val('');
        $('#IdentificacionCliente').val('');

    }

}

function ConsultarDatosPorCedula(urlVista, verboHttp, formulario) {

    if ($('#Identificacion').val() == '')
        return;

    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario);
    if (response != undefined) {
        $('#RepresentanteId').val(response.id);
        $('#Apellidos').val(response.apellido);
        $('#Nombres').val(response.nombre);
        $('#Telefono').val(response.telefono);
        $('#Email').val(response.email);
        if ($('#Direccion') != undefined)
            $('#Direccion').val(response.direccion);
        if ($('#PersonaId') != undefined)
            $('#PersonaId').val(response.id);
    } else {
        $('#RepresentanteId').val('');
        $('#Apellidos').val('');
        $('#Nombres').val('');
        $('#Telefono').val('');
        $('#email').val('');
        if ($('#Direccion') != undefined)
            $('#Direccion').val('');
        if ($('#PersonaId') != undefined)
            $('#PersonaId').val('');
    }
}

function ConsultarDatosPorCedulaGrid(urlVista, verboHttp, formulario, control) {

    if (control.value == "")
        return;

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
                <a class="btn btn-dark btn-icon rounded-circle waves-effect waves-themed toggle-btn"
                    data-id=` + data.id + `
                    data-current-state="false"
                    href="javascript:void(0)"
                    onclick="RegistroParqueadero(this, ` + data.id + `)"
                    role="button">
                    <i class="fal fa-times"></i>
                </a>
            `);

    fila.find('td').eq(7).html(`
                <a class="btn btn-danger btn-block btn-icon rounded-circle waves-effect waves-themed" data-toggle='confirmation'>
                    <i class="fal fa-times"></i>
                </a>
            `);

    filaEnEdicion = false;
}

function CambioEstadoRegistro(urlAccion, verboHttp, id, estado, formulario) {

    $('#Id').val(id);
    $('#EstadoCatalogoDetalle').val(estado);

    var response = EjecutarAccionRetorno(urlAccion, verboHttp, formulario);

}

function RegistrarParqueadero(urlAccion, verboHttp, id, estado, formulario) {

    $('#ReservacionPersonaId').val(id);
    $('#Parqueadero').val(estado);

    return EjecutarAccionRetorno(urlAccion, verboHttp, formulario);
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
            alert(xhr.responseJSON.error);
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

function RegistroParqueadero(button, id) {
    // Determinar el nuevo estado
    const currentState = button.getAttribute('data-current-state');
    const newState = currentState === 'true' ? 'false' : 'true';

    var respuesta = RegistrarParqueadero('../../Operacion/Reservacion/RegistrarParqueadero/' + id,
        'PUT', id, newState, 'frParqueadero');

    if (respuesta != "Ok") {
        return;
    }

    // Actualizar inmediatamente el atributo
    button.setAttribute('data-current-state', newState);

    // Cambiar la apariencia del botón inmediatamente (feedback visual)
    if (newState === 'false') {
        // Cambiar a estado "Registrado"
        button.className = 'btn btn-dark btn-icon rounded-circle waves-effect waves-themed toggle-btn';
        button.innerHTML = '<i class="fal fa-times"></i>';
        button.setAttribute('data-current-state', 'false');
    } else {
        // Cambiar a estado "Admitido"
        button.className = 'btn btn-success btn-icon rounded-circle waves-effect waves-themed toggle-btn';
        button.innerHTML = '<i class="fal fa-edit"></i>';
        button.setAttribute('data-current-state', 'true');
    }

}

/// inicia filtrado de productos

let productosSeleccionados = [];
let categoriaActual = '@categoria';


function vincularEventos() {
    // Búsqueda de productos
    $('#btnBuscar').click(buscarProductos);
    //$('#filtroNombre').keyup(function (e) {
    //    buscarProductos();
    //});
    $('#btnLimpiarBusqueda').click(limpiarBusqueda);

    // Carrito
    $('#btnVaciarCarrito').click(vaciarCarrito);
    $('#btnFinalizar').click(finalizarSeleccion);

    //// Eventos delegados para productos cargados dinámicamente
    //$(document).on('click', '.btn-agregar', function () {
    //    const productoId = $(this).data('id');
    //    agregarProducto(productoId, this);
    //});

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
    const items = $('.producto-card');
    let visibles = 0;

    items.each(function () {
        const nombre = $(this).data('nombre').toLowerCase();
        const codigo = $(this).data('codigo').toLowerCase();
        const busqueda = filtro.toLowerCase();

        if (filtro === '' || nombre.startsWith(busqueda) || codigo.startsWith(busqueda)) {
            $(this).closest('.poductofiltroBuscar').show();
            visibles++;
        } else {
            $(this).closest('.poductofiltroBuscar').hide();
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
    var $div = $(".producto_" + productoId);
    const productoData = {
        id: productoId,
        nombre: $div.data("nombre"),
        codigo: $div.data("codigo"),
        categoria: $div.data("categoria"),
        preciounitario: $div.data("preciounitario"),
        precioiva: $div.data("precioiva"),
        preciototal: $div.data("preciototal"),
        stock: $div.data("stock")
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
            codigo: productoData.codigo,
            categoria: productoData.categoria,
            preciounitario: productoData.preciounitario,
            precioiva: productoData.precioiva,
            preciototal: productoData.preciototal,
            stock: productoData.stock,
            cantidad: 1,
            observacion: '',
        });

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
        const subtotal = producto.preciototal * producto.cantidad;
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
                                   ${producto.codigo}
                                </span>
                                <span class="text-success">
                                    ${producto.preciototal}
                                </span>
                                <span class="ms-2">
                                    <i class="fas fa-box"></i> ${producto.stock} 
                                </span>
                            </div>
                        </div>

                        <div class="d-flex align-items-center">
                            <button class="btn btn-sm btn-outline-info me-2"
                                    onclick="IngresarComentario(${producto.id})"
                                    title="Ingresar Comentario">
                                <i class="fas fa-info"></i>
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

                        <div class="d-flex align-items-center">&nbsp;
                            <button class="btn btn-sm btn-outline-danger me-2"
                                    onclick="removerProducto(${producto.id})"
                                    title="Eliminar producto">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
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
        PrecioUnitario: p.preciounitario,
        PrecioIva: p.precioiva,
        PrecioTotal: p.preciototal,
        Cantidad: p.cantidad,
        Observacion: p.observacion,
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

function ConsultarDatosPedidoFactura(urlVista, verboHttp, divContenido, valor) {
    if (valor == "")
        return;

    EjecutarAccionCargaDiv(urlVista, verboHttp, divContenido)
}

// PEDIDOS BAR TENDER

// Obtener color del estado actual
function getStatusColor(status) {
    const colors = {
        'preparing': '#f44336',
        'ready': '#2e7d32'
    };
    return colors[status] || '#666';
}
// Obtener ancho de la barra de progreso
function getProgressWidth(status) {
    const widths = {
        'preparing': 50,
        'ready': 100
    };
    return widths[status] || 0;
}

// Generar hora actual formateada
function getStatusTime() {
    const now = new Date();
    return ` • ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

function EntregarPedido(urlVista, verboHttp, formulario, itemId, status, clickedElement) {
    $('#Id').val(itemId);
    $('#Entregado').val(status);

    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario);

    if (response == "Ok") {
        $(clickedElement).closest("tr").remove();
    }

}

// Actualizar estado de un item
function updateItemStatus(urlVista, verboHttp, formulario, itemId, status, clickedElement) {
    $('#Id').val(itemId);
    $('#Estado').val(status);

    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario);

    // Encontrar la fila del item
    const row = clickedElement.closest('tr');
    row.setAttribute('data-item', itemId);

    // Actualizar la clase de la fila
    row.className = `${status}-row`;

    // Encontrar todos los botones del mismo item
    const container = clickedElement.parentElement;
    const allButtons = container.querySelectorAll('.status-btn');

    // Determinar qué botones deben estar activos basado en el nuevo estado
    const statusOrder = ['preparing', 'ready'];
    const newStatusIndex = statusOrder.indexOf(status);

    // Activar todos los estados hasta el seleccionado (incluyéndolo)
    allButtons.forEach(btn => {
        const btnStatus = btn.getAttribute('data-status');
        const btnIndex = statusOrder.indexOf(btnStatus);

        if (btnIndex <= newStatusIndex) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Actualizar la barra de progreso
    const progressFill = row.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.className = `progress-fill ${status}`;
        progressFill.style.width = `${getProgressWidth(status)}%`;
    }

    // Actualizar etiquetas de progreso
    const progressLabels = row.querySelectorAll('.progress-labels span');
    progressLabels.forEach((label, index) => {
        if (index <= newStatusIndex) {
            label.classList.add('active');
        } else {
            label.classList.remove('active');
        }
    });

    // Actualizar el texto del estado actual
    const statusText = row.querySelector('.current-status');
    statusText.innerHTML = `
        <i class="fas fa-circle" style="color: ${getStatusColor(status)}"></i>
        ${getStatusText(status)}
        <span class="status-time">${getStatusTime()}</span>
    `;

    // Actualizar en memoria (en una app real, sería una llamada AJAX)
    //const itemIndex = sampleOrder.items.findIndex(item => item.id === itemId);
    //if (itemIndex !== -1) {
    //    sampleOrder.items[itemIndex].status = status;
    //}

    

    // Mostrar notificación
    showMessage(`${itemId}: Cambiado a "${getStatusText(status)}"`, 'info');

    // Verificar si todos los items están entregados
    checkAllDelivered();
}

// Verificar si todos los items están entregados
function checkAllDelivered() {
    const allItems = document.querySelectorAll('.order-table tbody tr');
    const deliveredItems = document.querySelectorAll('.ready-row');

    if (allItems.length === deliveredItems.length && allItems.length > 0) {
        showMessage('¡Todos los items han sido entregados! Puedes finalizar el pedido.', 'success');
        finishBtn.classList.add('pulse');
        setTimeout(() => {
            finishBtn.classList.remove('pulse');
        }, 3000);
    }
}

// Obtener texto del estado
function getStatusText(status) {
    const statusMap = {
        'preparing': 'Preparando',
        'ready': 'Completado',
    };
    return statusMap[status] || status;
}

// Mostrar mensajes
function showMessage(message, type) {
    // Remover mensaje anterior si existe
    const oldMessage = document.querySelector('.message');
    if (oldMessage) oldMessage.remove();

    // Crear nuevo mensaje
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;

    // Estilos para el mensaje
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 6px;
        color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-width: 300px;
        max-width: 400px;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-weight: 500;
    `;

    // Colores según tipo
    const colors = {
        success: '#4caf50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196f3'
    };

    messageDiv.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(messageDiv);

    // Auto-remover después de 4 segundos
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.remove();
        }
    }, 4000);
}

function sumarPagos() {
    let total = 0;
    let valorTotal = parseFloat($("#PrecioTotal").html());
    // Recorre todas las celdas con clase 'pago'
    $("#tablaDetalles tbody .pago").each(function () {
        let valor = parseFloat($(this).val());
        if (!isNaN(valor)) {
            total += valor;
        }
    });

    // Coloca el total en la última fila (tfoot)
    $("#sumaPagos").text((total - valorTotal).toFixed(2));
}


// En tu archivo JavaScript principal o en un script aparte
function verDetallePedido(pedidoId) {

    $('#detallePedidoModal').modal('show');
    return;

    $.ajax({
        url: '@Url.Action("ObtenerDetallePedido", "Pedidos")',
        type: 'GET',
        data: { id: pedidoId },
        beforeSend: function () {
            // Mostrar spinner de carga
            $('#detallePedidoModal .modal-body').html(`
                <div class="text-center py-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Cargando...</span>
                    </div>
                    <p class="mt-3">Cargando detalles del pedido...</p>
                </div>
            `);
            $('#detallePedidoModal').modal('show');
        },
        success: function (response) {
            // Actualizar el contenido del modal con la vista parcial
            $('#detallePedidoModal .modal-content').html(response);
            $('#detallePedidoModal').modal('show');
        },
        error: function () {
            $('#detallePedidoModal .modal-body').html(`
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Error al cargar los detalles del pedido. Intente nuevamente.
                </div>
            `);
        }
    });
}


// PARA AGRUPAR CUENTAS

function agregarcuenta(productoId, elemento) {
    // Encontrar la tarjeta del producto
    var $div = $(".producto_" + productoId);
    const productoData = {
        id: productoId,
        nombre: $div.data("nombre"),
        categoria: $div.data("categoria"),
        preciounitario: $div.data("preciounitario"),
        precioiva: $div.data("precioiva"),
        preciototal: $div.data("preciototal"),
        stock: $div.data("stock")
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
            preciounitario: productoData.preciounitario,
            precioiva: productoData.precioiva,
            preciototal: productoData.preciototal,
            stock: productoData.stock,
            cantidad: 1
        });

        mostrarNotificacion(`Producto agregado: ${productoData.nombre}`, 'success');
    }

    // Actualizar interfaz
    actualizarCarritoCuenta();

    // Guardar en localStorage
    guardarEnLocalStorage();
}

function actualizarCarritoCuenta() {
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
    const tbody = $('#cuerpoSeleccionadosCuenta');
    tbody.empty();

    let totalProductos = 0;
    let totalPagar = 0;

    productosSeleccionados.forEach((producto, index) => {
        const subtotal = producto.preciototal * producto.cantidad;
        totalProductos += producto.cantidad;
        totalPagar += subtotal;

        // Fila con solo 2 columnas: Producto y Cantidad
        const filaCuenta = `
<tr class="fade-in" data-producto-id="${producto.id}">
    <!-- COLUMNA PRODUCTO -->
    <td>
        <div class="d-flex justify-content-between align-items-center">
            <div>
                <strong class="d-block">${producto.nombre}</strong>
            </div>
        </div>
    </td>

    <!-- COLUMNA CANTIDAD -->
    <td>
        <div class="d-flex justify-content-evenly align-items-center">
            <span>Orden Id: ${producto.id}</span>
            <span>Productos: ${producto.cantidad}</span>
            <span>Valor Total: ${producto.preciototal}</span>

            <div class="d-flex align-items-center">
                <button class="btn btn-sm btn-outline-danger me-2"
                        onclick="removerProducto(${producto.id})"
                        title="Eliminar producto">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    </td>
</tr>

<style>
td { vertical-align: middle; /* centra verticalmente */ } td .d-flex { width: 100%; justify-content: space-between; /* distribuye uniformemente */ align-items: center; } td span { display: inline-block; min-width: 120px; /* ancho fijo para alineación */ text-align: center; /* centra texto dentro del span */ }
</style>

        `;

        tbody.append(filaCuenta);
    });
}

function cerrarModalYBackdrop(divModal) {
    // Ocultar el modal
    $('#' + divModal).modal('hide');

    // Esperar a que termine la animación y eliminar el backdrop
    setTimeout(function () {
        $('.modal-backdrop').remove();
        $('body').removeClass('modal-open');
        $('body').css('padding-right', ''); // Eliminar padding añadido por Bootstrap
    }, 500); // Tiempo de la animación fade
}

function IngresarComentario(ProductoId) {
    const producto = productosSeleccionados.find(p => p.id === ProductoId);
    if (producto) {
        $('#Observacion').val(producto.observacion);
    }
    $('#ProductoId').val(ProductoId);

    $('#modalComentario').modal('show');    
}

function GuardarComentario() {
    var ProductoId = parseInt($('#ProductoId').val(), 10);
    // Ocultar el modal
    const producto = productosSeleccionados.find(p => p.id === ProductoId);
    if (producto) {
        producto.observacion = $('#Observacion').val();
    }

    guardarEnLocalStorage();

    $('#modalComentario').modal('hide');
}

function FinalizarPedido(urlVista, verboHttp, formulario, itemId, status) {
    $('#Id').val(itemId);
    $('#Estado').val(status);

    const allItems = document.querySelectorAll('.order-table tbody tr');
    const deliveredItems = document.querySelectorAll('.ready-row');

    if (allItems.length !== deliveredItems.length || allItems.length <= 0) {
        alert("No se puede finalizar el pedido. Existen ítems que no están en estado Listo.");
        return;
    }
    EjecutarAccionFormulario(urlVista, verboHttp, formulario);
}


