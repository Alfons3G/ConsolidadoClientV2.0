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
                    return Json(new { error = "Error: La identificación es requerida." });
                }

                DtoPersona dtoPersona = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Entidad + "/ConsultarIdentificacion/Identificacion/" + Identificacion);
                return Ok(dtoPersona);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error al consultar: {ex.Message}");
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarPerfilMesero([FromForm] DtoUsuario dtoUsuario)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    dtoUsuario.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoUsuario>(dtoUsuario, Entidad + "/ActualizarPerfilMesero/" + dtoUsuario.Id);

                    return Ok("Ok");
                }
                else
                    return BadRequest(ModelState);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        public async Task<IActionResult> GuardarReservaPersonaGrid(int reservaId, string Identificacion)
        {

                if (string.IsNullOrEmpty(Identificacion))
                {
                    return BadRequest("La identificación es requerida");
                }

                DtoPersona dtoPersona = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Entidad + "/ConsultarIdentificacion/Identificacion/" + Identificacion);

                if (dtoPersona == null)
                {
                    throw new Exception("La Identificación ingresada no existe");
                }

                DtoReservacionPersona dtoReservacion = new DtoReservacionPersona();
                dtoReservacion.ReservacionId = reservaId;
                dtoReservacion.PersonaId = dtoPersona.Id;
                dtoReservacion.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                dtoReservacion.Rol = 2;

                var dtoReservacionPersona = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoReservacionPersona>(dtoReservacion, "Reservaciones/GuardarReservaPersonaGrid");

                dtoPersona.Id = dtoReservacionPersona.Id;

                return Ok(dtoPersona);

        }

        [HttpGet]
        public async Task<IActionResult> ListaPersonas()
        {
            try
            {
                List<DtoPersona> lstPersonas = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPersona>(Entidad + "/ListaPersonas");
                return View(lstPersonas);
            }
            catch
            {
                throw;
            }
        }

        [HttpGet]
        public async Task<IActionResult> Persona(int PersonaId)
        {
            try
            {
                DtoPersona persona = await ApiClientFactory.Instance.RetornarEntidadesId<DtoPersona>(PersonaId, Entidad + "/ConsultaPersonaId");
                return View(persona);
            }
            catch
            {
                throw;
            }
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarPersona(DtoPersona dtoPersona)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    dtoPersona.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;
                    DtoPersona lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoPersona>(dtoPersona, Entidad + "/GuardarPersona");
                    List<DtoPersona> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPersona>(Entidad + "/ListaPersonas");

                    return View("ListaPersonas", lstReservacions);
                }
                else
                    return View();
            }
            catch
            {
                throw;
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarPersona([FromForm] DtoPersona dtoPersona)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    dtoPersona.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoPersona>(dtoPersona, Entidad + "/ActualizarPersona/" + dtoPersona.Id);

                    List<DtoPersona> lstPersonas = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPersona>(Entidad + "/ListaPersonas");
                    return View("ListaPersonas", lstPersonas);
                }
                else
                    return BadRequest(ModelState);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}