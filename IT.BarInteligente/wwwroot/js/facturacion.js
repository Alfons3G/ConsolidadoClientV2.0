// facturacion.js
// Módulo de facturación individual

(function ($) {
    'use strict';

    // Variables privadas
    var valoresBase = {
        subtotal: 0,
        iva: 0,
        totalBase: 0
    };

    var isCalculating = false;

    // Métodos privados
    function parseCurrency(value) {
        if (value === null || value === undefined || value === '') return 0;
        return parseFloat(value.toString().replace(/[^0-9.-]+/g, "")) || 0;
    }

    function formatCurrency(value) {
        return parseFloat(value).toFixed(2);
    }

    function calcularTotales() {
        if (isCalculating) return;
        isCalculating = true;

        try {
            var propinaInput = $('#propinaInput');
            var propina = parseCurrency(propinaInput.val());
            if (propina < 0) propina = 0;

            propinaInput.val(formatCurrency(propina));

            var totalFinal = valoresBase.totalBase + propina;

            $('#total').val(formatCurrency(totalFinal));
            $('#resumenPropina').text('$' + formatCurrency(propina));
            $('#resumenTotalFinal').text('$' + formatCurrency(totalFinal));

            console.log('Totales calculados:', {
                propina: propina,
                total: totalFinal,
                valoresBase: valoresBase
            });

            // Sincronizar con modal si está abierto
            if ($('#modalPropinaInput').length) {
                $('#modalPropinaInput').val(formatCurrency(propina));
                calcularTotalModal();
            }
        } catch (error) {
            console.error('Error en calcularTotales:', error);
        } finally {
            isCalculating = false;
        }
    }

    function calcularTotalModal() {
        if (isCalculating) return;
        isCalculating = true;

        try {
            var propinaModal = $('#modalPropinaInput');
            var propina = parseCurrency(propinaModal.val());
            if (propina < 0) propina = 0;

            propinaModal.val(formatCurrency(propina));

            var totalFinal = valoresBase.totalBase + propina;

            $('#modalTotal').text(formatCurrency(totalFinal));

            console.log('Total modal calculado:', totalFinal);

            // Sincronizar con principal
            $('#propinaInput').val(formatCurrency(propina));
            calcularTotales();
        } catch (error) {
            console.error('Error en calcularTotalModal:', error);
        } finally {
            isCalculating = false;
        }
    }

    function aplicarPropinaPorcentaje(porcentaje) {
        console.log('Aplicando propina del', porcentaje + '%');
        var propina = (valoresBase.totalBase * porcentaje) / 100;
        $('#propinaInput').val(formatCurrency(propina));
        calcularTotales();
    }

    function aplicarPropinaModal(porcentaje) {
        console.log('Aplicando propina del', porcentaje + '% en modal');
        var propina = (valoresBase.totalBase * porcentaje) / 100;
        $('#modalPropinaInput').val(formatCurrency(propina));
        calcularTotalModal();
    }

    function calcularCambioModal() {
        try {
            var totalTexto = $('#modalTotal').text();
            var totalModal = parseCurrency(totalTexto);
            var recibido = parseCurrency($('#cambio').val());
            var cambio = recibido - totalModal;

            var cambioCalculado = $('#cambioCalculado');
            cambioCalculado.text(cambio >= 0 ? formatCurrency(cambio) : '0.00');

            if (cambio < 0) {
                cambioCalculado.removeClass('text-success').addClass('text-danger');
            } else {
                cambioCalculado.removeClass('text-danger').addClass('text-success');
            }
        } catch (error) {
            console.error('Error en calcularCambioModal:', error);
        }
    }

    function confirmarPagoConPropina() {
        console.log('Confirmando pago con propina...');

        var propina = $('#modalPropinaInput').val() || '0.00';
        var totalFinal = $('#modalTotal').text() || '0.00';

        console.log('Propina a enviar:', propina);
        console.log('Total final a enviar:', totalFinal);

        // Agregar campos ocultos al formulario
        var propinaHidden = $('<input>').attr({
            type: 'hidden',
            name: 'Propina',
            value: propina
        });

        var totalHidden = $('<input>').attr({
            type: 'hidden',
            name: 'Total',
            value: totalFinal
        });

        $('#frmDatosFacturacion').append(propinaHidden).append(totalHidden);

        // Mostrar confirmación
        if (confirm('Propina: $' + propina + '\nTotal a pagar: $' + totalFinal + '\n\n¿Confirmar pago?')) {
            EjecutarAccionFormulario('../../Operacion/Cuenta/EjecutarPagoCuentaIndividualCaja', 'post', 'frmDatosFacturacion');
        }

        return false;
    }

    function limpiarFormulario() {
        $('.LimpiarControl').val('');
    }

    function consultarDatosPorCedula(url, method, formId) {
        var identificacion = $('#Identificacion').val();
        if (identificacion) {
            $.ajax({
                url: url,
                type: method,
                data: { Identificacion: identificacion },
                success: function (data) {
                    // Aquí puedes procesar la respuesta
                    console.log('Datos consultados:', data);
                },
                error: function (xhr, status, error) {
                    console.error('Error al consultar datos:', error);
                }
            });
        }
    }

    // Métodos públicos
    var Facturacion = {
        inicializar: function () {
            console.log('Inicializando módulo de facturación...');

            // Cargar valores base desde los datos pasados desde la vista
            if (window.facturacionData) {
                valoresBase = {
                    subtotal: window.facturacionData.subtotal || 0,
                    iva: window.facturacionData.iva || 0,
                    totalBase: window.facturacionData.totalBase || 0
                };
            } else {
                // Fallback: obtener valores de los inputs
                valoresBase = {
                    subtotal: parseCurrency($('#subtotal').val()),
                    iva: parseCurrency($('#iva').val()),
                    totalBase: parseCurrency($('#subtotal').val()) + parseCurrency($('#iva').val())
                };
            }

            console.log('Valores base cargados:', valoresBase);

            // Eventos para propina principal
            $('#propinaInput').on('input change', function () {
                calcularTotales();
            });

            // Eventos para propina modal
            $('#modalPropinaInput').on('input change', function () {
                calcularTotalModal();
            });

            // Eventos para botones de propina rápida
            $('.btn-propina-5').click(function () { aplicarPropinaPorcentaje(5); });
            $('.btn-propina-10').click(function () { aplicarPropinaPorcentaje(10); });
            $('.btn-propina-15').click(function () { aplicarPropinaPorcentaje(15); });

            $('.btn-propina-modal-5').click(function () { aplicarPropinaModal(5); });
            $('.btn-propina-modal-10').click(function () { aplicarPropinaModal(10); });
            $('.btn-propina-modal-15').click(function () { aplicarPropinaModal(15); });

            // Evento para método de pago
            $('#metodoPagoSeleccionado').change(function () {
                if ($(this).val() === '1') {
                    $('#grupoCambio').show();
                } else {
                    $('#grupoCambio').hide();
                    $('#cambio').val('');
                    $('#cambioCalculado').text('0.00');
                }
            });

            // Evento para cambio en efectivo
            $('#cambio').on('input', function () {
                calcularCambioModal();
            });

            // Evento cuando se abre el modal
            $('#modalPago').on('shown.bs.modal', function () {
                $('#modalPropinaInput').val($('#propinaInput').val());
                calcularTotalModal();
            });

            // Evento para checkbox copiar datos
            $('#copiarDatosCliente').change(function () {
                if (!$(this).is(':checked')) {
                    limpiarFormulario();
                }
            });

            // Evento para consultar identificación
            $('#Identificacion').blur(function () {
                var identificacion = $(this).val();
                if (identificacion) {
                    consultarDatosPorCedula(
                        '../../Administracion/Persona/ConsultarIdentificacion?Identificacion=' + identificacion,
                        'GET',
                        'frGenerico'
                    );
                }
            });

            // Evento para botón cancelar
            $('#btnCancelar').click(function () {
                parent.EjecutarAccion('../../Operacion/Cuenta/PagarCuentaIndividualCaja', 'get');
            });

            // Evento para botón cancelar modal
            $('#btnCancelarModal').click(function () {
                $('#modalPago').modal('hide');
            });

            // Evento para botón confirmar pago
            $('#btnConfirmarPago').click(function () {
                confirmarPagoConPropina();
            });

            // Calcular valores iniciales
            calcularTotales();

            console.log('Módulo de facturación inicializado correctamente');
        },

        // Método para debug
        getValoresBase: function () {
            return valoresBase;
        },

        // Método para recalcular con nuevos valores
        recalcularConNuevosValores: function (nuevoSubtotal, nuevoIva) {
            valoresBase = {
                subtotal: nuevoSubtotal || 0,
                iva: nuevoIva || 0,
                totalBase: (nuevoSubtotal || 0) + (nuevoIva || 0)
            };
            calcularTotales();
        }
    };

    // Exponer al scope global
    window.Facturacion = Facturacion;

    // Inicializar cuando el documento esté listo
    $(document).ready(function () {
        console.log('Documento listo, inicializando facturación...');
        Facturacion.inicializar();
    });

})(jQuery);