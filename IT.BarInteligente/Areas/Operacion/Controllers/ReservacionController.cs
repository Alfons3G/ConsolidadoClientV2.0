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
    //[Authorize]
    public class ReservacionController : BaseController
    {
        public ReservacionController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;

            Controlador = "Reservaciones";
        }


        /// <summary>
        /// LLamada GET sin parámetros de envío
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        public async Task<IActionResult> ListaReserva(string Fecha)
        {
            Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");
            try
            {
                DtoReservacionViewModel lstReservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservaciones/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;

                return View(lstReservacions);
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        public async Task<IActionResult> Salida()
        {
            List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Controlador);
            return View(lstReservacions);
        }

        public async Task<IActionResult> ConsultarReservaId(int id, IFormCollection frmCollection)
        {
            DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Controlador + "/ConsultarReservaId");
            return View("Reserva", dtoReservacion);
        }

        [HttpGet]
        public async Task<IActionResult> ConsultarReservaPersonaIdentificacion([FromQuery] string Identificacion)
        {
            try
            {
                string Fecha = DateTime.Now.ToString("yyyy-MM-dd");

                DtoPersona dtoReservacion = await ApiClientFactory.Instance.ConsultarEntidadId<DtoPersona>(Controlador + "/ConsultarReservaPersonaIdentificacion/Identificacion/" + Identificacion + "/Fecha/" + Fecha);
                return Ok(dtoReservacion);
            }
            catch(Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }

        public async Task<IActionResult> ConsultarReservaPersonaId(int Id)
        {
            DtoReservacion dtoReservacion = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacion>(Controlador + "/ConsultarReservaPersonaId/" + Id);
            return View("Reserva", dtoReservacion);
        } 

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarReservacion(DtoReservacion dtoReservacion)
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

                    return View("ListaReserva", reservacions);
                }
                else
                    return View();
            }
            catch(Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarReservacion([FromForm] DtoReservacion dtoReservacion)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    DtoReservacion lstReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacion>(dtoReservacion, Controlador + "/ActualizarReservacion/" + dtoReservacion.Id);

                    string Fecha = DateTime.Now.ToString("yyyy-MM-dd");

                    DtoReservacionViewModel reservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservaciones/Fecha/" + Fecha);
                    ViewBag.Fecha = Fecha;
                    return View("ListaReserva", reservacions);
                }
                else
                    return View();
            }
            catch (Exception ex)
            {
                return View();
            }
        }



        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Cancelar(IFormCollection frmCollection)
        {
            return View(nameof(ListaReserva));
        }

        //POST: AspNetReservacion/Edit/5
        [HttpGet]
        public async Task<IActionResult> DetalleAdmision(int id, IFormCollection frmCollection)
        {
            try
            {
                DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Controlador + "/Edit");

                return View("DetalleAdmision", dtoReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpGet]
        public async Task<IActionResult> Admision(int id, IFormCollection frmCollection)
        {
            try
            {
                DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Controlador + "/Edit");
                return View(dtoReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpGet]
        public async Task<IActionResult> ListaReservaIngreso(string Fecha)
        {
            try
            {
                Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

                var lstReservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservacionesIngreso/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;
                return View(lstReservacions);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpGet]
        public async Task<IActionResult> ListaReservaSalida(string Fecha)
        {
            try
            {
                Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

                var lstReservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservacionesSalida/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;
                return View(lstReservacions);
            }
            catch (Exception ex)
            {
                return View();
            }
        }


        [HttpGet]
        public async Task<IActionResult> DetalleSalida(int id, IFormCollection frmCollection)
        {
            try
            {
                List<DtoReservacionPersona>? lstPersonaReservacion = [];
                //lstPersonaReservacion = await ApiClientFactory.Instance.RetornarListaEntidadesId<DtoPersonaReservacion>(id, Entidad + "/Edit");
                ////objReservacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objReservacion) as DtoPersonaReservacion;

                ////MEMensaje<DtoPersonaReservacion> msjReservacion = await ApiClientFactory.Instance.ActualizarEntidad<DtoPersonaReservacion>(lstPersonaReservacion, Entidad);

                return View("DetalleSalida", lstPersonaReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SubirExcelReserva(UploadExcelViewModel model)
        {
            if (!ModelState.IsValid)
            {
                return View("Index", model);
            }

            if (model.Archivo == null || model.Archivo.Length == 0)
            {
                ModelState.AddModelError("Archivo", "Por favor seleccione un archivo válido");
                return View("Index", model);
            }

            // Validar extensión del archivo
            var extension = Path.GetExtension(model.Archivo.FileName).ToLower();
            if (extension != ".xlsx" && extension != ".xls")
            {
                ModelState.AddModelError("Archivo", "Solo se permiten archivos Excel (.xlsx, .xls)");
                return View("Index", model);
            }

            try
            {
                // Convertir IFormFile a DtoArchivoExcel
                var dtoArchivo = await ConvertirIFormFileADto(model.Archivo);

                // Usar tu método existente del servicio
                //var resultado = await _excelService.ProcesarArchivoExcel(dtoArchivo);

                DtoArchivoExcel DtoArchivoExcel = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoArchivoExcel>(dtoArchivo, Controlador + "/ProcesarArchivoExcel");

                List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Controlador);
                return View("ListaReserva", lstReservacions);

            }
            catch (Exception ex)
            {
                ModelState.AddModelError("Archivo", $"Error al procesar el archivo: {ex.Message}");
                return View("Index", model);
            }

        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarReservacionPersona([FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = dtoReservacionPersona.Id;
                dtoReservacionPersona.ReservacionId = dtoReservacionPersona.ReservacionId;
                dtoReservacionPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                var msjReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut(dtoReservacionPersona, "Reservaciones/EliminarReservacionPersona/" + dtoReservacionPersona.Id);

                return Ok("Ok");
            }
            catch (Exception)
            {
                throw;
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarRolReservacionPersona(int Id, [FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = dtoReservacionPersona.Id;
                dtoReservacionPersona.ReservacionId = dtoReservacionPersona.ReservacionId;
                dtoReservacionPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                var msjReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut(dtoReservacionPersona, "Reservaciones/EliminarReservacionPersona/" + dtoReservacionPersona.Id);

                return Ok(dtoReservacionPersona);
            }
            catch (Exception)
            {
                throw;
            }
        }


        private async Task<DtoArchivoExcel> ConvertirIFormFileADto(IFormFile archivo)
        {
            using var memoryStream = new MemoryStream();
            await archivo.CopyToAsync(memoryStream);

            return new DtoArchivoExcel
            {
                NombreArchivo = archivo.FileName,
                Contenido = memoryStream.ToArray(),
                ContentType = archivo.ContentType
            };
        }

        [HttpGet]
        public async Task<IActionResult> DetalleReservaIngreso(int id, IFormCollection frmCollection)
        {
            try
            {
                DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Controlador + "/DetalleReservaIngreso");

                return View(dtoReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpPut]
        public async Task<IActionResult> RegistrarIngresoPersona(int Id, [FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = Id;
                dtoReservacionPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                DtoReservacionPersona dtoReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacionPersona>(dtoReservacionPersona, Controlador + "/RegistrarIngresoPersona/" + Id);
                return Ok("Ok");
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = "Hubo un error al registrar el ingreso al evento. Inténtelo nuevamente. {ex}", ex });
            }
        }

        [HttpPut]
        public async Task<IActionResult> RegistrarSalidaPersona(int Id, [FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = Id;
                dtoReservacionPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                DtoReservacionPersona dtoReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacionPersona>(dtoReservacionPersona, Controlador + "/RegistrarSalidaPersona/" + Id);
                return Ok(dtoReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpPut]
        public async Task<IActionResult> RegistrarParqueadero(int Id, [FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = Id;
                dtoReservacionPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                DtoReservacionPersona dtoReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacionPersona>(dtoReservacionPersona, Controlador + "/RegistrarParqueadero/" + Id);
                return Ok("Ok");
            }
            catch
            {
                return BadRequest(new { error = "Hubo un error al registrar el uso del Parqueadero. Inténtelo nuevamente."});
            }
        }

        [HttpPut]
        public async Task<IActionResult> RegistrarCover(int Id, [FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = Id;
                dtoReservacionPersona.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                DtoReservacionPersona dtoReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacionPersona>(dtoReservacionPersona, Controlador + "/RegistrarCover/" + Id);
                return Ok("Ok");
            }
            catch
            {
                return BadRequest(new { error = "Hubo un error al registrar el uso del Parqueadero. Inténtelo nuevamente." });
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarReservacion([FromForm] DtoReservacion dtoReservacion)
        {
            try
            {
                dtoReservacion.Id = dtoReservacion.Id;
                dtoReservacion.UsuarioId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").Id;

                var msjReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut(dtoReservacion, "Reservaciones/EliminarReservacion/" + dtoReservacion.Id);

                return Ok(dtoReservacion);
            }
            catch (Exception)
            {
                throw;
            }
        }

        /// <summary>
        /// LLamada GET sin parámetros de envío
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        public async Task<IActionResult> ListaReservaEspera(string Fecha)
        {
            Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");
            try
            {
                DtoReservacionViewModel lstReservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservaEspera/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;

                return View(lstReservacions);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        /// <summary>
        /// LLamada GET sin parámetros de envío
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        public async Task<IActionResult> AprobarGarantia(string Fecha)
        {
            Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");
            try
            {
                DtoReservacionViewModel lstReservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservaciones/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;

                return View(lstReservacions);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        /// <summary>
        /// LLamada GET sin parámetros de envío
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        public async Task<IActionResult> NovedadesClientes(string Fecha)
        {
            Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");
            try
            {
                DtoReservacionViewModel lstReservacions = await ApiClientFactory.Instance.ConsultarEntidadId<DtoReservacionViewModel>(Controlador + "/ConsultarReservaciones/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;

                return View(lstReservacions);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}