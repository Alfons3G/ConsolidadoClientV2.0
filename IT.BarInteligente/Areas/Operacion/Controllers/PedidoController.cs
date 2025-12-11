using AppLogin.Models;
using IT.Model.Entidades;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
    [Area("Operacion")]
    public class PedidoController : BaseController
    {
        public PedidoController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Entidad = "Pedidos";
        }


        // GET: AspNetCliente
        public async Task<IActionResult> Index()
        {
            List<DtoCliente> lstClientes = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCliente>(Entidad);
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

        public async Task<IActionResult> Pedido()
        {
            DtoUsuario mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            List<DtoPersonaPedido> lstPersonaPedido = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersonaPedido>(mEUsuario.Id, Entidad + "/ConsultarPersonaPedido");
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
            return View("RetornarCategorias", lstCategorias);
        }

        public async Task<IActionResult> DetallePedido()
        {
            DtoUsuario mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            List<DtoPersonaPedido> lstPersonaPedido = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersonaPedido>(22, Entidad + "/ConsultarPersonaPedido");
            return View("DetallePedido", lstPersonaPedido);
        }

        [HttpPost]
        //[ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarPedido([FromBody] List<DtoPedidoDetalle> dtoPedidoDetalles)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    List<DtoPedidoDetalle> lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<List<DtoPedidoDetalle>>(dtoPedidoDetalles, Entidad + "/GuardarPedido");

                    //List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad);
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

        //// GET: AspNetCliente/Create
        //public async Task<IActionResult> Create(DtoCliente objCliente)
        //{
        //    List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
        //    objCliente.ListaCiudades = lstCiudad;

        //    return View(objCliente);
        //}


        // POST: AspNetCliente/Create
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Create(IFormCollection frmCollection)
        //{
        //    MECliente objCliente = new MECliente();
        //    try
        //    {
        //        if (ModelState.IsValid)
        //        {
        //            objCliente = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCliente) as MECliente;
        //            objCliente.Estado = true;
        //            MEMensaje<MECliente> lstCliente = await ApiClientFactory.Instance.InsertarEntidad<MECliente>(objCliente, Entidad);

        //            return RedirectToAction(nameof(Index));
        //        }
        //        else
        //            return View();
        //    }
        //    catch (Exception ex)
        //    {
        //        return View();
        //    }
        //}


        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public ActionResult Cancelar(IFormCollection frmCollection)
        //{
        //    return RedirectToAction(nameof(Index));
        //}

        //// GET: AspNetCliente/Edit/5
        //public async Task<IActionResult> Edit(int id)
        //{
        //    MECliente objCliente = await ApiClientFactory.Instance.ConsultarEntidadId<MECliente>(id, Entidad);

        //    return View(nameof(Create), objCliente);
        //}

        //POST: AspNetCliente/Edit/5
        [HttpGet]
        //[ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                List<DtoCliente>? lstPersonaCliente = [];
                lstPersonaCliente = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoCliente>(id, Entidad);
                //objCliente = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCliente) as DtoPersonaCliente;

                //MEMensaje<DtoPersonaCliente> msjCliente = await ApiClientFactory.Instance.ActualizarEntidad<DtoPersonaCliente>(lstPersonaCliente, Entidad);

                return View("DetalleReserva", lstPersonaCliente);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // POST: AspNetCliente/Delete/5
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        //{
        //    try
        //    {
        //        MECliente objCliente = new MECliente();
        //        objCliente = await ApiClientFactory.Instance.ConsultarEntidadId<MECliente>(id, Entidad);
        //        objCliente.Estado = false;
        //        MEMensaje<MECliente> msjCliente = await ApiClientFactory.Instance.EliminarEntidad(objCliente, Entidad);

        //        return RedirectToAction(nameof(Index));
        //    }
        //    catch
        //    {
        //        return View();
        //    }
        //}
    }
}