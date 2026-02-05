using ClosedXML.Excel;
using IT.BarInteligente.ITWebApiConector;
using IT.Model.Entidades;
using IT.Web.Areas.Administracion.Controllers;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.BarInteligente.Areas.Estadisticas.Controllers
{
    [Area("Estadisticas")]
    //[Authorize]
    public class ReportesController : BaseController
    {
        public ReportesController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Controlador = "Reportes";
        }


        // GET: AspNetCliente
        public async Task<IActionResult> Reservas()
        {
            //List<DtoCliente> lstClientes = await ApiClientFactory.Instance.RetornarListaEntidades<DtoCliente>(Entidad);
            return View();
        }

        [HttpGet]
        public async Task<IActionResult> ReporteReservacionPersona([FromQuery] string Fecha)
        {
            try
            {
                Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

                var dtoReservacion = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReporteReservacionPersona>(Controlador + "/ReporteReservacionPersona/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;
                return View(dtoReservacion);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }

        [HttpGet]
        public async Task<IActionResult> ExportarReservacionesExcel(string Fecha)
        {
            Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

            var dtoReservacion = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReporteReservacionPersona>(Controlador + "/ReporteReservacionPersona/Fecha/" + Fecha);

            using (var workbook = new XLWorkbook())
            {
                var worksheet = workbook.Worksheets.Add("Reservaciones");

                // Encabezados
                worksheet.Cell(1, 1).Value = "Reserva";
                worksheet.Cell(1, 2).Value = "Nombre";
                worksheet.Cell(1, 3).Value = "Apellido";
                worksheet.Cell(1, 4).Value = "Identificación";
                worksheet.Cell(1, 5).Value = "Teléfono";
                worksheet.Cell(1, 6).Value = "Rol";
                worksheet.Cell(1, 7).Value = "Email";
                worksheet.Cell(1, 8).Value = "Fecha";
                worksheet.Cell(1, 9).Value = "Integrantes";
                worksheet.Cell(1, 10).Value = "Cover";
                worksheet.Cell(1, 11).Value = "Parqueadero";

                // Estilo para encabezados
                var headerRange = worksheet.Range(1, 1, 1, 11);
                headerRange.Style.Fill.BackgroundColor = XLColor.FromHtml("#2c3e50");
                headerRange.Style.Font.FontColor = XLColor.White;
                headerRange.Style.Font.Bold = true;
                headerRange.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;

                // Datos
                int row = 2;
                foreach (var item in dtoReservacion)
                {
                    worksheet.Cell(row, 1).Value = item.ReservacionId;
                    worksheet.Cell(row, 2).Value = item.Nombre;
                    worksheet.Cell(row, 3).Value = item.Apellido;
                    worksheet.Cell(row, 4).Value = item.Identificacion;
                    worksheet.Cell(row, 5).Value = item.Telefono;
                    worksheet.Cell(row, 6).Value = item.Rol;
                    worksheet.Cell(row, 7).Value = item.Email;
                    worksheet.Cell(row, 8).Value = item.Fecha;
                    worksheet.Cell(row, 9).Value = item.TotalIntegrantes;
                    worksheet.Cell(row, 10).Value = item.Cover;
                    worksheet.Cell(row, 11).Value = item.Parqueadero;
                    row++;
                }

                // Autoajustar columnas
                worksheet.Columns().AdjustToContents();

                using (var stream = new MemoryStream())
                {
                    workbook.SaveAs(stream);
                    var content = stream.ToArray();

                    var fileName = $"Reservaciones_{DateTime.Now:yyyyMMdd_HHmmss}.xlsx";
                    return File(content,
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                        fileName);
                }
            }
        }

        [HttpGet]
        public async Task<IActionResult> ReporteConsumoCliente([FromQuery] string Fecha)
        {
            try
            {
                Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

                var dtoReporteConsumoPersona = new DtoReporteConsumoPersona()
                {
                    PersonaId = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario").PersonaId,
                    Fecha = Fecha,
                };

                var reporteCliente = await ApiClientFactory.Instance
                    .RetornarListaEntidadesPost(dtoReporteConsumoPersona, Controlador + "/ReporteConsumoCliente");

                ViewBag.Fecha = Fecha;
                return View(reporteCliente);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }

        #region Reporte Linea de tiempo
        [HttpGet]
        public async Task<IActionResult> ReporteLineaTiempoProceso([FromQuery] string Fecha)
        {
            try
            {
                Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");

                var dtoLineaTiempo = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReporteLineaTiempoProceso>(Controlador + "/ReporteLineaTiempoProceso/Fecha/" + Fecha);
                ViewBag.Fecha = Fecha;
                return View(dtoLineaTiempo);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }

        [HttpGet]
        public async Task<IActionResult> ReporteLineaTiempoProcesoDetalle([FromQuery] int IdProducto, string Fecha)
        {
            try
            {
                Fecha ??= DateTime.Now.ToString("yyyy-MM-dd");
                var DtoReporteLineaTiempoDetalle = await ApiClientFactory.Instance.RetornarListaEntidades<DtoReporteLineaTiempoDetalle>(Controlador + "/ReporteLineaTiempoProcesoDetalle/IdProducto/" + IdProducto + "/Fecha/" + Fecha);

                //return Json(DtoReporteLineaTiempoDetalle); //Para presentar en pantalla modal
                return Json(DtoReporteLineaTiempoDetalle);

            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"{ex.Message}" });
            }
        }
        #endregion Reporte Linea de tiempo
    }
}