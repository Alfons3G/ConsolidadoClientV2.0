using IT.BarInteligente.ITWebApiConector;
using IT.BarInteligente.Models;
using IT.Model.Entidades;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
    [Area("Operacion")]
    [AllowAnonymous]
    public class ReservaPublicoController : BaseController
    {
        public ReservaPublicoController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;

            Controlador = "Reservaciones";
        }

        public async Task<IActionResult> RegistrarClientePublico()
        {
            DtoReservacion dtoReservacion = new(); // await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Entidad + "/ConsultarReservaId");
            return View(dtoReservacion);
        }

        public async Task<IActionResult> RegistrarAsistenciaPublico([FromQuery] int Id)
        {
            DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(Id, Controlador + "/ConsultarReservaId");
            return View(dtoReservacion);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarReservaPublico(DtoReservacion dtoReservacion)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    if (dtoReservacion.UsuarioId == 0 || (DtoUsuario)ViewBag.UsuarioLogin != null)
                    {
                        dtoReservacion.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;
                    }
                    DtoReservacion lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoReservacion>(dtoReservacion, Controlador + "/GuardarReservacion");

                    DtoReservacionViewModel reservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservaciones/Fecha/" + dtoReservacion.Fecha);
                    ViewBag.Fecha = dtoReservacion.Fecha;

                    return Ok("Ok");
                }
                else
                    return BadRequest(new { error = $"Los datos enviados no son correctos, no se insertó los datos" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarPersonaGridPublico(DtoPersona dtoPersona)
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

                    return Ok("Ok");
                }
                else
                    return BadRequest(new { error = $"Los datos enviados no son correctos, no se insertó los datos" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }


    }
}