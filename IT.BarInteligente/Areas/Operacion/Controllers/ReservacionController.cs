using AppLogin.Models;
using AppLogin.ViewModels;
using IT.BarInteligente.Models;
using IT.Model.Entidades;
using IT.Model.Enumerados;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
    [Area("Operacion")]
    public class ReservacionController : BaseController
    {
        public ReservacionController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;

            Entidad = "Reservaciones";
        }


        /// <summary>
        /// LLamada GET sin parámetros de envío
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        public async Task<IActionResult> ListaReserva(string Fecha)
        {
            Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

            List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad+ "/ConsultarReservaciones/Fecha/" + Fecha);
            ViewBag.Fecha = Fecha;

            return View(lstReservacions);
        }

        public async Task<IActionResult> Salida()
        {
            List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad);
            return View(lstReservacions);
        }

        public async Task<IActionResult> ConsultarReservaId(int id, IFormCollection frmCollection)
        {
            DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Entidad + "/ConsultarReservaId");
            return View("Reserva", dtoReservacion);
        }

        //// GET: AspNetReservacion/Create
        //public async Task<IActionResult> Create(DtoReservacion objReservacion)
        //{
        //    List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
        //    objReservacion.ListaCiudades = lstCiudad;

        //    return View(objReservacion);
        //}

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> GuardarReservacion(DtoReservacion dtoReservacion)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    dtoReservacion.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id; 

                    DtoReservacion lstReservacion = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoReservacion>(dtoReservacion, Entidad + "/GuardarReservacion");
                    
                    string Fecha = DateTime.Now.ToString("yyyy-MM-dd");

                    List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad + "/ConsultarReservaciones/Fecha/" + Fecha);
                    ViewBag.Fecha = Fecha;

                    //List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad + "/ListaReserva");
                    return View("ListaReserva", lstReservacions);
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
        public async Task<IActionResult> ActualizarReservacion([FromForm] DtoReservacion dtoReservacion)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    DtoReservacion lstReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacion>(dtoReservacion, Entidad + "/ActualizarReservacion/" + dtoReservacion.Id);

                    string Fecha = DateTime.Now.ToString("yyyy-MM-dd");

                    List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad + "/ConsultarReservaciones/Fecha/" + Fecha);
                    ViewBag.Fecha = Fecha;
                    return View("ListaReserva", lstReservacions);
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

        //// GET: AspNetReservacion/Edit/5
        //public async Task<IActionResult> Edit(int id)
        //{
        //    MEReservacion objReservacion = await ApiClientFactory.Instance.ConsultarEntidadId<MEReservacion>(id, Entidad);

        //    return View(nameof(Create), objReservacion);
        //}

        //POST: AspNetReservacion/Edit/5
        [HttpGet]
        public async Task<IActionResult> DetalleAdmision(int id, IFormCollection frmCollection)
        {
            try
            {
                DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Entidad + "/Edit");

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
                DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Entidad + "/Edit");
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

                List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad + "/ConsultarReservacionesIngreso/Fecha/" + Fecha);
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

                List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad + "/ConsultarReservacionesSalida/Fecha/" + Fecha);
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

                DtoArchivoExcel DtoArchivoExcel = await ApiClientFactory.Instance.InsertarEntidadNuevo<DtoArchivoExcel>(dtoArchivo, Entidad + "/ProcesarArchivoExcel");

                List<DtoReservacion> lstReservacions = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReservacion>(Entidad);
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
                dtoReservacionPersona.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;

                var msjReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut(dtoReservacionPersona, "Reservaciones/EliminarReservacionPersona/" + dtoReservacionPersona.Id);

                return Ok(dtoReservacionPersona);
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
                dtoReservacionPersona.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;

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
                DtoReservacion dtoReservacion = await ApiClientFactory.Instance.RetornarEntidadesId<DtoReservacion>(id, Entidad + "/DetalleReservaIngreso");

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
                dtoReservacionPersona.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;

                DtoReservacionPersona dtoReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacionPersona>(dtoReservacionPersona, Entidad + "/RegistrarIngresoPersona/" + Id);
                return Ok(dtoReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpPut]
        public async Task<IActionResult> RegistrarSalidaPersona(int Id, [FromForm] DtoReservacionPersona dtoReservacionPersona)
        {
            try
            {
                dtoReservacionPersona.Id = Id;
                dtoReservacionPersona.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;

                DtoReservacionPersona dtoReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut<DtoReservacionPersona>(dtoReservacionPersona, Entidad + "/RegistrarSalidaPersona/" + Id);
                return Ok(dtoReservacion);
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarReservacion([FromForm] DtoReservacion dtoReservacion)
        {
            try
            {
                dtoReservacion.Id = dtoReservacion.Id;
                dtoReservacion.UsuarioId = ((DtoUsuario)ViewBag.UsuarioLogin).Id;

                var msjReservacion = await ApiClientFactory.Instance.ActualizarEntidadPut(dtoReservacion, "Reservaciones/EliminarReservacion/" + dtoReservacion.Id);

                return Ok(dtoReservacion);
            }
            catch (Exception)
            {
                throw;
            }
        }
    }
}