using Azure.Core;
using IT.BarInteligente.ITWebApiConector;
using IT.Model.Entidades;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System.Text.Json;

namespace IT.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class PersonaController : BaseController
    {
        public PersonaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;

            Controlador = "Persona";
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

                DtoPersona dtoPersona = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Controlador + "/ConsultarIdentificacion/Identificacion/" + Identificacion);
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
                    dtoUsuario.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoUsuario>(dtoUsuario, Controlador + "/ActualizarPerfilMesero/" + dtoUsuario.Id);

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
        public async Task<IActionResult> GuardarReservaPersonaGrid(int reservaId, string Identificacion, string Canal)
        {

            if (string.IsNullOrEmpty(Identificacion))
            {
                return BadRequest("La identificación es requerida");
            }

            DtoPersona dtoPersona = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Controlador + "/ConsultarIdentificacion/Identificacion/" + Identificacion);

            if (dtoPersona == null)
            {
                return Ok(dtoPersona);
            }

            DtoReservacionPersona dtoReservacion = new DtoReservacionPersona();
            dtoReservacion.ReservacionId = reservaId;
            dtoReservacion.PersonaId = dtoPersona.Id;
            dtoReservacion.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
            dtoReservacion.Rol = 2;
            dtoReservacion.Canal = Canal;

            var dtoReservacionPersona = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoReservacionPersona>(dtoReservacion, "Reservaciones/GuardarReservaPersonaGrid");

            dtoPersona.Id = dtoReservacionPersona.Id;

            return Ok(dtoPersona);

        }

        [HttpGet]
        public async Task<IActionResult> ListaPersonas()
        {
            try
            {
                List<DtoPersona> lstPersonas = new List<DtoPersona>(); // await ApiClientFactory.Instance.RetornarListaEntidades<DtoPersona>(Entidad + "/ListaPersonas");
                return View(lstPersonas);
            }
            catch
            {
                throw;
            }
        }

        [HttpPost]
        public async Task<IActionResult> ConsultarPersonas([FromForm] DtoTablaPaginacion dtoTablaPaginacion)
        {
            try
            {
                DtoTablaPaginacion objTablaPaginacion = await ApiClientFactory.Instance.RetornarListaEntidadesPost<DtoTablaPaginacion>(dtoTablaPaginacion, Controlador + "/ConsultarPersonas");

                if (objTablaPaginacion == null)
                {
                    return Ok(new { draw = dtoTablaPaginacion.draw, recordsTotal = 0, recordsFiltered = 0, data = new List<DtoPersona>() });
                }

                var clientes = JsonSerializer.Deserialize<List<DtoPersona>>(objTablaPaginacion.data);

                return Ok(new
                {
                    draw = objTablaPaginacion.draw,
                    recordsTotal = objTablaPaginacion.recordsTotal,
                    recordsFiltered = objTablaPaginacion.recordsFiltered,
                    data = clientes
                });

            }
            catch
            {
                throw;
            }
        }

        [HttpGet]
        public async Task<IActionResult> PersonaInicio(int PersonaId)
        {
            try
            {
                DtoPersona persona = await ApiClientFactory.Instance.RetornarEntidadesId<DtoPersona>(PersonaId, Controlador + "/ConsultaPersonaId");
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
                    dtoPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    DtoPersona lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoPersona>(dtoPersona, Controlador + "/GuardarPersona");
                    List<DtoPersona> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPersona>(Controlador + "/ListaPersonas");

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

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarPersona(DtoPersona dtoPersona)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    dtoPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    DtoPersona objPersona = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoPersona>(dtoPersona, Controlador + "/EliminarPersona/" + dtoPersona.Id);

                    return Ok("Ok");
                }
                else
                    return BadRequest(ModelState);
            }
            catch
            {
                throw;
            }
        }

        

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarPersonaGrid(DtoPersona dtoPersona)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    if (dtoPersona.UsuarioId == 0 || (DtoUsuario)ViewBag.UsuarioLogin != null)
                    {
                        dtoPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    }
                    DtoPersona objPersona = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoPersona>(dtoPersona, Controlador + "/GuardarPersonaGrid");

                    return Ok(objPersona.Id);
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
                    dtoPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    await ApiClientFactory.Instance.ActualizarEntidadPut<DtoPersona>(dtoPersona, Controlador + "/ActualizarPersona/" + dtoPersona.Id);

                    List<DtoPersona> lstPersonas = await ApiClientFactory.Instance.RetornarListaEntidades<DtoPersona>(Controlador + "/ListaPersonas");
                    return View("ListaPersonas", lstPersonas);
                }
                else
                    return BadRequest(new { error = "Modelo no válido. Intente nuevamente." });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}