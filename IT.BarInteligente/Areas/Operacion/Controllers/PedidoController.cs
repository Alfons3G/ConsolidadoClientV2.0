using IT.BarInteligente.ITWebApiConector;
using IT.Model.Entidades;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
    [Area("Operacion")]
    //[Authorize]
    public class PedidoController : BaseController
    {
        public PedidoController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Controlador = "Pedidos";
        }


        // GET: AspNetCliente
        public async Task<IActionResult> Index()
        {
            List<DtoCliente> lstClientes = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCliente>(Controlador);
            return View(lstClientes);
        }

        public async Task<IActionResult> CodigoQr()
        {

            int personaId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").PersonaId;
            DtoReservacionPersona dtoReservacionPersona = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacionPersona>(personaId, "Reservaciones/ConsultarCodigoQr");

            if (dtoReservacionPersona != null)
            {
                var qrBytes = dtoReservacionPersona.CodigoQr;

                if (qrBytes != null)
                {
                    string base64String = Convert.ToBase64String(qrBytes);
                    ViewBag.QrImage = $"data:image/png;base64,{base64String}";
                }
            }
            else
            {
                dtoReservacionPersona = new DtoReservacionPersona();
            }

                return View("CodigoQr", dtoReservacionPersona);
        }

        public IActionResult DashboardCliente()
        {
            return View();
        }

        public async Task<IActionResult> Pedido()
        {
            DtoUsuario mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            List<DtoPersonaPedido> lstPersonaPedido = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersonaPedido>(mEUsuario.Id, Controlador + "/ConsultarPersonaPedido");
            return View("Pedido", lstPersonaPedido);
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
        public async Task<IActionResult> RegistroPedido()
        {
            List<DtoCategoria> lstCategorias = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCategoria>("Categorias/RetornarCategorias");
            ViewBag.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
            return View("RetornarCategorias", lstCategorias);
        }

        public async Task<IActionResult> DetallePedido()
        {
            DtoPedidoDetalleBarraCocina pedido = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPedidoDetalleBarraCocina>(Controlador + "/ElaborarPedidoDetalleBarra/" + 3068);
            return View("../Reporte/Pedidos", pedido);
        }

        [HttpPost]
        //[ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarPedido([FromBody] List<DtoPedidoDetalle> dtoPedidoDetalles)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    var usuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    dtoPedidoDetalles.ForEach(x => x.UsuarioId = usuarioId);
                    List<DtoPedidoDetalle> lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<List<DtoPedidoDetalle>>(dtoPedidoDetalles, Controlador + "/GuardarPedido");
                    return Ok("ok");
                }
                else
                    return View();
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        //POST: AspNetCliente/Edit/5
        [HttpGet]
        //[ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                List<DtoCliente>? lstPersonaCliente = [];
                lstPersonaCliente = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoCliente>(id, Controlador);

                return View("DetalleReserva", lstPersonaCliente);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> PedidoBarra()
        {
            try
            {
                List<DtoUsuario> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoUsuario>(6, "Usuarios/ConsultarUsuariosPerfilId");
                return View("PedidoBarra", lstUsuarios);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> PedidoCocina()
        {
            try
            {
                List<DtoUsuario> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoUsuario>(7, "Usuarios/ConsultarUsuariosPerfilId");
                return View(lstUsuarios);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> ElaborarPedidoDetalleCocina(int PedidoId)
        {
            try
            {
                var dtoPedidoDetalleBarraCocina = new DtoPedidoDetalleBarraCocina()
                {
                    Pedido = new DtoPedido()
                    {
                        Id = PedidoId,
                        UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id,
                    }

                };
                DtoPedidoDetalleBarraCocina pedido = await ApiClientFactory.Instance.RetornarListaEntidadesPost<DtoPedidoDetalleBarraCocina>(dtoPedidoDetalleBarraCocina, Controlador + "/ElaborarPedidoDetalleCocina/" + PedidoId);                

                ViewBag.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                return View("PedidoCocinaDetalle", pedido);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> ElaborarPedidoDetalleBarra(int PedidoId)
        {
            try
            {
                var dtoPedidoDetalleBarraCocina = new DtoPedidoDetalleBarraCocina()
                {
                    Pedido = new DtoPedido()
                    {
                        Id = PedidoId,
                        UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id,
                    }

                };
                DtoPedidoDetalleBarraCocina pedido = await ApiClientFactory.Instance.RetornarListaEntidadesPost<DtoPedidoDetalleBarraCocina>(dtoPedidoDetalleBarraCocina, Controlador + "/ElaborarPedidoDetalleBarra/" + PedidoId);

                ViewBag.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                return View("PedidoBarraDetalle", pedido);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> ElaborarPedidoDetalleExtra(int PedidoId)
        {
            try
            {
                var dtoPedidoDetalleBarraCocina = new DtoPedidoDetalleBarraCocina()
                {
                    Pedido = new DtoPedido()
                    {
                        Id = PedidoId,
                        UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id,
                    }

                };
                DtoPedidoDetalleBarraCocina pedido = await ApiClientFactory.Instance.RetornarListaEntidadesPost<DtoPedidoDetalleBarraCocina>(dtoPedidoDetalleBarraCocina, Controlador + "/ElaborarPedidoDetalleExtra/" + PedidoId); 
                
                ViewBag.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                return View("PedidoExtraDetalle", pedido);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> ListaPedidoCocina()
        {
            try
            {
                List<DtoPedidoCocinaBarra> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCocinaBarra>("Pedidos/ConsultarPedidosCocina/C");
                return View(lstUsuarios);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> ListaPedidoBarra()
        {
            try
            {
                List<DtoPedidoCocinaBarra> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCocinaBarra>("Pedidos/ConsultarPedidosBarra/B");
                return View(lstUsuarios);
            }
            catch
            {
                throw;
            }
        }

        public async Task<IActionResult> ListaPedidoExtra()
        {
            try
            {
                List<DtoPedidoCocinaBarra> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCocinaBarra>("Pedidos/ConsultarPedidosExtra");
                return View("ListaPedidoExtra", lstUsuarios);
            }
            catch
            {
                throw;
            }
        }


        public async Task<IActionResult> PagoConsumo()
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

            return View("PagoConsumo", dtoReservacionPersona);
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarPedidoDetalleEstado([FromForm] DtoPedidoDetalleEstado dtoPedidoDetalle)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    dtoPedidoDetalle.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoPedidoDetalleEstado>(dtoPedidoDetalle, Controlador + "/ActualizarPedidoDetalleEstado/" + dtoPedidoDetalle.Id);

                    return Ok("ok");
                }
                else
                    return BadRequest(ModelState);
            }
            catch
            {
                return BadRequest(new { error = "Ha habido un error al cambiar  de estado al pedido. Inténtelo nuevamente" });
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> FinalizarPedido([FromForm] DtoPedidoDetalleEstado dtoPedidoDetalle)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    List<DtoPedidoCocinaBarra> lstPedidoDetalle = new List<DtoPedidoCocinaBarra>();

                    dtoPedidoDetalle.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoPedidoDetalleEstado>(dtoPedidoDetalle, Controlador + "/FinalizarPedido/" + dtoPedidoDetalle.Id);

                    switch (dtoPedidoDetalle.Estado)
                    {
                        case "Barra":
                            lstPedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCocinaBarra>("Pedidos/ConsultarPedidosBarra/B");
                            return View("ListaPedidoBarra", lstPedidoDetalle);

                        case "Cocina":
                            lstPedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCocinaBarra>("Pedidos/ConsultarPedidosCocina/C");
                            return View("ListaPedidoCocina", lstPedidoDetalle);

                        case "Extra":
                            lstPedidoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoCocinaBarra>("Pedidos/ConsultarPedidosExtra");
                            return View("ListaPedidoExtra", lstPedidoDetalle);

                        default: // Manejo de caso por defecto si el estado no coincide
                                 return BadRequest(new { error = "Acción no implementada: " + dtoPedidoDetalle.Estado });
                    }
                }
                else
                    return BadRequest(ModelState);
            }
            catch
            {
                return BadRequest(new { error = "Ha habido un error al finlizar el pedido. Inténtelo nuevamente" });
            }
        }

        public async Task<IActionResult> ListaPedidoTerminado()
        {
            try
            {
                int usuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                List<DtoPedidoTerminado> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPedidoTerminado>("Pedidos/ConsultarPedidosTerminado/" + usuarioId);
                return View(lstUsuarios);
            }
            catch
            {
                throw;
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EntregarPedidoDetalle([FromForm] DtoPedidoDetalle dtoPedidoDetalle)
        {
            try
            {
                if (ModelState.IsValid)
                {

                    dtoPedidoDetalle.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoPedidoDetalle>(dtoPedidoDetalle, Controlador + "/EntregarPedidoDetalle/" + dtoPedidoDetalle.Id);
                    return Ok("Ok");
                }
                else
                    return BadRequest(ModelState);
            }
            catch
            {
                return BadRequest(new { error = "Ha habido un error al finlizar el pedido. Inténtelo nuevamente" });
            }
        }

    }
}