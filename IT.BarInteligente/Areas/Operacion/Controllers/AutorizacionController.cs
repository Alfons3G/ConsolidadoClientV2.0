using CposCliente.Bll.Administracion;
using CposCliente.Model.Entidades;
using CposCliente.Model.Transacciones;
using CposCliente.Web.ConectorWebApi;
using CposCliente.Web.Helpers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System;
using System.Threading.Tasks;

namespace CposCliente.Web.Areas.Administracion.Operacion
{
    [Area("Operacion")]
    public class AutorizacionController : Controller
    {
        private AdministrarCiudades bllCiudad = new AdministrarCiudades();        
        //private AdministrarAutorizaciones bllAutorizacion = new AdministrarAutorizaciones();
        private readonly IOptions<MySettingsModel> appSettings;
        private readonly string Entidad = "Autorizacion";

        private MEUsuario mEUsuario = new MEUsuario();

        public AutorizacionController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<MEAutorizacion> lstAutorizaciones = await ApiClientFactory.Instance.RetornarListaEntidades<MEAutorizacion>(new MEAutorizacion() { UsuarioSolicitanteId = mEUsuario.Id }, Entidad);

            return View(lstAutorizaciones.DataList);
        }

        public async Task<IActionResult> Autorizacion()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<MEAutorizacion> lstAutorizaciones = await ApiClientFactory.Instance.RetornarListaEntidades<MEAutorizacion>(new MEAutorizacion() { UsuarioSolicitanteId = mEUsuario.Id }, Entidad);

            return View(lstAutorizaciones.DataList);
        }


        //// POST: AspNetAutorizacion/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEAutorizacion objAutorizacion = new MEAutorizacion();
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            try
            {
                if (ModelState.IsValid)
                {
                    objAutorizacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAutorizacion) as MEAutorizacion;
                    //objAgencia = _mapper.Map<MEAgencia>(frmCollection);

                    MEMensaje<MEAutorizacion> lstAgencia = await ApiClientFactory.Instance.InsertarEntidad<MEAutorizacion>(objAutorizacion, Entidad);

                    return RedirectToAction(nameof(Index));
                }
                else
                    return View();
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public ActionResult Cancelar(IFormCollection frmCollection)
        //{
        //    return RedirectToAction(nameof(Index));
        //}

        //// GET: AspNetAutorizacion/Edit/5
        public async Task<IActionResult> Edit(int Id)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            //MEMensaje<MEAutorizacion> objAutorizacion = await ApiClientFactory.Instance.ConsultarEntidadId<MEAutorizacion>(new MEAutorizacion() { TransaccionAnulacionId = Id }, Entidad);
            MEMensaje<METransaccion> objTransaccion = await ApiClientFactory.Instance.ConsultarEntidadId<METransaccion>(new METransaccion() { Id = Id }, "Transaccion");

            return View("Create", objTransaccion.Data);
        }

        //// POST: AspNetAutorizacion/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                id = Convert.ToInt32(frmCollection["TransaccionPagoId"]);

                MEAutorizacion objAutorizacion = new MEAutorizacion();
                objAutorizacion = await ApiClientFactory.Instance.ConsultarEntidadId<MEAutorizacion>(id, Entidad);
                objAutorizacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAutorizacion) as MEAutorizacion;

                MEMensaje<MEAutorizacion> msjAutorizacion = await ApiClientFactory.Instance.ActualizarEntidad<MEAutorizacion>(objAutorizacion, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        //// POST: AspNetAutorizacion/Delete/5
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        //{
        //    try
        //    {
        //        MEAutorizaciones objAutorizacion = new MEAutorizaciones();
        //        objAutorizacion = await ApiClientFactory.Instance.ConsultarAutorizacionId(id);
        //        objAutorizacion.EstadoAutorizacion = 1000;
        //        MEMensaje<MEAutorizaciones> msjAutorizacion = await ApiClientFactory.Instance.EliminarAutorizacion(objAutorizacion);

        //        return RedirectToAction(nameof(Index));
        //    }
        //    catch
        //    {
        //        return View();
        //    }
        //}
    }
}