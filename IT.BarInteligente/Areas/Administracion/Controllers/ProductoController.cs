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
           
            Controlador = "Productos";
        }


        [HttpGet]
        public async Task<IActionResult> ConsultarProductosSubCategoriaId([FromQuery] int SubCategoriaId)
        {
            List<DtoProducto> dtoProducto = [];
            try
            {
                dtoProducto = await ApiClientFactory.Instance.RetornarListaEntidades<DtoProducto>(Controlador + "/ConsultarProductosSubCategoriaId/" + SubCategoriaId);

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
                dtoProducto = await ApiClientFactory.Instance.RetornarListaEntidades<DtoProducto>(Controlador + "/ConsultarProductosCategoriaId/" + CategoriaId);

            }
            catch (Exception)
            {

            }
            // ConsultarProductosCategoria
            return View("ConsultarProductoPedido", dtoProducto);
        }
    }
}