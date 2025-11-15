// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

    function InicializarTabla(urlAccion, verboHttp, formulario, tabla) {

        $("#" + tabla).dataTable(
            {
                responsive: true,
                className: 'btn-outline-secondary btn-sm',
                pagingType: "simple_numbers",
                select: true,
                "language": {
                    "url": "//cdn.datatables.net/plug-ins/1.10.15/i18n/Spanish.json"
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
                parent.EjecutarAccionFormulario(urlAccion + $(this).parents('tr').find('td:eq(0)').text().trim(), verboHttp, formulario);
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
                    "url": "//cdn.datatables.net/plug-ins/1.10.15/i18n/Spanish.json"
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
                "url": "//cdn.datatables.net/plug-ins/1.10.15/i18n/Spanish.json"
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
            type: verboHttp  // Verbo HTTP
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

