using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class CategoriaController : BaseController
    {
        public CategoriaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Controlador = "Categorias";
        }


        [HttpGet]
        public async Task<IActionResult> ConsultarCategorias([FromQuery] string Identificacion)
        {
            try
            {
                if (string.IsNullOrEmpty(Identificacion))
                {
                    return BadRequest("La identificación es requerida");
                }

                DtoCategoria dtoCategoria = await ApiClientFactory.Instance.ConsultarEntidadId<DtoCategoria>(Controlador + "/ConsultarIdentificacion/" + Identificacion);
                return Ok(dtoCategoria);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error al consultar: {ex.Message}");
            }
        }
    }
}