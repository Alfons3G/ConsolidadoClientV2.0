using IT.BarInteligente.ITWebApiConector;
using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class AgenciaController : BaseController
    {
        private DtoUsuario mEUsuario = new DtoUsuario();

        public AgenciaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
            Controlador = "Agencias";
        }
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            //ApplicationSettings.WebToken = mEUsuario.Token;
            MEAgencia lstAgencias = await ApiClientFactory.Instance.RetornarListaEntidadesPost<MEAgencia>(new MEAgencia() { }, Controlador);
            return View(lstAgencias);
        }

        public async Task<IActionResult> Create(MEAgencia objAgencia)
        {           
            List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
            objAgencia.ListaCiudades = lstCiudad;

            return View(objAgencia);
        }

        // POST: AspNetAgencia/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEAgencia objAgencia = new MEAgencia();
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            try
            {
                if (ModelState.IsValid)
                {
                    objAgencia = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAgencia) as MEAgencia;
                    //objAgencia = _mapper.Map<MEAgencia>(frmCollection);
                    objAgencia.Estado = true;
                 
                    MEAgencia lstAgencia = await ApiClientFactory.Instance.InsertarEntidad<MEAgencia>(objAgencia, Controlador);

                    return RedirectToAction(nameof(Index));
                } else
                    return View();
            }
            catch(Exception ex)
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

        // GET: AspNetAgencia/Edit/5
        public async Task<IActionResult> Edit(int id)
        {
            MEAgencia objAgencia = await ApiClientFactory.Instance.ConsultarEntidadId<MEAgencia>(id, Controlador);

            return View(nameof(Create), objAgencia);
        }

        // POST: AspNetAgencia/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                MEAgencia objAgencia = new MEAgencia();
                objAgencia = await ApiClientFactory.Instance.ConsultarEntidadId<MEAgencia>(id, Controlador);
                objAgencia = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAgencia) as MEAgencia;

                MEAgencia msjAgencia = await ApiClientFactory.Instance.ActualizarEntidad<MEAgencia>(objAgencia, Controlador);

                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // POST: AspNetAgencia/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        {
            try
            {
                MEAgencia objAgencia = new MEAgencia();
                objAgencia = await ApiClientFactory.Instance.ConsultarEntidadId<MEAgencia>(id, Controlador);
                objAgencia.Estado = false;
                MEAgencia msjAgencia = await ApiClientFactory.Instance.EliminarEntidad(objAgencia, Controlador);

                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }
    }
}