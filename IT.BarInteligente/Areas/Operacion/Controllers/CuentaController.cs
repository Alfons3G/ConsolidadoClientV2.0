using IT.BarInteligente.ITWebApiConector;
using IT.Model.Entidades;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
    [Area("Operacion")]
    public class CuentaController : BaseController
    {
        public CuentaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Controlador = "Cuentas";
        }


        // GET: AspNetCliente
        public async Task<IActionResult> Index()
        {
            List<DtoCliente> lstClientes = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCliente>(Controlador);
            return View(lstClientes);
        }

        public async Task<IActionResult> CodigoQr()
        {

            DtoUsuario mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            DtoReservacionPersona dtoReservacionPersona = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacionPersona>(mEUsuario.PersonaId, "Reservaciones/ConsultarCodigoQr");

            // Ejemplo: obtener los bytes desde la base de datos
            var qrBytes = dtoReservacionPersona.CodigoQr;

            if (qrBytes != null)
            {
                string base64String = Convert.ToBase64String(qrBytes);
                ViewBag.QrImage = $"data:image/png;base64,{base64String}";
            }

            return View("CodigoQr", dtoReservacionPersona);
        }

        public IActionResult PagarCuentaIndividual()
        {
            //DtoUsuario mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            //List<DtoPersona> lstPersonaCuenta = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersona>(mEUsuario.Id, Entidad + "/ConsultarPersonaCuenta");
            return View();
        }



        public async Task<IActionResult> CerrarCuenta()
        {
            List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>("Reservaciones");
            return View(lstReservacions);
        }

        /// <summary>
        /// Perfil Servicio - Mesero
        /// </summary>
        /// <returns></returns>
        public async Task<IActionResult> RegistroCuenta()
        {
            List<DtoCategoria> lstCategorias = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCategoria>("Categorias/RetornarCategorias");
            return View("RetornarCategorias", lstCategorias);
        }

        public async Task<IActionResult> DetalleCuenta()
        {
            DtoUsuario mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            List<DtoPersona> lstPersonaCuenta = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersona>(22, Controlador + "/ConsultarPersonaCuenta");
            return View("DetalleCuenta", lstPersonaCuenta);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarCuenta(DtoReservacion frmCollection)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    DtoReservacion lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoReservacion>(frmCollection, Controlador + "/GuardarReservacion");

                    List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Controlador);
                    return View("ListaReserva", lstReservacions);
                }
                else
                    return View();
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpGet]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                List<DtoCliente>? lstPersonaCliente = [];
                lstPersonaCliente = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoCliente>(id, Controlador);
                return View("DetalleReserva", lstPersonaCliente);
            }
            catch (Exception ex)
            {
                return View();
            }
        }


        public async Task<IActionResult> PagarCuentaUnicaCajaAsync(int ReservaId)
        {
            try
            {
                DtoPedidoDetalleFacturaUnica pedidoDetalle = new();
                if (ReservaId != 0)
                {
                    DtoUsuario usuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
                    pedidoDetalle = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPedidoDetalleFacturaUnica>("Pedidos/ConsultarPedidoDetalleFacturaPagoUnico/" + ReservaId);

                    return View("DetalleFacturaUnica", pedidoDetalle);
                }
                return View("PagarCuentaUnicaCaja", pedidoDetalle);
            }
            catch (Exception)
            {
                throw;
            }
        }
        public async Task<IActionResult> ListaCuentaReserva()
        {
            try
            {
                List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>("Reservaciones");
                return View(lstReservacions);
            }
            catch
            {
                throw;
            }
        }

        public IActionResult FormaDePago()
        {
            try
            {
                //List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>("Reservaciones");
                return View();
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> PagarCuentaConjuntaCaja(int ReservaId)
        {
            try
            {
                DtoPedidoDetalleFacturaUnica pedidoDetalle = new();
                if (ReservaId != 0)
                {
                    DtoUsuario usuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
                    pedidoDetalle = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPedidoDetalleFacturaUnica>("Pedidos/ConsultarPedidoDetalleFacturaPagoUnico/" + ReservaId);

                    return View("DetalleFacturaConjunta", pedidoDetalle);
                }
                return View("PagarCuentaConjuntaCaja", pedidoDetalle);
            }
            catch (Exception)
            {
                throw;
            }
        }

        public async Task<IActionResult> PagarCuentaAgrupadaCaja(int ReservaId)
        {
            try
            {
                DtoPedidoDetalleFacturaUnica pedidoDetalle = new();
                if (ReservaId != 0)
                {
                    DtoUsuario usuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
                    pedidoDetalle = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPedidoDetalleFacturaUnica>("Pedidos/ConsultarPedidoDetalleFacturaPagoUnico/" + ReservaId);

                    return View("DetalleFacturaAgrupada", pedidoDetalle);
                }
                return View("PagarCuentaAgrupadaCaja", pedidoDetalle);
            }
            catch (Exception)
            {
                throw;
            }
        }

        public async Task<IActionResult> AgruparCuentas()
        {
            try
            {
                List<DtoCuentasAgrupar> pedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCuentasAgrupar>("Cuentas/ConsultarCuentasAgrupar");

                return View("AgruparCuentas", pedidoDetalle);
            }
            catch (Exception)
            {
                throw;
            }
        }

        public async Task<IActionResult> PagarCuentaIndividualCaja(string Identificacion)
        {
            List<DtoPedidoCuentaIndividual> pedidoDetalle = new List<DtoPedidoCuentaIndividual>();
            if (Identificacion != null)
            {
                pedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCuentaIndividual>("Pedidos/ConsultarCuentaIndividualCaja/" + Identificacion);

                if(pedidoDetalle.Count == 0)
                {
                    return BadRequest(new { error = "No se han encontrado Pedidos pendientes para el usuario: " + Identificacion });
                }

                return View("DetalleFactura", pedidoDetalle);
            }
            return View("PagarCuentaIndividualCaja", pedidoDetalle);

        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EjecutarPagoCuentaIndividualCaja(DtoPedidoFactura dtoPedidoFactura)
        {

            try
            {
                if (ModelState.IsValid)
                {
                    dtoPedidoFactura.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    //await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoPedidoFactura>(dtoPedidoFactura, Entidad + "/EjecutarPagoCuentaIndividualCaja");

                    //List<DtoPedidoCuentaIndividual> pedidoDetalle = new List<DtoPedidoCuentaIndividual>();
                    var pedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<FacturaCompletaModel>("Cuentas/ConsultarDatoFactura?FacturaId=" + 18);
                    //List<FacturaCompletaModel> pedidoDetalle = new List<FacturaCompletaModel>();


                    return View("ImpresionDatosFactura", pedidoDetalle);

                    //return View("PagarCuentaIndividualCaja", pedidoDetalle);
                }
                else
                    return View();
            }
            catch (Exception ex)
            {
                return BadRequest(ex);
            }

        }

        public async Task<IActionResult> ConsultarFacturaIdentificacion(string Identificacion)
        {
            List<DtoPedidoCuentaIndividual> pedidoDetalle = new List<DtoPedidoCuentaIndividual>();
            if (Identificacion != null)
            {
                pedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCuentaIndividual>("Pedidos/ConsultarCuentaIndividualCaja/" + Identificacion);

                if (pedidoDetalle.Count == 0)
                {
                    return BadRequest(new { error = "No se han encontrado Pedidos pendientes para el usuario: " + Identificacion });
                }

                return View(pedidoDetalle);
            }
            return View("PagarCuentaIndividualCaja", pedidoDetalle);

        }

    }
}