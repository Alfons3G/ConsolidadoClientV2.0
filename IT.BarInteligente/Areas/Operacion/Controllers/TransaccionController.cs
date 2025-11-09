using CposCliente.Bll.Administracion;
using CposCliente.Model.Entidades;
using CposCliente.Model.Transacciones;
using CposCliente.Web.ConectorWebApi;
using CposCliente.Web.Helpers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Reflection;
using System.Threading.Tasks;

namespace CposCliente.Web.Areas.Administracion.Operacion
{
    [Area("Operacion")]
    public class TransaccionController : Controller
    {
        private readonly IOptions<MySettingsModel> appSettings;
        private readonly string Entidad = "Transaccion";

        private MEUsuario mEUsuario = new MEUsuario();

        public TransaccionController(IOptions<MySettingsModel> app)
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

        public IActionResult Reporte()
        {
            return View();
        }

        public async Task<IActionResult> Autorizacion()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<METransaccion> lstTransacciones = await ApiClientFactory.Instance.RetornarListaEntidades<METransaccion>(new METransaccion() { UsuarioId = mEUsuario.Id }, Entidad);

            return View(lstTransacciones.DataList);
        }

        //// POST: AspNetTransaccion/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEAutorizacion objAutorizacion = new MEAutorizacion();
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            try
            {
                if (ModelState.IsValid)
                {
                    objAutorizacion = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAutorizacion) as MEAutorizacion;
                    //objAgencia = _mapper.Map<MEAgencia>(frmCollection);

                    MEMensaje<MEAutorizacion> lstAgencia = await ApiClientFactory.Instance.InsertarEntidad<MEAutorizacion>(objAutorizacion, Entidad);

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

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Cancelar(IFormCollection frmCollection)
        {
            return RedirectToAction(nameof(Index));
        }

        //// GET: AspNetTransaccion/Edit/5
        public async Task<IActionResult> Edit(int Id)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            MEMensaje<METransaccion> objTransaccion = await ApiClientFactory.Instance.ConsultarEntidadId<METransaccion>(new METransaccion() { Id = Id }, Entidad);

            return View("Create", objTransaccion.Data);
        }

    }
}