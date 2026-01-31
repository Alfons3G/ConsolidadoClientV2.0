using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace IT.Web.Areas.Administracion.Controllers
{
    public class BaseController : Controller
    {
        public IOptions<MySettingsModel> appSettings;
        public string Controlador;
    }
}