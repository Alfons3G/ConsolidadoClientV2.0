        // Variables para el escáner de producto
    let productQRStream = null;
    let productScanning = false;
    let currentProductId = '';
    let currentProductName = '';
    let currentProductDescription = '';
    let currentProductImage = '';
    let lastScannedProductQR = '';
    let cameras = [];
    let currentCameraIndex = 0;

    // Función para iniciar escaneo QR para un producto específico
    function escanearQRProducto(nombre, id) {
        // Guardar información del producto actual
        currentProductId = id;
    currentProductName = nombre;

    // Actualizar header del modal
    document.getElementById('currentProductNameHeader').textContent = "Registrar Pedido";

    //document.getElementById('associationProductName').textContent = nombre;

    // Intentar obtener descripción e imagen del producto
    const card = "producto";
    const description = 'Sin descripción';
    const imageSrc = '';

    currentProductDescription = description;
    currentProductImage = imageSrc;



    // Actualizar imagen del producto en el modal si existe
    const productImageContainer = document.getElementById('productModalImage');
    if (imageSrc) {
        productImageContainer.innerHTML = `
                    <img src="${imageSrc}"
                         style="width: 100%; height: 150px; object-fit: cover; border-radius: 6px; margin-bottom: 10px;"
                         alt="${nombre}">
                `;
            }

    // Mostrar overlay de carga en la card del producto
        const loadingOverlay = $('.image-container').find('.qr-loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.css('display', 'flex');;
            }

            // Mostrar modal después de un pequeño delay
            setTimeout(() => {
        $('#productQRModal').modal('show');
    if (loadingOverlay) {
        loadingOverlay.css('display', 'none');
                }
            }, 300);
        }

    // Iniciar escáner cuando se muestra el modal
    $('#productQRModal').on('shown.bs.modal', function () {
        // Resetear estado
        resetProductScanner();
    actualizarEstadoGlobal('ready', 'Listo para escanear');

    // Cargar cámaras disponibles
    cargarCamarasDisponibles();
        });

    // Detener escáner cuando se cierra el modal
    $('#productQRModal').on('hidden.bs.modal', function () {
        detenerProductScanner();
    actualizarEstadoGlobal('stopped', 'Escáner detenido');
        });

    // Función para resetear el estado del escáner
    function resetProductScanner() {
        document.getElementById('productScanResult').style.display = 'none';
    document.getElementById('productNoCameraWarning').style.display = 'none';
    document.getElementById('productScannerMessage').style.display = 'none';
    document.getElementById('associateBtn').style.display = 'none';
    document.getElementById('startScannerBtn').style.display = 'inline-block';
    document.getElementById('stopScannerBtn').style.display = 'none';
    document.getElementById('switchCameraBtn').style.display = 'none';

    // Limpiar video
    const video = document.getElementById('productQRVideo');
    video.srcObject = null;
        }

    // Función para actualizar el estado global
    function actualizarEstadoGlobal(status, text) {
            const icon = document.getElementById('globalStatusIcon');
    const statusText = document.getElementById('globalStatusText');

    statusText.textContent = text;

    switch(status) {
                case 'ready':
    icon.style.color = '#28a745';
    break;
    case 'scanning':
    icon.style.color = '#17a2b8';
    break;
    case 'success':
    icon.style.color = '#28a745';
    break;
    case 'error':
    icon.style.color = '#dc3545';
    break;
    case 'stopped':
    icon.style.color = '#6c757d';
    break;
            }
        }

    // Función para cargar cámaras disponibles
    async function cargarCamarasDisponibles() {
            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                cameras = devices.filter(device => device.kind === 'videoinput');

                if (cameras.length > 1) {
        document.getElementById('switchCameraBtn').style.display = 'inline-block';
                }
            } catch (error) {
        console.error('Error al cargar cámaras:', error);
            }
        }

    // Función para iniciar el escáner QR de producto
    async function iniciarProductQRScanner() {
        actualizarEstadoGlobal('scanning', 'Escaneando...');

    // Actualizar controles
    document.getElementById('startScannerBtn').style.display = 'none';
    document.getElementById('stopScannerBtn').style.display = 'inline-block';
    document.getElementById('associateBtn').style.display = 'none';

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

    // Iniciar escaneo
    escanearProductQRCode();
                };

            } catch (error) {
        console.error("Error al acceder a la cámara:", error);

    // Mostrar advertencia
    document.getElementById('productNoCameraWarning').style.display = 'block';
    productScanning = false;

    actualizarEstadoGlobal('error', 'Error de cámara');
    document.getElementById('scannerStatusText').textContent = 'Error de cámara';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-danger mr-1';

    // Restaurar botones
    document.getElementById('startScannerBtn').style.display = 'inline-block';
    document.getElementById('stopScannerBtn').style.display = 'none';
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
        actualizarEstadoGlobal('success', 'Código detectado');

    const resultDiv = document.getElementById('productScanResult');
    const resultText = document.getElementById('productQRResultText');

        let data = JSON.parse(codigo);

    resultDiv.style.display = 'block';
        resultDiv.classList.add('fade-in');
        resultText.textContent = data.Identificacion + " - " + data.Nombre;
        $('#ReservaPersonaId').val(data.ReservaCliente);


    // Actualizar estado del escáner
    document.getElementById('scannerStatusText').textContent = 'Código detectado';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-success mr-1';

    // Mostrar botón para asociar
    document.getElementById('associateBtn').style.display = 'inline-block';
    document.getElementById('stopScannerBtn').style.display = 'none';
    document.getElementById('startScannerBtn').style.display = 'inline-block';
        }

    // Función para detener el escáner de producto
function detenerProductScanner() {
    productScanning = false;

    if (productQRStream) {
        productQRStream.getTracks().forEach(track => track.stop());
        productQRStream = null;
    }

    // Actualizar controles
    document.getElementById('startScannerBtn').style.display = 'inline-block';
    document.getElementById('stopScannerBtn').style.display = 'none';

    // Actualizar estado
    document.getElementById('scannerStatusText').textContent = 'Escáner detenido';
    document.querySelector('#scannerStatus i').className = 'fas fa-circle text-secondary mr-1';

    actualizarEstadoGlobal('stopped', 'Escáner detenido');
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
        Swal.fire('Error', 'Por favor ingresa un código válido', 'warning');
    }
}

    // Función para asociar el código QR al producto
function asociarQRProducto() {
    if (lastScannedProductQR && currentProductId) {
        mostrarConfirmacion(
            'Confirmar Asociación',
            `
                    <div class="text-left">

                        <div class="alert alert-light p-3 mt-2">
                            <p class="mb-1"><strong>Código QR:</strong> ${lastScannedProductQR}</p>
                            <p class="mb-1"><strong>Producto:</strong> ${currentProductName}</p>
                                <p class="mb-0"><strong>ID:</strong> ${currentProductId}</p>
                                <p class="mb-1"><strong>Cantidad:</strong> <input type="text" id="cantidad" name="cantidad" value="1" style="width: 40px" /></p>
                            </div>

                    </div>
                    `,

            guardarPedidoDetalle()
        );
    } else {
        mostrarAlerta('Error', 'No hay código QR para asociar. Primero escanea o ingresa un código.', 'error');
    }
}

    // Función para mostrar confirmación personalizada
function mostrarConfirmacion(titulo, mensaje, callbackConfirmado) {
    const confirmModal = document.createElement('div');
    confirmModal.className = 'modal fade';
    confirmModal.id = 'customConfirmModal';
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

    // Agregar al body y mostrar
    document.body.appendChild(confirmModal);
    $(confirmModal).modal('show');

    // Configurar evento del botón confirmar
    $(confirmModal).on('shown.bs.modal', function () {
        document.getElementById('confirmActionBtn').onclick = function () {
            $(confirmModal).modal('hide');
            if (callbackConfirmado) callbackConfirmado();
        };
    });

    // Remover del DOM cuando se cierre
    $(confirmModal).on('hidden.bs.modal', function () {
        document.body.removeChild(confirmModal);
    });
}

function mostrarAlerta(titulo, mensaje, tipo = 'info') {
    // Crear modal de alerta personalizado
    const alertModal = document.createElement('div');
    alertModal.className = 'modal fade';
    alertModal.id = 'customAlertModal';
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

    // Agregar al body y mostrar
    document.body.appendChild(alertModal);
    $(alertModal).modal('show');

    // Remover del DOM cuando se cierre
    $(alertModal).on('hidden.bs.modal', function () {
        document.body.removeChild(alertModal);
    });

}
    // Función para obtener icono según tipo
        function getIconByType(tipo) {
            switch (tipo) {
                case 'success': return 'fa-check-circle';
                case 'error': return 'fa-exclamation-circle';
                case 'warning': return 'fa-exclamation-triangle';
                case 'info':
                default: return 'fa-info-circle';
            }
        }
