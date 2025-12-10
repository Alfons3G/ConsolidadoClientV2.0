using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class ProductoController : BaseController
    {
        public ProductoController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Entidad = "Productos";
        }


        [HttpGet]
        public async Task<IActionResult> ConsultarProductosSubCategoriaId([FromQuery] int SubCategoriaId)
        {
            List<DtoProducto> dtoProducto = [];
            try
            {
                dtoProducto = await ApiClientFactory.Instance.RetornarListaEntidades<DtoProducto>(Entidad + "/ConsultarProductosSubCategoriaId/" + SubCategoriaId);

            }
            catch (Exception)
            {
         
            }

            return View("ConsultarProductos", dtoProducto);
        }

        /// <summary>
        /// Se ejecuta cuando se hace clic soble la imágen de la categ´ria
        /// </summary>
        /// <param name="SubCategoriaId"></param>
        /// <returns></returns>
        [HttpGet]
        public async Task<IActionResult> ConsultarProductosCategoriaId([FromQuery] int CategoriaId)
        {
            List<DtoProducto> dtoProducto = [];
            try
            {
                dtoProducto = await ApiClientFactory.Instance.RetornarListaEntidades<DtoProducto>(Entidad + "/ConsultarProductosCategoriaId/" + CategoriaId);

            }
            catch (Exception)
            {

            }

            return View("ConsultarProductosCategoria", dtoProducto);
        }


        // GET: AspNetProducto/Create
        //public async Task<IActionResult> Create(MEProducto objProducto)
        //{
        //    List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
        //    objProducto.ListaCiudades = lstCiudad;

        //    return View(objProducto);
        //}


        //// POST: AspNetProducto/Create
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Create(IFormCollection frmCollection)
        //{
        //    MEProducto objProducto = new MEProducto();
        //    try
        //    {
        //        if (ModelState.IsValid)
        //        {
        //            objProducto = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objProducto) as MEProducto;
        //            objProducto.Estado = true;
        //            MEMensaje<MEProducto> lstProducto = await ApiClientFactory.Instance.InsertarEntidad<MEProducto>(objProducto, Entidad);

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