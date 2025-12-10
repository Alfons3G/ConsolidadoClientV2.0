using IT.Model.Entidades;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class PersonaController : BaseController
    {
        public PersonaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;

            Entidad = "Persona";
        }


        [HttpGet]
        public async Task<IActionResult> ConsultarIdentificacion(string Identificacion)
        {
            try
            {
                if (string.IsNullOrEmpty(Identificacion))
                {
                    return BadRequest("La identificación es requerida");
                }

                DtoPersona dtoPersona = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Entidad + "/ConsultarIdentificacion/Identificacion/" + Identificacion);
                return Ok(dtoPersona);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error al consultar: {ex.Message}");
            }
        }

        [HttpGet]
        public async Task<IActionResult> GuardarReservaPersonaGrid(int reservaId, string Identificacion)
        {
            try
            {
                if (string.IsNullOrEmpty(Identificacion))
                {
                    return BadRequest("La identificación es requerida");
                }

                DtoPersona dtoPersona = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Entidad + "/ConsultarIdentificacion/Identificacion/" + Identificacion);

                DtoReservacionPersona dtoReservacion = new DtoReservacionPersona();
                dtoReservacion.ReservacionId = reservaId;
                dtoReservacion.PersonaId = dtoPersona.Id;
                dtoReservacion.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                dtoReservacion.Rol = 2;

                var dtoReservacionPersona = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoReservacionPersona>(dtoReservacion, "Reservaciones/GuardarReservaPersonaGrid");

                dtoPersona.Id = dtoReservacionPersona.Id;

                return Ok(dtoPersona);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error al consultar: {ex.Message}");
            }
        }


        // GET: AspNetPersona/Create
        //public async Task<IActionResult> Create(MEPersona objPersona)
        //{
        //    List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
        //    objPersona.ListaCiudades = lstCiudad;

        //    return View(objPersona);
        //}


        //// POST: AspNetPersona/Create
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> Create(IFormCollection frmCollection)
        //{
        //    MEPersona objPersona = new MEPersona();
        //    try
        //    {
        //        if (ModelState.IsValid)
        //        {
        //            objPersona = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objPersona) as MEPersona;
        //            objPersona.Estado = true;
        //            MEMensaje<MEPersona> lstPersona = await ApiClientFactory.Instance.InsertarEntidad<MEPersona>(objPersona, Entidad);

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