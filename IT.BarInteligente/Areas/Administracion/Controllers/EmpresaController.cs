using CposCliente.Bll.Administracion;
using CposCliente.Model.Entidades;
using CposCliente.Model.Transacciones;
using CposCliente.Web.ConectorWebApi;
using CposCliente.Web.ConectorWebApi.ConectorCliente;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Reflection;
using System.Threading.Tasks;

namespace CposCliente.Web.Areas.Administracion.Controllers
{
    [Area("Administracion")]
    public class EmpresaController : BaseController
    {
        private AdministrarCiudades bllCiudad = new AdministrarCiudades();        
        private AdministrarEmpresas bllEmpresa = new AdministrarEmpresas();


        public EmpresaController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
           
            Entidad = "Empresas";
        }


        // GET: AspNetEmpresa
        public async Task<IActionResult> Index()
        {
            List<MEEmpresa> lstEmpresas = await ApiClientFactory.Instance.RetornarListaEntidades<MEEmpresa>(Entidad);
            return View(lstEmpresas);
        }



        // GET: AspNetEmpresa/Create
        public async Task<IActionResult> Create(MEEmpresa objEmpresa)
        {
            List<MECiudad> lstCiudad = await ApiClientFactory.Instance.RetornarListaEntidades<MECiudad>("Ciudades");
            objEmpresa.ListaCiudades = lstCiudad;

            return View(objEmpresa);
        }


        // POST: AspNetEmpresa/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEEmpresa objEmpresa = new MEEmpresa();
            try
            {
                if (ModelState.IsValid)
                {
                    objEmpresa = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objEmpresa) as MEEmpresa;
                    objEmpresa.Estado = true;
                    MEMensaje<MEEmpresa> lstEmpresa = await ApiClientFactory.Instance.InsertarEntidad<MEEmpresa>(objEmpresa, Entidad);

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

        // GET: AspNetEmpresa/Edit/5
        public async Task<IActionResult> Edit(int id)
        {
            MEEmpresa objEmpresa = await ApiClientFactory.Instance.ConsultarEntidadId<MEEmpresa>(id, Entidad);

            return View(nameof(Create), objEmpresa);
        }

        // POST: AspNetEmpresa/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, IFormCollection frmCollection)
        {
            try
            {
                MEEmpresa objEmpresa = new MEEmpresa();
                objEmpresa = await ApiClientFactory.Instance.ConsultarEntidadId<MEEmpresa>(id, Entidad);
                objEmpresa = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objEmpresa) as MEEmpresa;

                MEMensaje<MEEmpresa> msjEmpresa = await ApiClientFactory.Instance.ActualizarEntidad<MEEmpresa>(objEmpresa, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        // POST: AspNetEmpresa/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(int id, IFormCollection frmCollection)
        {
            try
            {
                MEEmpresa objEmpresa = new MEEmpresa();
                objEmpresa = await ApiClientFactory.Instance.ConsultarEntidadId<MEEmpresa>(id, Entidad);
                objEmpresa.Estado = false;
                MEMensaje<MEEmpresa> msjEmpresa = await ApiClientFactory.Instance.EliminarEntidad(objEmpresa, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }
    }
}