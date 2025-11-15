using IT.Model.Entidades;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
    [Area("Operacion")]
    public class ReservacionController : BaseController
    {
        public ReservacionController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Entidad = "Reservaciones";
        }


        // GET: AspNetReservacion
        public async Task<IActionResult> Admision()
        {
            List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad);
            return View(lstReservacions);
        }

        public async Task<IActionResult> Salida()
        {
            List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad);
            return View(lstReservacions);
        }

        //// GET: AspNetReservacion/Create
        //public async Task<IActionResult> Create(DtoReservacion objReservacion)
        //{
        //    List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
        //    objReservacion.ListaCiudades = lstCiudad;

        //    return View(objReservacion);
        //}


        // POST: AspNetReservacion/Create
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Create(IFormCollection frmCollection)
        //{
        //    MEReservacion objReservacion = new MEReservacion();
        //    try
        //    {
        //        if (ModelState.IsValid)
        //        {
        //            objReservacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objReservacion) as MEReservacion;
        //            objReservacion.Estado = true;
        //            MEMensaje<MEReservacion> lstReservacion = await ApiClientFactory.Instance.InsertarEntidad<MEReservacion>(objReservacion, Entidad);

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

        //// GET: AspNetReservacion/Edit/5
        //public async Task<IActionResult> Edit(int id)
        //{
        //    MEReservacion objReservacion = await ApiClientFactory.Instance.ConsultarEntidadId<MEReservacion>(id, Entidad);

        //    return View(nameof(Create), objReservacion);
        //}

        //POST: AspNetReservacion/Edit/5
        [HttpGet]
        //[ValidateAntiForgeryToken]
        public async Task<IActionResult> DetalleAdmision(int id, IFormCollection frmCollection)
        {
            try
            {
                List<DtoPersonaReservacion>? lstPersonaReservacion = [];
                lstPersonaReservacion = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersonaReservacion>(id, Entidad + "/Edit");
                //objReservacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objReservacion) as DtoPersonaReservacion;

                //MEMensaje<DtoPersonaReservacion> msjReservacion = await ApiClientFactory.Instance.ActualizarEntidad<DtoPersonaReservacion>(lstPersonaReservacion, Entidad);

                return View("DetalleAdmision", lstPersonaReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpGet]
        //[ValidateAntiForgeryToken]
        public async Task<IActionResult> DetalleSalida(int id, IFormCollection frmCollection)
        {
            try
            {
                List<DtoPersonaReservacion>? lstPersonaReservacion = [];
                lstPersonaReservacion = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersonaReservacion>(id, Entidad + "/Edit");
                //objReservacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objReservacion) as DtoPersonaReservacion;

                //MEMensaje<DtoPersonaReservacion> msjReservacion = await ApiClientFactory.Instance.ActualizarEntidad<DtoPersonaReservacion>(lstPersonaReservacion, Entidad);

                return View("DetalleSalida", lstPersonaReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // POST: AspNetReservacion/Delete/5
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        //{
        //    try
        //    {
        //        MEReservacion objReservacion = new MEReservacion();
        //        objReservacion = await ApiClientFactory.Instance.ConsultarEntidadId<MEReservacion>(id, Entidad);
        //        objReservacion.Estado = false;
        //        MEMensaje<MEReservacion> msjReservacion = await ApiClientFactory.Instance.EliminarEntidad(objReservacion, Entidad);

        //        return RedirectToAction(nameof(Index));
        //    }
        //    catch
        //    {
        //        return View();
        //    }
        //}
    }
}