using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using CposCliente.Model.Entidades;
using CposCliente.Model.Transacciones;
using CposCliente.Web.ConectorWebApi;
using CposCliente.Web.Helpers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace CposCliente.Web.Areas.Reportes.Controllers
{
    [Area("Estadisticas")]
    public class ReportesController : Controller
    {
        private readonly IOptions<MySettingsModel> appSettings;
        private readonly string Entidad = "Reportes";

        private MEUsuario mEUsuario = new MEUsuario();

        public ReportesController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<METransaccion> lstTransacciones = await ApiClientFactory.Instance.RetornarListaEntidades<METransaccion>(new METransaccion() { UsuarioId = mEUsuario.Id }, Entidad);

            return View(lstTransacciones.DataList);
        }

        public async Task<IActionResult> Aprobadas(IFormCollection frmCollection)
        {
            MEReporte objReporte = new MEReporte();
            objReporte = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objReporte) as MEReporte;

            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<METransaccion> lstTransacciones = await ApiClientFactory.Instance.ListarDatosReporte<METransaccion, MEReporte>(objReporte, Entidad);

            return View(lstTransacciones.DataList);
        }
    }
}