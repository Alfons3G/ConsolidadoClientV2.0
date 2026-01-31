using IT.BarInteligente.ITWebApiConector;
using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class CajaController : BaseController
    {
        private DtoUsuario mEUsuario = new DtoUsuario();

        public CajaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            Controlador = "Cajas";
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        // GET: AspNetCaja
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");

            MECaja lstCajas = await ApiClientFactory.Instance.RetornarListaEntidadesPost<MECaja>(new MECaja() { }, Controlador);
            return View(lstCajas);
        }

        // GET: AspNetCaja/Create
        public async Task<IActionResult> Create(MECaja objCaja)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            MEAgencia lstCaja = await ApiClientFactory.Instance.RetornarListaEntidadesPost<MEAgencia>(new MEAgencia() { }, "Agencias");
            //objCaja.ListaAgencias = lstCaja;

            try
            {
                if (!ModelState.IsValid)
                {
                    return RedirectToAction(nameof(Index));
                }
            }
            catch
            {
                ModelState.AddModelError("", "Unable to save changes. " +    "Try again, and if the problem persists " +    "see your system administrator.");
            }
            return View(objCaja);
        }

        // POST: AspNetCaja/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MECaja objCaja = new MECaja();
            try
            {
                objCaja = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCaja) as MECaja;
                objCaja.Estado = true;
                MECaja lstCaja = await ApiClientFactory.Instance.InsertarEntidad<MECaja>(objCaja, Controlador);

                return RedirectToAction(nameof(Index));
            }
            catch(Exception ex)
            {
                return View();
            }
        }

        // GET: AspNetCaja/Edit/5
        public async Task<IActionResult> Edit(int Id)
        {
            MECaja objCaja = await ApiClientFactory.Instance.ConsultarEntidadId<MECaja>(Id, Controlador);
            return View(nameof(Create), objCaja);
        }

        // POST: AspNetCaja/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                MECaja objCaja = new MECaja();
                objCaja = await ApiClientFactory.Instance.ConsultarEntidadId<MECaja>(id, Controlador);
                objCaja = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCaja) as MECaja;

                MECaja msjCaja = await ApiClientFactory.Instance.ActualizarEntidad<MECaja>(objCaja, Controlador);

                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // POST: AspNetCaja/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        {
            try
            {
                MECaja objCaja = new MECaja();
                objCaja = await ApiClientFactory.Instance.ConsultarEntidadId<MECaja>(id, Controlador);
                objCaja.Estado = false;
                MECaja msjCaja = await ApiClientFactory.Instance.EliminarEntidad<MECaja>(objCaja, Controlador);

                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Cancelar(IFormCollection frmCollection)
        {
            return RedirectToAction(nameof(Index));
        }
    }
}