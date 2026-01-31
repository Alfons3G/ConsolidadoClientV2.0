using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class SubCategoriaController : BaseController
    {
        public SubCategoriaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Controlador = "SubCategorias";
        }


        [HttpGet]
        public async Task<IActionResult> ConsultarSubCategoriasCategoriaId([FromQuery] int CategoriaId)
        {
            List<DtoSubCategoria> dtoSubCategoria = new List<DtoSubCategoria>();
            try
            {
                dtoSubCategoria = await ApiClientFactory.Instance.RetornarListaEntidades<DtoSubCategoria>(Controlador + "/ConsultarSubCategoriasCategoriaId/" + CategoriaId);

            }
            catch (Exception)
            {
         
            }

            return View("ConsultarSubCategorias", dtoSubCategoria);
        }



        // GET: AspNetSubCategoria/Create
        //public async Task<IActionResult> Create(MESubCategoria objSubCategoria)
        //{
        //    List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
        //    objSubCategoria.ListaCiudades = lstCiudad;

        //    return View(objSubCategoria);
        //}


        //// POST: AspNetSubCategoria/Create
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Create(IFormCollection frmCollection)
        //{
        //    MESubCategoria objSubCategoria = new MESubCategoria();
        //    try
        //    {
        //        if (ModelState.IsValid)
        //        {
        //            objSubCategoria = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objSubCategoria) as MESubCategoria;
        //            objSubCategoria.Estado = true;
        //            MEMensaje<MESubCategoria> lstSubCategoria = await ApiClientFactory.Instance.InsertarEntidad<MESubCategoria>(objSubCategoria, Entidad);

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

    }
}