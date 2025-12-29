    // Variables para el modal con tabs
    let productQRStream = null;
    let productScanning = false;
    let currentProductId = '';
    let currentProductName = '';
    let currentProductDescription = '';
    let currentProductImage = '';
    let lastScannedProductQR = '';
    let cameras = [];
    let currentCameraIndex = 0;

    // Variables para la búsqueda de pedidos
    let currentCustomerId = '';
    let selectedOrderId = '';

    // Función para iniciar escaneo QR para un producto específico
    function escanearQRProducto(nombre, id, descripcion = '', imagen = '') {
        // Guardar información del producto actual
        currentProductId = id;
    currentProductName = nombre;
    currentProductDescription = descripcion || 'Sin descripción';
    currentProductImage = imagen;

    // Actualizar información en ambos tabs
    document.getElementById('currentProductNameHeader').textContent = nombre;
    //document.getElementById('associationProductName').textContent = nombre;

    // Actualizar imagen del producto
    const productImageContainer = document.getElementById('productModalImage');
    if (imagen) {
        productImageContainer.innerHTML = `
                <img src="${imagen}" 
                     style="width: 100%; height: 120px; object-fit: cover; border-radius: 6px;"
                     alt="${nombre}"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\"placeholder-image\" style=\"width: 100%; height: 120px; background: #e9ecef; border-radius: 6px; display: flex; align-items: center; justify-content: center;\"><i class=\"fas fa-box-open fa-2x text-muted\"></i></div>';">
            `;
        }

    // Mostrar overlay de carga
    //const loadingOverlay = event.currentTarget.closest('.image-container').querySelector('.qr-loading-overlay');
    //if (loadingOverlay) {
    //    loadingOverlay.style.display = 'flex';
    //    }

        // Mostrar modal después de un pequeño delay
        setTimeout(() => {
        $('#productQRModal').modal('show');
    //if (loadingOverlay) {
    //    loadingOverlay.style.display = 'none';
    //        }

    // Activar el primer tab por defecto
    $('#qrModalTabs a[href="#scan-tab-content"]').tab('show');
    resetProductScanner();
        }, 300);
    }

    // ============================================
    // FUNCIONALIDAD PARA EL TAB 1: ESCANEAR QR
    // ============================================

    // Eventos para el tab de escanear QR
    $('#scan-tab').on('shown.bs.tab', function() {
        resetProductScanner();
    });

    // Iniciar escáner cuando se muestra el modal
    $('#productQRModal').on('shown.bs.modal', function() {
        // Resetear estado inicial
        resetProductScanner();

    // Cargar cámaras disponibles
    cargarCamarasDisponibles();
    });

    // Detener escáner cuando se cierra el modal
    $('#productQRModal').on('hidden.bs.modal', function() {
        detenerProductScanner();
    });

    // Función para resetear el estado del escáner
    function resetProductScanner() {
        // Limpiar resultados anteriores
        document.getElementById('productScanResult').style.display = 'none';
    document.getElementById('productNoCameraWarning').style.display = 'none';
    document.getElementById('productScannerMessage').style.display = 'none';

    // Resetear botones
    document.getElementById('startScannerBtn').style.display = 'block';
    document.getElementById('stopScannerBtn').style.display = 'none';

    // Limpiar video
    const video = document.getElementById('productQRVideo');
    video.srcObject = null;

    // Actualizar estado
    document.getElementById('scannerStatusText').textContent = 'Esperando inicio del escáner';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-secondary mr-1';

    }

    // Función para cargar cámaras disponibles
    async function cargarCamarasDisponibles() {
        try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            cameras = devices.filter(device => device.kind === 'videoinput');
            
            if (cameras.length > 1) {
        // Mostrar botón para cambiar cámara
        document.getElementById('switchCameraBtn').style.display = 'block';
            }
        } catch (error) {
        console.error('Error al cargar cámaras:', error);
        }
    }

    // Función para iniciar el escáner QR de producto
    async function iniciarProductQRScanner() {
        // Actualizar controles
        document.getElementById('startScannerBtn').style.display = 'none';
    document.getElementById('stopScannerBtn').style.display = 'block';

    // Ocultar mensajes previos
    document.getElementById('productNoCameraWarning').style.display = 'none';
    document.getElementById('productScannerMessage').style.display = 'none';

    // Configurar cámara
    const constraints = {
        video: {
        facingMode: "environment",
    width: {ideal: 1280 },
    height: {ideal: 720 }
            }
        };

        // Usar cámara específica si hay múltiples
        if (cameras.length > 0 && cameras[currentCameraIndex]) {
        constraints.video = {
            deviceId: { exact: cameras[currentCameraIndex].deviceId }
        };
        }

    try {
            // Solicitar acceso a la cámara
            const stream = await navigator.mediaDevices.getUserMedia(constraints);

    productQRStream = stream;
    const video = document.getElementById('productQRVideo');
    video.srcObject = stream;
    video.setAttribute("playsinline", true);

            // Esperar a que el video esté listo
            video.onloadedmetadata = () => {
        video.play();
    productScanning = true;

    // Actualizar estado
    document.getElementById('scannerStatusText').textContent = 'Escaneando...';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-success mr-1';

    // Mostrar mensaje
    document.getElementById('productScannerMessage').style.display = 'block';
    document.getElementById('productScannerMessageText').textContent = 'Escaneando código QR...';

    // Iniciar escaneo
    escanearProductQRCode();
            };
            
        } catch (error) {
        console.error("Error al acceder a la cámara:", error);

    // Mostrar advertencia
    document.getElementById('productNoCameraWarning').style.display = 'block';
    productScanning = false;

    // Actualizar estado
    document.getElementById('scannerStatusText').textContent = 'Error de cámara';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-danger mr-1';

    // Restaurar botones
    document.getElementById('startScannerBtn').style.display = 'block';
    document.getElementById('stopScannerBtn').style.display = 'none';

    // Mostrar mensaje de error
    document.getElementById('productScannerMessage').style.display = 'block';
    document.getElementById('productScannerMessageText').textContent = 'Error al acceder a la cámara. Verifique los permisos.';
        }
    }

    // Función para alternar entre cámaras
    function alternarCamara() {
        if (cameras.length > 1) {
        currentCameraIndex = (currentCameraIndex + 1) % cameras.length;

    if (productScanning) {
        detenerProductScanner();
    setTimeout(iniciarProductQRScanner, 500);
            }
        }
    }

    // Función para escanear códigos QR
    function escanearProductQRCode() {
        if (!productScanning) return;

    const video = document.getElementById('productQRVideo');
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code) {
        // Código QR detectado
        lastScannedProductQR = code.data;
    mostrarProductQRResult(code.data);
    detenerProductScanner();
            }
        }

    if (productScanning) {
        requestAnimationFrame(escanearProductQRCode);
        }
    }

    // Función para mostrar el resultado del escaneo de producto
    function mostrarProductQRResult(codigo) {
        const resultDiv = document.getElementById('productScanResult');
        const resultText = document.getElementById('productQRResultText');

        let data = JSON.parse(codigo);

    resultDiv.style.display = 'block';
    resultDiv.classList.add('fade-in');
        resultText.textContent = data.Identificacion + " - " + data.Nombre + "\t\n" + "No. Orden: " + data.ReservaCliente;
        $('#ReservaPersonaId').val(data.ReservaCliente);


    // Actualizar estado del escáner
    document.getElementById('scannerStatusText').textContent = 'Código detectado';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-success mr-1';

    // Ocultar mensaje de escaneo
    document.getElementById('productScannerMessage').style.display = 'none';

    }

    // Función para detener el escáner de producto
    function detenerProductScanner() {
        productScanning = false;

    if (productQRStream) {
        productQRStream.getTracks().forEach(track => track.stop());
    productQRStream = null;
        }

    // Actualizar controles
    document.getElementById('startScannerBtn').style.display = 'block';
    document.getElementById('stopScannerBtn').style.display = 'none';

    // Actualizar estado
    document.getElementById('scannerStatusText').textContent = 'Escáner detenido';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-secondary mr-1';

    // Ocultar mensaje de escaneo
    document.getElementById('productScannerMessage').style.display = 'none';
    }

    // Función para usar código ingresado manualmente
    function usarCodigoManual() {
        const manualCode = document.getElementById('manualQRCode').value.trim();

    if (manualCode) {
        lastScannedProductQR = manualCode;
    mostrarProductQRResult(manualCode);

    // Limpiar campo
    document.getElementById('manualQRCode').value = '';
        } else {
        mostrarAlerta('Advertencia', 'Por favor ingresa un código válido', 'warning');
        }
    }

    // Función para asociar el código QR al producto
    function asociarQRProducto() {
        if (lastScannedProductQR && currentProductId) {
        mostrarConfirmacion(
            'Confirmar Asociación',
            `¿Asociar código ${lastScannedProductQR} al producto ${currentProductName}?`,
            function () {
                // Aquí iría la llamada AJAX real al servidor
                mostrarAlerta('Éxito', 'Código QR asociado correctamente', 'success');

                setTimeout(() => {
                    $('#productQRModal').modal('hide');
                }, 2000);
            }
        );
        } else {
        mostrarAlerta('Error', 'No hay código QR para asociar', 'error');
        }
    }

    // ============================================
    // FUNCIONALIDAD PARA EL TAB 2: BUSCAR PEDIDO
    // ============================================

    // Eventos para el tab de buscar pedido
    $('#search-tab').on('shown.bs.tab', function() {
        limpiarBusqueda();
    });

    // Función para realizar búsqueda
    function realizarBusqueda() {
        const cedula = document.getElementById('cedulaSearch').value.trim();
    const orderId = document.getElementById('orderIdSearch').value.trim();

    if (!cedula && !orderId) {
        mostrarAlerta('Advertencia', 'Por favor ingresa la cédula o el ID del pedido', 'warning');
    return;
        }

    // Mostrar estado de búsqueda
    document.getElementById('searchLoading').style.display = 'block';
    document.querySelector('.no-search-state').style.display = 'none';
    document.getElementById('searchResultsContent').style.display = 'none';
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('searchActions').style.display = 'none';

        // Simular búsqueda (en producción, sería una llamada AJAX)
        setTimeout(() => {
        simularResultadosBusqueda(cedula, orderId);
        }, 1500);
    }

    // Función para buscar por cédula específica
    function buscarPorCedula() {
        const cedula = document.getElementById('cedulaSearch').value.trim();
    if (cedula) {
        document.getElementById('orderIdSearch').value = '';
    realizarBusqueda();
        }
    }

    // Función para buscar por ID de pedido específico
    function buscarPorIdPedido() {
        const orderId = document.getElementById('orderIdSearch').value.trim();
    if (orderId) {
        document.getElementById('cedulaSearch').value = '';
    realizarBusqueda();
        }
    }

    // Simular resultados de búsqueda
    function simularResultadosBusqueda(cedula, orderId) {
        document.getElementById('searchLoading').style.display = 'none';

    // Datos de ejemplo
    const resultados = [
    {
        id: 'PED-001234',
    fecha: '2024-01-15',
    estado: 'pendiente',
    total: '$125.50',
    items: 3,
    cliente: 'Juan Pérez',
    cedula: cedula || '1234567890'
            },
    {
        id: 'PED-001235',
    fecha: '2024-01-14',
    estado: 'proceso',
    total: '$89.99',
    items: 2,
    cliente: 'Juan Pérez',
    cedula: cedula || '1234567890'
            },
    {
        id: 'PED-001236',
    fecha: '2024-01-12',
    estado: 'completado',
    total: '$210.00',
    items: 5,
    cliente: 'Juan Pérez',
    cedula: cedula || '1234567890'
            }
    ];

    // Filtrar por ID de pedido si se especificó
    const resultadosFiltrados = orderId 
            ? resultados.filter(p => p.id === orderId)
    : resultados;
        
        if (resultadosFiltrados.length > 0) {
        // Mostrar resultados
        mostrarResultadosPedidos(resultadosFiltrados);

    // Mostrar información del cliente
    mostrarInformacionCliente(resultadosFiltrados[0]);

    // Mostrar acciones
    document.getElementById('searchActions').style.display = 'block';
        } else {
        // Mostrar "sin resultados"
        document.getElementById('noResults').style.display = 'block';
        }
    }

    // Mostrar resultados de pedidos
    function mostrarResultadosPedidos(pedidos) {
        const ordersList = document.getElementById('ordersList');
    ordersList.innerHTML = '';
        
        pedidos.forEach(pedido => {
            const orderCard = document.createElement('div');
    orderCard.className = 'order-card';
    orderCard.dataset.orderId = pedido.id;
    orderCard.innerHTML = `
    <div class="d-flex justify-content-between align-items-start">
        <div>
            <div class="order-id">${pedido.id}</div>
            <div class="order-date">${pedido.fecha}</div>
            <div class="order-details">
                ${pedido.items} items • Total: ${pedido.total}
            </div>
        </div>
        <span class="order-status status-${pedido.estado}">
            ${pedido.estado.toUpperCase()}
        </span>
    </div>
    `;

    orderCard.addEventListener('click', function() {
        // Deseleccionar todos
        document.querySelectorAll('.order-card').forEach(card => {
            card.classList.remove('selected');
        });

    // Seleccionar este
    this.classList.add('selected');
    selectedOrderId = pedido.id;

    // Habilitar botón de crear pedido
    document.getElementById('createOrderBtn').innerHTML = '<i class="fas fa-plus mr-2"></i> Agregar al Pedido';
            });

    ordersList.appendChild(orderCard);
        });

    document.getElementById('searchResultsContent').style.display = 'block';
    }

    // Mostrar información del cliente
    function mostrarInformacionCliente(pedido) {
        document.getElementById('customerName').textContent = pedido.cliente;
    document.getElementById('customerCedula').textContent = pedido.cedula;
    document.getElementById('customerPhone').textContent = '0991234567';
    document.getElementById('customerEmail').textContent = 'cliente@ejemplo.com';

    document.getElementById('customerInfo').style.display = 'block';

    // Prellenar formulario de nuevo pedido
    document.getElementById('newCustomerName').value = pedido.cliente;
    currentCustomerId = pedido.cedula;
    }

    // Mostrar formulario para nuevo pedido
    function mostrarFormularioNuevoPedido() {
        document.getElementById('noResults').style.display = 'none';
    document.getElementById('newOrderForm').style.display = 'block';
    document.getElementById('searchActions').style.display = 'block';

    // Prellenar con datos del cliente si existen
    const cedula = document.getElementById('cedulaSearch').value.trim();
    if (cedula) {
        document.getElementById('newCustomerName').value = `Cliente (Cédula: ${cedula})`;
    currentCustomerId = cedula;
        }
    }

    // Crear nuevo pedido
    function crearPedido() {
        const quantity = document.getElementById('orderQuantity').value;
    const priority = document.getElementById('orderPriority').value;
    const notes = document.getElementById('orderNotes').value;

    if (!quantity || quantity < 1) {
        mostrarAlerta('Error', 'Por favor ingresa una cantidad válida', 'error');
    return;
        }

    // Determinar si es pedido existente o nuevo
    const esPedidoExistente = selectedOrderId !== '';

    mostrarConfirmacion(
    esPedidoExistente ? 'Agregar al Pedido' : 'Crear Nuevo Pedido',
    `
    <div class="text-left">
        <p>${esPedidoExistente ?
            '¿Agregar producto al pedido seleccionado?' :
            '¿Crear un nuevo pedido con este producto?'}</p>
        <div class="alert alert-light p-3 mt-2">
            <p class="mb-1"><strong>Producto:</strong> ${currentProductName}</p>
            <p class="mb-1"><strong>Cantidad:</strong> ${quantity}</p>
            ${esPedidoExistente ?
                `<p class="mb-1"><strong>Pedido:</strong> ${selectedOrderId}</p>` :
                `<p class="mb-1"><strong>Cliente:</strong> ${document.getElementById('newCustomerName').value}</p>`}
            <p class="mb-0"><strong>Prioridad:</strong> ${priority}</p>
        </div>
    </div>
    `,
    function() {
                // Aquí iría la llamada AJAX real al servidor
                const mensaje = esPedidoExistente
    ? `Producto agregado al pedido ${selectedOrderId}`
    : 'Nuevo pedido creado exitosamente';

    mostrarAlerta('Éxito', mensaje, 'success');

                // Cerrar modal después de 2 segundos
                setTimeout(() => {
        $('#productQRModal').modal('hide');

    // Limpiar formularios
    limpiarBusqueda();
    resetProductScanner();
                }, 2000);
            }
    );
    }

    // Limpiar búsqueda
function limpiarBusqueda() {
    $('#Identificacion').val('');
    $('#ReservacionPersonaId').val('');

    // Mostrar estado inicial
//    document.querySelector('.no-search-state').style.display = 'block';

    // Resetear selección
    selectedOrderId = '';
    currentCustomerId = '';
}

    // ============================================
    // FUNCIONES UTILITARIAS
    // ============================================

    // Función para mostrar alertas
    function mostrarAlerta(titulo, mensaje, tipo = 'info') {
        // Crear modal de alerta
        const alertModal = document.createElement('div');
    alertModal.className = 'modal fade';
    alertModal.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header bg-${tipo} text-white">
                <h5 class="modal-title">
                    <i class="fas ${getIconByType(tipo)} mr-2"></i>
                    ${titulo}
                </h5>
                <button type="button" class="close text-white" data-dismiss="modal">
                    <span>&times;</span>
                </button>
            </div>
            <div class="modal-body">
                ${mensaje}
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-${tipo}" data-dismiss="modal">Aceptar</button>
            </div>
        </div>
    </div>
    `;

    document.body.appendChild(alertModal);
    $(alertModal).modal('show');

    $(alertModal).on('hidden.bs.modal', function() {
        document.body.removeChild(alertModal);
        });
    }

    // Función para mostrar confirmación
    function mostrarConfirmacion(titulo, mensaje, callbackConfirmado) {
        const confirmModal = document.createElement('div');
    confirmModal.className = 'modal fade';
    confirmModal.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header bg-primary text-white">
                <h5 class="modal-title">
                    <i class="fas fa-question-circle mr-2"></i>
                    ${titulo}
                </h5>
                <button type="button" class="close text-white" data-dismiss="modal">
                    <span>&times;</span>
                </button>
            </div>
            <div class="modal-body">
                ${mensaje}
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancelar</button>
                <button type="button" class="btn btn-primary" id="confirmActionBtn">Confirmar</button>
            </div>
        </div>
    </div>
    `;

    document.body.appendChild(confirmModal);
    $(confirmModal).modal('show');

    $(confirmModal).on('shown.bs.modal', function() {
        document.getElementById('confirmActionBtn').onclick = function () {
            $(confirmModal).modal('hide');
            if (callbackConfirmado) callbackConfirmado();
        };
        });

    $(confirmModal).on('hidden.bs.modal', function() {
        document.body.removeChild(confirmModal);
        });
    }

    // Función para obtener icono según tipo
    function getIconByType(tipo) {
        switch(tipo) {
            case 'success': return 'fa-check-circle';
    case 'error': return 'fa-exclamation-circle';
    case 'warning': return 'fa-exclamation-triangle';
    case 'info':
    default: return 'fa-info-circle';
        }
}
