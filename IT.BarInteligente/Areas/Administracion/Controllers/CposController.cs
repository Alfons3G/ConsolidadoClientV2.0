using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using CposCliente.Dal.BaseDatosEdm;
using CposCliente.Bll.Administracion;
using CposCliente.Model.Entidades;
using Microsoft.AspNetCore.Http;
using System.Reflection;
using Microsoft.Extensions.Options;
using CposCliente.Web.ConectorWebApi;
using CposCliente.Web.ConectorWebApi.ConectorCliente;
using CposCliente.Model.Transacciones;
using CposCliente.Web.Helpers;

namespace CposCliente.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class CposController : BaseController
    {
        private AdministrarCajas bllCaja = new AdministrarCajas();
        private AdministrarCpos bllCpos = new AdministrarCpos();
        private MEUsuario mEUsuario = new MEUsuario();

        public CposController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            Entidad = "Cpos";
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        // GET: AspNetCaja
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");

            MEMensaje<MECpos> lstCpos = await ApiClientFactory.Instance.RetornarListaEntidades<MECpos>(new MECpos() { EmpresaId = mEUsuario.EmpresaId }, Entidad);
            return View(lstCpos.DataList);
        }

        public async Task<IActionResult> Create(MECpos objCpos)
        {
            // Lista de Cajas por agencia por codigo de empresa
            // Lista de usuarios por código de empresa y perfiles
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            MEMensaje<MECpos> lstCpos = await ApiClientFactory.Instance.RetornarCrearNuevo<MECpos>(new MECpos() { EmpresaId = mEUsuario.EmpresaId, PerfilId = mEUsuario.PerfilId }, Entidad);
            try
            {
                if (!ModelState.IsValid)
                {
                    return RedirectToAction(nameof(Index));
                }
            }
            catch
            {
                ModelState.AddModelError("", "Unable to save changes. " +    "Try again, and if the problem persists " +    "see your system administrator.");
            }
            
            return View(lstCpos.Data);
        }

        // POST: AspNetCaja/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MECpos objCpos = new MECpos();
            try
            {
                objCpos = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCpos) as MECpos;
                objCpos.Estado = true;

                MEMensaje<MECpos> lstCaja = await ApiClientFactory.Instance.InsertarEntidad<MECpos>(objCpos, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // GET: AspNetCaja/Edit/5
        public async Task<IActionResult> Edit(int Id)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            MEMensaje<MECpos> objCpos = await ApiClientFactory.Instance.ConsultarEntidadId<MECpos>(new MECpos() { Id = Id, EmpresaId = mEUsuario.EmpresaId, PerfilId = mEUsuario.PerfilId }, Entidad);

            return View(nameof(Create), objCpos.Data);
        }

        // POST: AspNetCaja/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                MECpos objCpos = new MECpos();
                objCpos = await ApiClientFactory.Instance.ConsultarEntidadId<MECpos>(id, Entidad);
                objCpos = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objCpos) as MECpos;

                MEMensaje<MECpos> msjCpos = await ApiClientFactory.Instance.ActualizarEntidad<MECpos>(objCpos, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // POST: AspNetAgencia/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        {
            try
            {
                MECpos objCpos = new MECpos();
                objCpos = await ApiClientFactory.Instance.ConsultarEntidadId<MECpos>(id, Entidad);
                objCpos.Estado = false;
                MEMensaje<MECpos> msjCaja = await ApiClientFactory.Instance.EliminarEntidad<MECpos>(objCpos, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch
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
    }
}
