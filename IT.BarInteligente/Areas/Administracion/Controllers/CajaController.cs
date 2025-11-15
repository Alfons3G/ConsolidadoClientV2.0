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
            Entidad = "Cajas";
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        // GET: AspNetCaja
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");

            MEMensaje<MECaja> lstCajas = await ApiClientFactory.Instance.RetornarListaEntidades<MECaja>(new MECaja() { EmpresaId = mEUsuario.EmpresaId }, Entidad);
            return View(lstCajas.DataList);
        }

        // GET: AspNetCaja/Create
        public async Task<IActionResult> Create(MECaja objCaja)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            MEMensaje<MEAgencia> lstCaja = await ApiClientFactory.Instance.RetornarListaEntidades<MEAgencia>(new MEAgencia() { EmpresaId = mEUsuario.EmpresaId }, "Agencias");
            objCaja.ListaAgencias = lstCaja.DataList;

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
                MEMensaje<MECaja> lstCaja = await ApiClientFactory.Instance.InsertarEntidad<MECaja>(objCaja, Entidad);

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
            MECaja objCaja = await ApiClientFactory.Instance.ConsultarEntidadId<MECaja>(Id, Entidad);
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
                objCaja = await ApiClientFactory.Instance.ConsultarEntidadId<MECaja>(id, Entidad);
                objCaja = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCaja) as MECaja;

                MEMensaje<MECaja> msjCaja = await ApiClientFactory.Instance.ActualizarEntidad<MECaja>(objCaja, Entidad);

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
                objCaja = await ApiClientFactory.Instance.ConsultarEntidadId<MECaja>(id, Entidad);
                objCaja.Estado = false;
                MEMensaje<MECaja> msjCaja = await ApiClientFactory.Instance.EliminarEntidad<MECaja>(objCaja, Entidad);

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