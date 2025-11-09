using AutoMapper;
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
using System.Threading.Tasks;

namespace CposCliente.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class AgenciaController : BaseController
    {
        private AdministrarCiudades bllCiudad = new AdministrarCiudades();        
        private AdministrarAgencias bllAgencia = new AdministrarAgencias();
        private MEUsuario mEUsuario = new MEUsuario();

        public AgenciaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
            Entidad = "Agencias";
        }
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<MEAgencia> lstAgencias = await ApiClientFactory.Instance.RetornarListaEntidades<MEAgencia>(new MEAgencia() { EmpresaId = mEUsuario.EmpresaId}, Entidad);
            return View(lstAgencias.DataList);
        }

        public async Task<IActionResult> Create(MEAgencia objAgencia)
        {           
            List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
            objAgencia.ListaCiudades = lstCiudad;

            return View(objAgencia);
        }

        // POST: AspNetAgencia/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEAgencia objAgencia = new MEAgencia();
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            try
            {
                if (ModelState.IsValid)
                {
                    objAgencia = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAgencia) as MEAgencia;
                    //objAgencia = _mapper.Map<MEAgencia>(frmCollection);
                    objAgencia.Estado = true;
                    objAgencia.EmpresaId = mEUsuario.EmpresaId;

                    MEMensaje<MEAgencia> lstAgencia = await ApiClientFactory.Instance.InsertarEntidad<MEAgencia>(objAgencia, Entidad);

                    return RedirectToAction(nameof(Index));
                } else
                    return View();
            }
            catch(Exception ex)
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

        // GET: AspNetAgencia/Edit/5
        public async Task<IActionResult> Edit(int id)
        {
            MEAgencia objAgencia = await ApiClientFactory.Instance.ConsultarEntidadId<MEAgencia>(id, Entidad);

            return View(nameof(Create), objAgencia);
        }

        // POST: AspNetAgencia/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                MEAgencia objAgencia = new MEAgencia();
                objAgencia = await ApiClientFactory.Instance.ConsultarEntidadId<MEAgencia>(id, Entidad);
                objAgencia = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objAgencia) as MEAgencia;

                MEMensaje<MEAgencia> msjAgencia = await ApiClientFactory.Instance.ActualizarEntidad<MEAgencia>(objAgencia, Entidad);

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
                MEAgencia objAgencia = new MEAgencia();
                objAgencia = await ApiClientFactory.Instance.ConsultarEntidadId<MEAgencia>(id, Entidad);
                objAgencia.Estado = false;
                MEMensaje<MEAgencia> msjAgencia = await ApiClientFactory.Instance.EliminarEntidad(objAgencia, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }
    }
}