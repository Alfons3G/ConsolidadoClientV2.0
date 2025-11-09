using CposCliente.Bll.Administracion;
using CposCliente.Model.Entidades;
using CposCliente.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CposCliente.Web.Areas.Administracion.Controllers
{

    [Area("Administracion")]
    public class PerfilController : BaseController
    {
        private AdministrarPerfiles bllPerfil = new AdministrarPerfiles();

        public PerfilController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            Entidad = "Perfil";
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
        }

        // GET: AspNetPerfil
        public async Task<IActionResult> Index()
        {
            List<MEPerfil> lstPerfil = await ApiClientFactory.Instance.RetornarListaEntidades<MEPerfil>(Entidad);
            return View(lstPerfil);
        }



    }
}
