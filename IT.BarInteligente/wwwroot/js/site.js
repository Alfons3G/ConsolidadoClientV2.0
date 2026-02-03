window.AppState = window.AppState || {};
AppState.filaEnEdicion = false;

$(document).ajaxStart(function () {
    $("#loading").show();
});

$(document).ajaxStop(function () {
    $("#loading").hide();
});

function InicializarDatePicker(dpcontrol) {
    $('#' + dpcontrol).datepicker({
        format: 'yyyy-mm-dd',
        autoclose: true
    });
}

function InicializarTablaConsultaServidor(urlAccion, verboHttp, formulario, tabla) {

    var table = $("#" + tabla).DataTable(
        {
            responsive: true,

            className: 'btn-outline-secondary btn-sm',
            pagingType: "simple_numbers",
            select: true,
            ordering: false,
            processing: true,
            serverSide: true,

            ajax: {
                url: '../../Administracion/Persona/ConsultarPersonas',
                type: 'POST',
                //data: function (d) { // 👇 Aquí agregas tu valor por defecto 
                //    d.search.value = "*carga*01*";
                //}
            },

            columns: [
                { data: "id", title: "ID" },
                { data: "identificacion", title: "Identificación" },
                {
                    data: null,
                    title: "Nombre",
                    render: function (data, type, row) {
                        return row.nombre + " " + row.apellido;
                    }
                },
                { data: "telefono", title: "Teléfono" },
                { data: "email", title: "Email" },
                {
                    data: null,
                    title: "Acciones",
                    orderable: false,
                    searchable: false,
                    render: function (data, type, row) {
                        return `
                    <a class="btn btn-info btn-xs btn-icon rounded-circle waves-effect waves-themed" 
                       href="javascript:parent.EjecutarAccion('../../Administracion/Persona/PersonaInicio?PersonaId=${row.id}', 'get')" 
                       role="button">
                        <i class="fal fa-edit"></i>
                    </a>
                    <a class="btn btn-danger btn-xs btn-icon rounded-circle waves-effect waves-themed" 
                       data-toggle="confirmation">
                        <i class="fal fa-times"></i>
                    </a>
                `;
                    }
                }
            ],


            "language": {
                url: "https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json",
                search: ""

            }
        });

    table.on('init.dt', function () {
        var input = $('#' + tabla + '_filter input');
        input.off(); // quitar todos los eventos que DataTables agregó
        input.on('keyup', function (e) {
            var value = this.value;
            if (value.length >= 3 || e.keyCode === 9) { // 9 = Tab
                table.search(value).draw();
            }
        });
    });

    table.on('draw.dt', function () {
        InicializarDataToggleConfirmation(urlAccion, verboHttp, formulario);
    });


    InicializarDataToggleConfirmation(urlAccion, verboHttp, formulario);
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
                    search: "",
                    url: "https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
                }
            });

        if (InicializarTabla === "") {
            return;
        }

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

                var id = $(this).parents('tr').find('td:eq(0)').text().trim();
                var retorno = "Ok";

                if (id != "nuevo") {
                    retorno = EliminarRegistro(urlAccion, verboHttp, formulario, id);
                }

                if (retorno === "Ok")
                    varTabla.row($(this).parents('tr')).remove().draw(false);


            },
        });
}

function InicializarDataToggleConfirmation(urlAccion, verboHttp, formulario) {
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
            var tabla = $(this).closest('table');
            var tablaId = tabla.attr('id');
            if (tablaId == "dtReservaPersona")
                AppState.filaEnEdicion = false;

            var retorno = "Nuevo";
            var varTabla = tabla.DataTable();
            var id = $(this).parents('tr').find('td:eq(0)').text().trim();

            if (id.trim() === 'Nuevo') {
                varTabla.row($(this).closest('tr')).remove().draw(false);
                return;
            }
            else {
                retorno = EliminarRegistro(urlAccion, verboHttp, formulario, id);

                if (retorno == "Ok")
                    varTabla.row($(this).closest('tr')).remove().draw(false);
            }
        
    }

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
                    search: "",
                    "url": "https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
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
                search: "",
                "url": "https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
            }
        });

    //$('#js_pill_border_icon-2').tab('show');

}
    function InicializarFormulario(formulario) {

        $("#" + formulario).submit(function (event) {
            event.preventDefault();
        });

        $(document).ready(function () {
            $("#" + formulario).on("keydown", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault(); // evita que se envíe el formulario
                    return false;
                }
            });
        });
    }



    function EjecutarAccion(urlVista, verboHttp) {

        $.ajax({
            url: urlVista, // Url
            contentType: 'application/x-www-form-urlencoded; charset=utf-8', // 👈 importante
            type: verboHttp,  // Verbo HTTP
            //async: false
        })
            // Se ejecuta si InicializarTablaReportestodo fue bien.
            .done(function (result) {
                if (result.length > 0) {
                    $('#dvContenido').html(result);
                }
            })
            // Se ejecuta si se produjo un error.
            .fail(function (xhr, status, error) {
                var responseObj = JSON.parse(xhr.responseText);
                mostrarModal('error', responseObj.error);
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
        //async: false
    })
        // Se ejecuta si InicializarTablaReportestodo fue bien.
        .done(function (result) {
            if (result.length > 0) {
                $('#' + divContenido).html(result);
            }
        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {
            var responseObj = JSON.parse(xhr.responseText);
            mostrarModal('error', responseObj.error);
        })
        // Hacer algo siempre, haya sido exitosa o no.
        .always(function () {

        });
};

function EjecutarAccionCargaPedidosMesero(urlVista, verboHttp, divContenido) {

    $.ajax({
        url: urlVista, // Url
        contentType: 'application/x-www-form-urlencoded; charset=utf-8', // 👈 importante
        type: verboHttp,  // Verbo HTTP
        global: false,
        //async: false
    })
        // Se ejecuta si InicializarTablaReportestodo fue bien.
        .done(function (result) {
            if (result.length > 0) {
                $('#' + divContenido).html(result);
            }
        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {
            var responseObj = JSON.parse(xhr.responseText);
            mostrarModal('error', responseObj.error);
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
            var responseObj = JSON.parse(xhr.responseText);
            mostrarModal('error', responseObj.error);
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
            //async: false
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
                var responseObj = JSON.parse(xhr.responseText);
                mostrarModal('error', responseObj.error);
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
                var responseObj = JSON.parse(xhr.responseText);
                mostrarModal('error', responseObj.error);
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
                var responseObj = JSON.parse(xhr.responseText);
                mostrarModal('error', responseObj.error);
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
    var totalErrores = 0;
    var $form = $("#" + formulario);

    $form.find(".requerido").each(function () {
        let valor = $(this).val();

        if (valor === null || valor.trim() === "") {
            $(this).addClass("claseerror");
            totalErrores++;
        } else {
            $(this).removeClass("claseerror");
        }
    });

    $form.find(".iguales").each(function () {
        if ($form.find('#Clave').val() !== $form.find('#ConfirmarClave').val()) {
            $form.find('#Clave').addClass("claseerror");
            $form.find('#ConfirmarClave').addClass("claseerror");
            totalErrores++;
        } else if (totalErrores === 0) {
            $form.find('#Clave').removeClass("claseerror");
            $form.find('#ConfirmarClave').removeClass("claseerror");
        }
    });

    $form.find(".emailvalido").each(function () {
        var regex = /[\w-\.]{2,}@([\w-]{2,}\.)*([\w-]{2,}\.)[\w-]{2,4}/;
        if (regex.test($(this).val().trim())) {
            $(this).removeClass("claseerror");
        } else {
            $(this).addClass("claseerror");
            totalErrores++;
        }
    });

    $form.find(".numero").each(function () {
        if ($.isNumeric($(this).val().trim())) {
            $(this).removeClass("claseerror");
        } else {
            $(this).addClass("claseerror");
            totalErrores++;
        }
    });

    $form.find(".cedulavalida").each(function () {
        let tipoDoc = $("#TipoIdentificacion").val();

        if (tipoDoc === "C") {
            let valor = $(this).val().trim();
            let $mensajeError = $(this).next(".mensaje-error"); // busca un span junto al input

            // Si no existe el span, lo creamos
            if ($mensajeError.length === 0) {
                $mensajeError = $("<span class='mensaje-error'></span>");
                $(this).after($mensajeError);
            }

            // Validar longitud y cédula
            if (valor.length !== 10) {
                $(this).addClass("claseerror");
                $mensajeError.text("Cédula debe tener exactamente 10 caracteres");
                totalErrores++;
            } else if (!verificarCedula(valor)) {
                $(this).addClass("claseerror");
                $mensajeError.text("La Cédula es inválida.");
                totalErrores++;
            } else {
                $(this).removeClass("claseerror");
                $mensajeError.text(""); // limpiar mensaje
            }
        }
    });

    $form.find(".rucvalido").each(function () {
        let tipoDoc = $("#TipoIdentificacion").val();

        if (tipoDoc === "R") {
            let valor = $(this).val().trim();
            let $mensajeError = $(this).next(".mensaje-error");

            // Si no existe el span, lo creamos
            if ($mensajeError.length === 0) {
                $mensajeError = $("<span class='mensaje-error'></span>");
                $(this).after($mensajeError);
            }

            // Validar longitud y cédula
            if (valor.length !== 13) {
                $(this).addClass("claseerror");
                $mensajeError.text("RUC debe tener exactamente 13 caracteres");
                totalErrores++;
            } else {
                $(this).removeClass("claseerror");
                $mensajeError.text(""); // limpiar mensaje
            }
        }
    });

    return totalErrores === 0;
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

    var response = EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario);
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

    var response = EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario);
    if (response != undefined) {
        $('#RepresentanteId').val(response.id);
        $('#Apellido').val(response.apellido);
        $('#Nombre').val(response.nombre);
        $('#Telefono').val(response.telefono);
        $('#Email').val(response.email);
        $('#TipoIdentificacion').val(response.tipoIdentificacion);
        $('#Sexo').val(response.sexo);
        $('#FechaNacimiento').val(response.fechaNacimiento);
        if ($('#Direccion') != undefined)
            $('#Direccion').val(response.direccion);
        if ($('#PersonaId') != undefined)
            $('#PersonaId').val(response.id);
    } else {
        $('#RepresentanteId').val('0');
        $('#Apellido').val('');
        $('#Nombre').val('');
        $('#Telefono').val('');
        $('#Email').val('');
        $('#Sexo').val('');
        $('#FechaNacimiento').val('');

        if ($('#Direccion') != undefined)
            $('#Direccion').val('');
        if ($('#PersonaId') != undefined)
            $('#PersonaId').val('');
    }
}

function ConsultarDatosPorCedulaGrid(urlVista, verboHttp, formulario, control) {

    if (control.value == "")
        return;

    var response = EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario);
    if (response != undefined) {
        actualizarFilaConRespuesta($(control).closest("tr"), response);
        InicializarDataToggleConfirmation();
        AppState.filaEnEdicion = false;
    } else {
        $('#Identificacion').val(control.value);
        $('#modalPersona').modal('show');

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
                <a class="btn btn-success btn-icon rounded-circle waves-effect waves-themed toggle-btn"
                    data-id=` + data.id + `
                    data-current-state="true"
                    href="javascript:void(0)"
                    onclick="RegistroCover(this, ` + data.id + `)"
                    role="button">
                    <i class="fal fa-edit"></i>
                </a>
            `);
    fila.find('td').eq(7).html(`
                <a class="btn btn-dark btn-icon rounded-circle waves-effect waves-themed toggle-btn"
                    data-id=` + data.id + `
                    data-current-state="false"
                    href="javascript:void(0)"
                    onclick="RegistroParqueadero(this, ` + data.id + `)"
                    role="button">
                    <i class="fal fa-times"></i>
                </a>
            `);

    fila.find('td').eq(8).html(`
                <a class="btn btn-danger btn-block btn-icon rounded-circle waves-effect waves-themed" data-toggle='confirmation'>
                    <i class="fal fa-times"></i>
                </a>
            `);

    AppState.filaEnEdicion = false;
}

function CambioEstadoRegistro(urlAccion, verboHttp, id, estado, formulario) {

    $('#Id').val(id);
    $('#EstadoCatalogoDetalle').val(estado);

    return EjecutarAccionRetornoEstados(urlAccion, verboHttp, formulario);
}

function RegistrarParqueadero(urlAccion, verboHttp, id, estado, formulario) {

    $('#ReservacionPersonaId').val(id);
    $('#Parqueadero').val(estado);

    return EjecutarAccionRetornoEstados(urlAccion, verboHttp, formulario);
}

function RegistrarCover(urlAccion, verboHttp, id, estado, formulario) {

    $('#CoverReservacionPersonaId').val(id);
    $('#Cover').val(estado);

    return EjecutarAccionRetornoEstados(urlAccion, verboHttp, formulario);
}

function EjecutarAccionRetorno(urlVista, verboHttp, formulario, asincronico) {

    if (asincronico == undefined)
        asincronico = true;

    var dtoRespuesta;

    $.ajax({
        url: urlVista, // Url
        type: verboHttp,  // Verbo HTTP
        data: $('#' + formulario).serialize(),
        async: asincronico,
    })
        // Se ejecuta si InicializarTablaReportestodo fue bien.
        .done(function (result) {
            dtoRespuesta = result;

        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {
            // El texto puede venir como: "Status 400: {\"error\":\"...\"}"
            var rawText = xhr.responseText;

            // Quitar el prefijo "Status 400: "
            var cleanText = rawText.replace("Status 400: ", "").trim();

            try {
                var responseObj = JSON.parse(cleanText);
                mostrarModal('error', responseObj.error);
            } catch (e) {
                // Si no es JSON válido, mostrar texto crudo
                mostrarModal('error', cleanText);
            }
        })
        // Hacer algo siempre, haya sido exitosa o no.
        .always(function () {

        });
    return dtoRespuesta;
};

function EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario) {

    var dtoRespuesta;

    $.ajax({
        url: urlVista, // Url
        type: verboHttp,  // Verbo HTTP
        data: $('#' + formulario).serialize(),
        async: false,
    })
        .done(function (result) {
            dtoRespuesta = result;

        })
        // Se ejecuta si se produjo un error.
        .fail(function (xhr, status, error) {
            var responseObj = JSON.parse(xhr.responseText);
            mostrarModal('error', responseObj.error);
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

    const response = CambioEstadoRegistro('../../Operacion/Reservacion/RegistrarIngresoPersona/' + id,
        'PUT', id, newState, 'frGenerico');

    if (response == undefined || response != "Ok")
        return;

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
}

function EliminarRegistro(urlAccion, verboHttp, formulario, id) { 
    $("#Id").val(id);

    if (!ValidarFormulario(formulario)) {
        return false;
    }

    return EjecutarAccionRetorno(urlAccion, verboHttp, formulario, false);
}

function toggleEstadoSalida(button, id) {
    // Determinar el nuevo estado
    const currentState = button.getAttribute('data-current-state');
    const newState = currentState === 'P' ? 'S' : 'P';

    // Actualizar inmediatamente el atributo
    button.setAttribute('data-current-state', newState);

    const response = CambioEstadoRegistro('../../Operacion/Reservacion/RegistrarSalidaPersona/' + id,
        'PUT', id, newState, 'frGenerico');

    if (response == undefined || response != "Ok")
        return;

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

    //// Llamar a la función original para actualizar en el servidor
    //CambioEstadoRegistro('../../Operacion/Reservacion/RegistrarSalidaPersona/' + id,
    //    'PUT', id, newState, 'frGenerico');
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

function RegistroCover(button, id) {
    // Determinar el nuevo estado
    const currentState = button.getAttribute('data-current-state');
    const newState = currentState === 'true' ? 'false' : 'true';

    var respuesta = RegistrarCover('../../Operacion/Reservacion/RegistrarCover/' + id,
        'PUT', id, newState, 'frCover');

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

function filtrarProductosLocalmente(filtro) {
    const items = $('.producto-card');
    let visibles = 0;

    // Guardar referencia al contenedor original si no existe
    if (typeof filtrarProductosLocalmente.contenedorOriginal === 'undefined') {
        filtrarProductosLocalmente.contenedorOriginal = $('#listaProductos').html();
    }

    items.each(function () {
        const nombre = $(this).data('nombre').toLowerCase();
        const codigo = $(this).data('codigo').toLowerCase();
        const busqueda = filtro.toLowerCase();

        if (filtro === '' || nombre.includes(busqueda) || codigo.includes(busqueda)) {
            $(this).closest('.poductofiltroBuscar').show();
            visibles++;
        } else {
            $(this).closest('.poductofiltroBuscar').hide();
        }
    });

    actualizarContadorProductos(visibles);

    // Mostrar mensaje de "no resultados" sin reemplazar el contenido
    if (visibles === 0 && filtro !== '') {
        // Primero, ocultar todos los productos
        $('.poductofiltroBuscar').hide();

        // Crear o mostrar el mensaje de no resultados
        let $mensaje = $('#mensajeNoResultados');

        if ($mensaje.length === 0) {
            // Crear el mensaje si no existe
            $mensaje = $(`
                <div id="mensajeNoResultados" class="text-center py-5">
                    <i class="fas fa-search fa-3x text-muted mb-3"></i>
                    <h5 class="text-muted">No se encontraron productos</h5>
                    <p class="text-muted">No hay resultados para "${filtro}"</p>
                    <button class="btn btn-outline-primary btn-sm" onclick="limpiarBusqueda()">
                        <i class="fas fa-redo"></i> Limpiar búsqueda
                    </button>
                </div>
            `);
            $('#listaProductos').append($mensaje);
        } else {
            // Actualizar el mensaje existente
            $mensaje.find('p.text-muted').text(`No hay resultados para "${filtro}"`);
            $mensaje.show();
        }
    } else {
        // Ocultar mensaje de no resultados si existe
        $('#mensajeNoResultados').hide();
    }
}

function limpiarBusqueda() {
    $('#filtroNombre').val('');

    // Restaurar todos los productos y ocultar mensaje
    $('.poductofiltroBuscar').show();
    $('#mensajeNoResultados').hide();

    // Actualizar estado del filtro
    $('#estadoFiltro').html(`
        <i class="fas fa-eye"></i> 
        Mostrando todos los productos
    `);

    actualizarContadorProductos();
}

// Modificar también la función buscarProductos para mejor manejo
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

    // Filtrar productos
    setTimeout(() => {
        filtrarProductosLocalmente(filtro);

        // Ocultar loading
        $('#loadingProductos').addClass('d-none');
        $('#listaProductos').fadeIn();
    }, 100);
}

// Agregar también esta función para restablecer cuando se recarga
function recargarProductos() {
    // Limpiar búsqueda primero
    limpiarBusqueda();

    // Limpiar el caché del contenedor original
    delete filtrarProductosLocalmente.contenedorOriginal;

    // Recargar la página o hacer AJAX para obtener productos actualizados
    location.reload(); // O hacer una petición AJAX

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
                                    <span class="badge bg-light text-dark me-2">
                                        <i class="fas fa-tag"></i> ${producto.codigo}
                                    </span>
                                    <span class="me-2">
                                        <i class="fas fa-boxes"></i> Stock: ${producto.stock}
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
                                Stock: ${producto.stock - producto.cantidad}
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

function guardarPedidoDetalle(formulario) {


    if (!ValidarFormulario(formulario)) {
        return false;
    }

    if ($("#ReservacionPersonaIdOrden").val() == "") {
        let fila = $("#dtGenerico tbody tr:first td:first").closest("tr");
        fila.addClass("claseerror");
        return;
    } else {
        $(this).removeClass("claseerror");
    }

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

    var response = EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario);

    if (response == "Ok") {
        $(clickedElement).closest("tr").remove();
    }

}

function GuardarPersonaGrid(urlVista, verboHttp, formulario) {

    if (!ValidarFormulario(formulario)) {
        return false;
    }

    var response = EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario);
    cerrarModalYBackdrop("modalPersona");
    AppState.filaEnEdicion = false;
    EjecutarAccion('../../Operacion/Reservacion/DetalleAdmision/' + $('#IdReservacion').val(), 'get');
}

// Actualizar estado de un item
function updateItemStatus(urlVista, verboHttp, formulario, itemId, status, clickedElement) {

    var fila = $(clickedElement).closest('tr');
    var btnPreparing = fila.find('.status-btn.preparing');

    if (!btnPreparing.hasClass('active')) {
        mostrarModal("error", "El pedido aún no ha sido marcado como en Proceso");
        return;
    }

    $('#Id').val(itemId);
    $('#Estado').val(status);

    var response = EjecutarAccionRetornoEstados(urlVista, verboHttp, formulario);

    // Encontrar la fila del item
    var row = clickedElement.closest('tr');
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
        mostrarModal('error', 'No se puede finalizar el pedido. Existen ítems que no están en estado Listo.');
        return;
    }
    EjecutarAccionFormulario(urlVista, verboHttp, formulario);
}

function ActualizarPerfilMesero(urlVista, verboHttp, formulario) {
    var response = EjecutarAccionRetorno(urlVista, verboHttp, formulario, false);

    if (response != undefined && response == "Ok") {
        mostrarModal('success', 'Se ha cambiado el perfil del usuario. Será redirecionado a la página de Login.');

        setTimeout(function () {
            window.location.href = "/Administracion/Usuario/Login";
        }, 2000); // espera 2 segundos antes de redirigir
    }

}





/************************************************************************* */
/*************  AGREGAR CUENTAS ***************/

// Variables globales
let personasSeleccionadas = [];
let totalSaldo = 0;

// Inicializar contadores
actualizarContadoresCuenta();
actualizarEstadoBotonProcesarCuenta();

// Actualizar contadores
function actualizarContadoresCuenta() {
    const totalDisponibles = 5;
    const seleccionadas = personasSeleccionadas.length;
    const disponibles = totalDisponibles - seleccionadas;

    $('#contadorDisponibles').text(disponibles);
    $('#contadorSeleccionadasHeader').text(seleccionadas);
    $('#contadorSeleccionadas').text(seleccionadas);

    // Actualizar total de saldo
    totalSaldo = personasSeleccionadas.reduce((sum, persona) => sum + persona.saldo, 0);
    const saldoClass = totalSaldo >= 0 ? 'text-success' : 'text-danger';
    $('#totalSaldo').html(`Total: <span class="${saldoClass}">${totalSaldo.toLocaleString('es-ES', { style: 'currency', currency: 'USD' })}</span>`);
}

// Filtro de personas
$('#filtroPersonas').on('keyup', function () {
    const valor = $(this).val().toLowerCase();
    let visibles = 0;

    $('#tablaPersonas tbody tr').each(function () {
        const textoFila = $(this).text().toLowerCase();
        const isVisible = textoFila.indexOf(valor) > -1;
        $(this).toggle(isVisible);
        if (isVisible) visibles++;
    });

    $('#infoFiltro').text(`Mostrando ${visibles} de 10 personas`);
});

// Agrupar cuenta individual
$(document).on('click', '.btn-agrupar-cuenta', function () {
    const $btn = $(this);

    // Si ya está deshabilitado (ya agregado), no hacer nada
    if ($btn.prop('disabled')) {
        return;
    }

    const id = parseInt($btn.data('id'));
    const nombre = $btn.data('nombre');
    const cuenta = $btn.data('cuenta');
    const saldo = parseFloat($btn.data('saldo'));
    const email = $btn.data('email');

    // Verificar si ya está en la lista
    if (personasSeleccionadas.some(p => p.id === id)) {
        mostrarNotificacionCuenta(`"${nombre}" ya está en el panel`, 'warning');
        return;
    }

    // Agregar a la lista
    personasSeleccionadas.push({
        id: id,
        nombre: nombre,
        cuenta: cuenta,
        saldo: saldo,
        email: email
    });

    // Actualizar UI del botón
    $btn
        .removeClass('btn-outline-primary')
        .addClass('btn-success')
        .prop('disabled', true)
        .html('<i class="fas fa-check me-1"></i>Agregado');

    // Marcar la fila como agregada
    $btn.closest('tr').addClass('persona-agregada');

    // Actualizar panel derecho
    actualizarPanelDerecho();

    // Mostrar notificación
    mostrarNotificacionCuenta(`"${nombre}" agregado`, 'success');
});

// Eliminar persona del panel derecho (event delegation)
$(document).on('click', '.btn-eliminar', function () {
    const $btn = $(this);
    const id = parseInt($btn.data('id'));
    const nombre = $btn.data('nombre');

    // Eliminar de la lista
    personasSeleccionadas = personasSeleccionadas.filter(p => p.id !== id);

    // Reactivar botón en el panel izquierdo
    const $btnIzquierdo = $(`.btn-agrupar-cuenta[data-id="${id}"]`);
    if ($btnIzquierdo.length) {
        $btnIzquierdo
            .removeClass('btn-success')
            .addClass('btn-outline-primary')
            .prop('disabled', false)
            .html('<i class="fas fa-plus me-1"></i>Agregar');
    }

    // Quitar clase de persona agregada
    $(`.persona-disponible[data-id="${id}"]`).removeClass('persona-agregada');

    // Actualizar panel derecho
    actualizarPanelDerecho();

    // Mostrar notificación
    mostrarNotificacionCuenta(`"${nombre}" eliminado`, 'info');
});

// Limpiar toda la selección
$('#btnLimpiarTodo').on('click', function () {
    if (personasSeleccionadas.length === 0) {
        mostrarNotificacionCuenta('No hay cuentas para limpiar', 'info');
        return;
    }

    if (confirm(`¿Eliminar ${personasSeleccionadas.length} cuenta(s) seleccionada(s)?`)) {
        // Reactivar todos los botones en el panel izquierdo
        $('.btn-agrupar-cuenta')
            .removeClass('btn-success')
            .addClass('btn-outline-primary')
            .prop('disabled', false)
            .html('<i class="fas fa-plus me-1"></i>Agregar');

        // Quitar clase de persona agregada
        $('.persona-disponible').removeClass('persona-agregada');

        // Limpiar lista
        personasSeleccionadas = [];

        // Actualizar panel derecho
        actualizarPanelDerecho();

        mostrarNotificacionCuenta('Todas las cuentas eliminadas', 'success');
    }
});

// Actualizar panel derecho
function actualizarPanelDerecho() {
    actualizarContadoresCuenta();
    actualizarEstadoBotonProcesarCuenta();

    const $panelSeleccionadas = $('#panelSeleccionadas');

    if (personasSeleccionadas.length === 0) {
        // Mostrar panel vacío
        $panelSeleccionadas.html(`
                        <div class="h-100 d-flex flex-column justify-content-center align-items-center p-4">
                            <div class="text-center mb-3">
                                <i class="fas fa-inbox text-muted fs-1 opacity-50 mb-3"></i>
                                <h6 class="text-muted mb-2">No hay cuentas seleccionadas</h6>
                                <p class="text-muted small mb-0">Usa los botones "Agregar" para incluir cuentas</p>
                            </div>
                        </div>
                    `);
        return;
    }

    // Generar tabla de personas seleccionadas
    let tablaHTML = `
                    <div class="table-responsive">
                        <table class="table table-hover mb-0" id="tablaSeleccionadas">
                            <thead class="table-light">
                                <tr>
                                    <th>Cuenta</th>
                                    <th class="text-end pe-3" style="width: 120px;">Saldo</th>
                                    <th class="text-end pe-3" style="width: 50px;"></th>
                                </tr>
                            </thead>
                            <tbody>`;

    personasSeleccionadas.forEach(persona => {
        tablaHTML += `
                        <tr class="persona-seleccionada align-middle">
                            <td>
                                <div class="fw-semibold small">${persona.nombre}</div>
                                <div class="text-muted" style="font-size: 0.75rem;">
                                    <i class="fas fa-envelope me-1"></i>${persona.email}
                                </div>
                                <div class="mt-1">
                                    <span class="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25"
                                          style="font-size: 0.7rem;">
                                        ${persona.cuenta}
                                    </span>
                                </div>
                            </td>
                            <td class="text-end pe-3">
                                <div class="fw-bold ${persona.saldo >= 0 ? 'text-success' : 'text-danger'}" style="font-size: 0.9rem;">
                                    ${persona.saldo.toLocaleString('es-ES', { style: 'currency', currency: 'USD' })}
                                </div>
                            </td>
                            <td class="text-end pe-3">
                                <button type="button" class="btn btn-sm btn-outline-danger btn-eliminar"
                                        style="height: 24px; width: 24px; padding: 0; font-size: 0.7rem;"
                                        data-id="${persona.id}"
                                        data-nombre="${persona.nombre}"
                                        title="Eliminar">
                                    <i class="fas fa-times"></i>
                                </button>
                            </td>
                        </tr>`;
    });

    const saldoTotal = personasSeleccionadas.reduce((sum, p) => sum + p.saldo, 0);
    const saldoClass = saldoTotal >= 0 ? 'text-success' : 'text-danger';

    tablaHTML += `
                            </tbody>
                            <tfoot class="table-light">
                                <tr>
                                    <td>
                                        <div class="fw-semibold small">Resumen</div>
                                        <div class="text-muted" style="font-size: 0.75rem;">
                                            ${personasSeleccionadas.length} cuenta(s) seleccionada(s)
                                        </div>
                                    </td>
                                    <td class="text-end pe-3">
                                        <div class="fw-bold ${saldoClass}">
                                            ${saldoTotal.toLocaleString('es-ES', { style: 'currency', currency: 'USD' })}
                                        </div>
                                        <div class="text-muted" style="font-size: 0.75rem;">
                                            Saldo total
                                        </div>
                                    </td>
                                    <td class="pe-3"></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>`;

    $panelSeleccionadas.html(tablaHTML);
}

// Actualizar estado del botón de procesar
function actualizarEstadoBotonProcesarCuenta() {
    const tieneSeleccionadas = personasSeleccionadas.length > 0;
    const modoSeleccionado = $('#modoPago').val() !== '';
    const $btnProcesar = $('#btnProcesar');

    $btnProcesar.prop('disabled', !(tieneSeleccionadas && modoSeleccionado));

    if (!modoSeleccionado && tieneSeleccionadas) {
        $btnProcesar.attr('title', 'Selecciona un modo de pago para continuar');
    } else {
        $btnProcesar.removeAttr('title');
    }
}

// Validar selección de modo de pago
$('#modoPago').on('change', function () {
    actualizarEstadoBotonProcesarCuenta();
});

// Función para mostrar notificaciones
function mostrarNotificacionCuenta(mensaje, tipo) {
    // Eliminar notificaciones anteriores
    $('.notificacion-flotante').remove();

    const colores = {
        'success': '#198754',
        'danger': '#dc3545',
        'warning': '#ffc107',
        'info': '#0dcaf0'
    };

    const iconos = {
        'success': 'fa-check-circle',
        'danger': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };

    const notificacion = $(`
                    <div class="notificacion-flotante position-fixed"
                         style="top: 70px; right: 20px; z-index: 1060;">
                        <div class="alert alert-${tipo} alert-dismissible fade show shadow-sm"
                             role="alert" style="max-width: 300px; font-size: 0.85rem; border-left: 5px solid ${colores[tipo]};">
                            <div class="d-flex align-items-center">
                                <i class="fas ${iconos[tipo]} me-2"></i>
                                <span class="flex-grow-1">${mensaje}</span>
                                <button type="button" class="btn-close btn-close-sm" data-bs-dismiss="alert"></button>
                            </div>
                        </div>
                    </div>
                `);

    $('body').append(notificacion);

    // Auto-eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.find('.alert').alert('close');
        setTimeout(() => notificacion.remove(), 150);
    }, 3000);
}

// Inicializar tooltips de Bootstrap si está disponible
if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
    $('[title]').each(function () {
        new bootstrap.Tooltip(this, {
            trigger: 'hover'
        });
    });
}


//*********************************************************************** */
//  AGREGAR INVITADOS *******************************/


function InicializarTablaPersonas() {
    console.log('Inicializando tabla de personas...');

    // Agregar nueva fila
    $('#btnAgregarFila').off('click').on('click', function () {
        if (AppState.filaEnEdicion) {
            mostrarModal('error', 'Actualmente hay una fila en edición. Guarda o cancela primero para ingresar otra.');
            return;
        }

        var template = $('#templateNuevaFila').html();
        $('#tblPersonas').append(template);
        InicializarDataToggleConfirmation();

        AppState.filaEnEdicion = true;

        // Enfocar el primer campo
        setTimeout(function () {
            $('#tblPersonas tr[data-nuevo="true"]').find('input').first().focus();
        }, 100);
    });

    // Guardar nueva fila
    $(document).off('click', '.btn-guardar-nuevo').on('click', '.btn-guardar-nuevo', function () {
        var fila = $(this).closest('tr');
        var datos = obtenerDatosFila(fila);

        // Validar campos requeridos
        if (!validarDatos(datos)) {
            mostrarModal('error', 'Complete, todos los campos son requeridos.');
            return;
        }

        // Deshabilitar botones durante el guardado
        var $btn = $(this);
        $btn.prop('disabled', true);
        fila.find('.btn-cancelar').prop('disabled', true);

        // Enviar datos por AJAX
        $.ajax({
            url: '@Url.Action("CrearReservacionPersona", "TuControlador")',
            type: 'POST',
            data: {
                Identificacion: datos.identificacion,
                Nombre: datos.nombre,
                Apellido: datos.apellido,
                Telefono: datos.telefono,
                Rol: datos.rol,
                ReservacionId: 1
            },
            headers: {
                'RequestVerificationToken': $('input[name="__RequestVerificationToken"]').val()
            },
            success: function (response) {
                if (response.success) {
                    actualizarFilaConRespuesta(fila, response.data);
                    convertirFilaAVisualizacion(fila);
                    AppState.filaEnEdicion = false;
                    alert('Persona agregada exitosamente');
                } else {
                    alert('Error: ' + response.message);
                    $btn.prop('disabled', false);
                    fila.find('.btn-cancelar').prop('disabled', false);
                }
            },
            error: function (xhr, status, error) {
                alert('Error al guardar: ' + error);
                $btn.prop('disabled', false);
                fila.find('.btn-cancelar').prop('disabled', false);
            }
        });
    });

    // Cancelar nueva fila
    $(document).off('click', '.btn-cancelar').on('click', '.btn-cancelar', function () {
        $(this).closest('tr').remove();
        AppState.filaEnEdicion = false;
    });

    // Eliminar fila existente
    $(document).off('click', '.btn-eliminar').on('click', '.btn-eliminar', function () {
        if (!confirm('¿Está seguro de eliminar esta persona?')) {
            return;
        }

        var fila = $(this).closest('tr');
        var id = fila.data('id');

        $.ajax({
            url: '@Url.Action("EliminarReservacionPersona", "TuControlador")/' + id,
            type: 'DELETE',
            headers: {
                'RequestVerificationToken': $('input[name="__RequestVerificationToken"]').val()
            },
            success: function (response) {
                if (response.success) {
                    fila.remove();
                    alert('Persona eliminada exitosamente');
                } else {
                    alert('Error: ' + response.message);
                }
            },
            error: function (xhr, status, error) {
                alert('Error al eliminar: ' + error);
            }
        });
    });

}

// Funciones auxiliares
function obtenerDatosFila(fila) {
    return {
        identificacion: fila.find('[data-field="identificacion"]').val(),
        nombre: fila.find('[data-field="nombre"]').val(),
        apellido: fila.find('[data-field="apellido"]').val(),
        telefono: fila.find('[data-field="telefono"]').val(),
        rol: fila.find('[data-field="rol"]').val()
    };
}

function validarDatos(datos) {
    if (!datos.identificacion || datos.identificacion.trim() === '') return false;
    if (!datos.nombre || datos.nombre.trim() === '') return false;
    if (!datos.apellido || datos.apellido.trim() === '') return false;
    if (!datos.rol || datos.rol.trim() === '') return false;
    return true;
}

function convertirFilaAVisualizacion(fila) {
    fila.find('.campo-editable').each(function () {
        var valor = $(this).val();
        $(this).replaceWith('<span>' + valor + '</span>');
    });
}

function GuardarReservaPublico(urlVista, verboHttp, formulario){ 
    var retorno = EjecutarAccionRetorno(urlVista, verboHttp, formulario, false);
    if (retorno == "Ok") {
        mostrarModal('success', 'Los datos han sido guardados correctamente.');
        LimpiarFormulario(formulario);
    } 
}

function GuardarAsistenciaPublico(urlVista, verboHttp, formulario) {
    var retorno = EjecutarAccionRetorno(urlVista, verboHttp, formulario, false);
    if (retorno == "Ok") {
        mostrarModal('success', 'Los datos han sido guardados correctamente.');
        LimpiarFormulario(formulario);
    }
}

function mostrarModal(tipo, mensaje) {
    var $modal = $('#genericModal');
    var $modalContent = $modal.find('.modal-content');
    var $modalHeader = $modal.find('.modal-header');
    var $modalIcon = $('#modalIcon');
    var $modalTitle = $('#modalTitle');
    var $modalMessage = $('#modalMessage');
    var $modalButton = $('#modalButton');

    // Resetear clases
    $modalContent.removeClass('border-danger border-success border-warning border-info');
    $modalHeader.removeClass('bg-danger bg-success bg-warning bg-info text-white');
    $modalButton.removeClass('btn-danger btn-success btn-warning btn-info');

    switch (tipo) {
        case 'error':
            $modalContent.addClass('border-danger');
            $modalHeader.addClass('bg-danger text-white');
            $modalIcon.attr('class', 'fas fa-exclamation-triangle mr-2');
            $modalTitle.text('Error');
            $modalButton.addClass('btn-danger');
            break;
        case 'success':
            $modalContent.addClass('border-success');
            $modalHeader.addClass('bg-success text-white');
            $modalIcon.attr('class', 'fas fa-check-circle mr-2');
            $modalTitle.text('Éxito');
            $modalButton.addClass('btn-success');
            break;
        case 'warning':
            $modalContent.addClass('border-warning');
            $modalHeader.addClass('bg-warning text-dark');
            $modalIcon.attr('class', 'fas fa-exclamation-circle mr-2');
            $modalTitle.text('Advertencia');
            $modalButton.addClass('btn-warning');
            break;
        case 'info':
        default:
            $modalContent.addClass('border-info');
            $modalHeader.addClass('bg-info text-white');
            $modalIcon.attr('class', 'fas fa-info-circle mr-2');
            $modalTitle.text('Información');
            $modalButton.addClass('btn-info');
            break;
    }

    $modalMessage.text(mensaje);

    // Mostrar modal con Bootstrap 4
    $modal.modal('show');
}



// ==================== FUNCIONES ESPECÍFICAS PARA CUENTAS ====================

// Función para buscar productos en cuentas
function cuenta_buscarProductos() {
    var filtro = $('#cuenta_filtroNombre').val().toLowerCase();
    var productosFiltrados = 0;

    $('.cuenta_poductofiltroBuscar').each(function () {
        var nombre = $(this).find('.cuenta_nombre').text().toLowerCase();
        if (nombre.includes(filtro)) {
            $(this).show();
            productosFiltrados++;
        } else {
            $(this).hide();
        }
    });

    $('#cuenta_contadorProductos').text('Mostrando ' + productosFiltrados + ' productos');
}

// Función para agregar cliente en cuentas
function cuenta_agregarProducto(productoId, elemento) {
    var productoCard = $(elemento).closest('.cuenta_producto-card');
    var cliente = {
        id: productoCard.data('reservacionpersonaid'),
        nombre: productoCard.data('nombre'),
        codigo: productoCard.data('identificacion'),
        precioUnitario: productoCard.data('preciototal'),
        stock: productoCard.data('cantidad'),
        cantidad: 1
    };

    // Agregar a la lista de seleccionados
    cuenta_agregarASeleccionados(cliente);

    // Actualizar UI
    cuenta_actualizarUI();
}

// Función para actualizar la UI de cuentas
function cuenta_actualizarUI() {
    var totalSeleccionados = $('.cuenta_producto-seleccionado').length;
    var total = 0;

    $('.cuenta_producto-seleccionado').each(function () {
        var precio = parseFloat($(this).data('precio'));
        var cantidad = parseInt($(this).data('cantidad'));
        total += precio * cantidad;
    });

    $('#cuenta_contadorSeleccionados').text(totalSeleccionados);
    $('#cuenta_totalPie').text('$' + total.toFixed(2));

    // Habilitar/deshabilitar botones
    $('#cuenta_btnVaciarCarrito').prop('disabled', totalSeleccionados === 0);
    $('#cuenta_btnFinalizar').prop('disabled', totalSeleccionados === 0);

    // Mostrar/ocultar estado vacío
    if (totalSeleccionados > 0) {
        $('#cuenta_estadoVacio').hide();
        $('#cuenta_contenidoSeleccionados').show();
    } else {
        $('#cuenta_estadoVacio').show();
        $('#cuenta_contenidoSeleccionados').hide();
    }
}

// Función para agregar cliente a la lista de seleccionados en cuentas
function cuenta_agregarASeleccionados(cliente) {
    var existe = false;

    $('.cuenta_producto-seleccionado').each(function () {
        if ($(this).data('id') === cliente.id) {
            var cantidadActual = parseInt($(this).data('cantidad'));
            $(this).data('cantidad', cantidadActual + 1);
            $(this).find('.cuenta_cantidad').text(cantidadActual + 1);
            existe = true;
            return false;
        }
    });

    if (!existe) {
        var fila = `
                <tr class="cuenta_producto-seleccionado" data-id="${cliente.id}" data-precio="${cliente.precioUnitario}" data-cantidad="1">
                    <td>
                        <div class="d-flex align-items-center">
                            <div>
                                <h6 class="mb-0 fw-bold">${cliente.nombre}</h6>
                                <small class="text-muted">Código: ${cliente.codigo}</small>
                            </div>
                        </div>
                    </td>
                    <td class="text-center">
                        <div class="d-flex justify-content-center align-items-center">
                            <button class="btn btn-sm btn-outline-secondary cuenta_btn-decrementar" onclick="cuenta_decrementarCantidad(${cliente.id})">-</button>
                            <span class="mx-2 fw-bold cuenta_cantidad">1</span>
                            <button class="btn btn-sm btn-outline-secondary cuenta_btn-incrementar" onclick="cuenta_incrementarCantidad(${cliente.id})">+</button>
                            <button class="btn btn-sm btn-outline-danger ms-2 cuenta_btn-eliminar" onclick="cuenta_eliminarProducto(${cliente.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;

        $('#cuenta_cuerpoSeleccionados').append(fila);
    }
}

// Función para incrementar cantidad en cuentas
function cuenta_incrementarCantidad(productoId) {
    var cliente = $(`.cuenta_producto-seleccionado[data-id="${productoId}"]`);
    var cantidadActual = parseInt(cliente.data('cantidad'));
    var stock = parseInt($(`.cuenta_producto_${productoId}`).data('stock'));

    if (cantidadActual < stock) {
        cliente.data('cantidad', cantidadActual + 1);
        cliente.find('.cuenta_cantidad').text(cantidadActual + 1);
        cuenta_actualizarUI();
    } else {
        alert('No hay suficiente stock disponible');
    }
}

// Función para decrementar cantidad en cuentas
function cuenta_decrementarCantidad(productoId) {
    var cliente = $(`.cuenta_producto-seleccionado[data-id="${productoId}"]`);
    var cantidadActual = parseInt(cliente.data('cantidad'));

    if (cantidadActual > 1) {
        cliente.data('cantidad', cantidadActual - 1);
        cliente.find('.cuenta_cantidad').text(cantidadActual - 1);
        cuenta_actualizarUI();
    } else {
        cuenta_eliminarProducto(productoId);
    }
}

// Función para eliminar cliente en cuentas
function cuenta_eliminarProducto(productoId) {
    $(`.cuenta_producto-seleccionado[data-id="${productoId}"]`).remove();
    cuenta_actualizarUI();
}

// Función para vaciar carrito de cuentas
$('#cuenta_btnVaciarCarrito').click(function () {
    if (confirm('¿Está seguro de vaciar todos los productos seleccionados?')) {
        $('#cuenta_cuerpoSeleccionados').empty();
        cuenta_actualizarUI();
    }
});

// Función para mostrar modal de cuentas
$('#cuenta_btnFinalizar').click(function () {
    var totalSeleccionados = $('.cuenta_producto-seleccionado').length;
    if (totalSeleccionados > 0) {
        $('#cuenta_productQRModal').modal('show');
    }
});

// Función para actualizar hora en cuentas
function cuenta_actualizarHora() {
    var ahora = new Date();
    var hora = ahora.getHours().toString().padStart(2, '0');
    var minutos = ahora.getMinutes().toString().padStart(2, '0');
    var segundos = ahora.getSeconds().toString().padStart(2, '0');
    $('#cuenta_horaActual').text(hora + ':' + minutos + ':' + segundos);
}

// Función para recargar productos en cuentas
function cuenta_recargarProductos() {
    location.reload();
}

// Función para vincular eventos en cuentas
function cuenta_vincularEventos() {
    // Limpiar búsqueda
    $('#cuenta_btnLimpiarBusqueda').click(function () {
        $('#cuenta_filtroNombre').val('');
        cuenta_buscarProductos();
    });

    // Buscar
    $('#cuenta_btnBuscar').click(function () {
        cuenta_buscarProductos();
    });

    // Enter en búsqueda
    $('#cuenta_filtroNombre').keypress(function (e) {
        if (e.which === 13) {
            cuenta_buscarProductos();
        }
    });
}

// Función para cargar desde localStorage en cuentas
function cuenta_cargarDesdeLocalStorage() {
    // Implementar según necesidades
}

// Función para limpiar formulario en cuentas
function cuenta_LimpiarFormulario(formId) {
    $('#' + formId + ' input, #' + formId + ' textarea').val('');
}

// Función para guardar pedido detalle en cuentas
function cuenta_guardarPedidoDetalle(formId) {
    alert('Función cuenta_guardarPedidoDetalle llamada para agrupar cuentas');
    // Implementar lógica específica para agrupar cuentas
}

// Función para consultar reservación por identificación en cuentas
function cuenta_ConsultarReservacioIdentificacion(url, method, formId) {
    console.log('Consulta de cuenta:', url);
    // Implementar lógica específica para cuentas
}

// Función para guardar comentario en cuentas
function cuenta_GuardarComentario() {
    var observacion = $('#cuenta_Observacion').val();
    var productoId = $('#cuenta_ProductoId').val();
    console.log('Guardando comentario de cuenta:', observacion, productoId);
    $('#cuenta_modalComentario').modal('hide');
}

// Función para iniciar escáner QR de cuentas
function cuenta_iniciarProductQRScanner() {
    console.log('Iniciando escáner QR de cuentas');
    // Implementar lógica específica para cuentas
}

// Función para detener escáner de cuentas
function cuenta_detenerProductScanner() {
    console.log('Deteniendo escáner QR de cuentas');
    // Implementar lógica específica para cuentas
}

// Función para mostrar formulario de nueva cuenta
function cuenta_mostrarFormularioNuevoPedido() {
    console.log('Mostrando formulario de nueva cuenta');
    // Implementar lógica específica para cuentas
}
