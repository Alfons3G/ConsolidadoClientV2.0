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

namespace CposCliente.Web.Areas.Contabilidad.Controllers
{
    [Area("Contabilidad")]
    public class ConsolidacionController : Controller
    {
        private readonly IOptions<MySettingsModel> appSettings;
        private readonly string Entidad = "Consolidados";

        private MEUsuario mEUsuario = new MEUsuario();

        public ConsolidacionController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<MEConsolidacionTransaccionPago> lstTransacciones = await ApiClientFactory.Instance.RetornarListaEntidades<MEConsolidacionTransaccionPago>(new MEConsolidacionTransaccionPago() { UsuarioId = mEUsuario.Id }, Entidad);

            return View(lstTransacciones.DataList);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEConsolidacionTransaccionPago objConsolidacion = new MEConsolidacionTransaccionPago();
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            try
            {
                if (ModelState.IsValid)
                {
                    objConsolidacion.UsuarioId = mEUsuario.Id;

                    MEMensaje<MEConsolidacionTransaccionPago> lstAgencia = await ApiClientFactory.Instance.InsertarEntidad<MEConsolidacionTransaccionPago>(objConsolidacion, Entidad);

                    return RedirectToAction(nameof(Index));
                }
                else
                    return View();
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        public async Task<IActionResult> TransaccionesConsolidadas(int id)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;

            MEMensaje<METransaccion> lstTransacciones = await ApiClientFactory.Instance.ListarTransaccionesConsolidadas<METransaccion, MEConsolidacionTransaccionPago>(new MEConsolidacionTransaccionPago() { Id= id, UsuarioId = mEUsuario.Id }, Entidad);

            return View(lstTransacciones.DataList);
        }
    }
}