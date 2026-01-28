using AppLogin.Models;
using IT.BarInteligente.Areas.Operacion.Controllers;
using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;


namespace IT.Web.Areas.Administracion.Controllers
{

    [Area("Administracion")]
    public class UsuarioController : BaseController
    {
        private readonly ILogger<UsuarioController> _logger;

        private DtoUsuario mEUsuario = new DtoUsuario();

        MEMensaje<MEPerfil> _msjPerfil;
        MEMensaje<DtoUsuario> _msjUsuario;

        public UsuarioController(IOptions<MySettingsModel> app, ILogger<UsuarioController> logger)
        {
            appSettings = app;
            Entidad = "Usuarios";
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
            _msjPerfil = new MEMensaje<MEPerfil>();
            _msjUsuario = new MEMensaje<DtoUsuario>();
            _logger = logger;
        }


        // GET: AspNetUsuario
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            //ApplicationSettings.WebToken = mEUsuario.Token;
            DtoUsuario lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidadesPost<DtoUsuario>(mEUsuario, Entidad);
            return View(lstUsuarios);
        }

        public IActionResult Login()
        {
            //List<DtoUsuario> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<DtoUsuario>(Entidad);
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Autenticar(DtoUsuario objUsuario)
        {
            //DtoUsuario? objUsuario = new();
            try
            {
                if (ModelState.IsValid)
                {
                    _logger.LogInformation("Consultando datos usuario");
                    //objUsuario.Clave = "12345";
                    _logger.LogInformation("Usuario a Consultar: {@DtoUsuario}", objUsuario);
                    DtoUsuario dtoUsuario = await ApiClientFactory.Instance.AutenticarUsuario<DtoUsuario>(objUsuario, Entidad);                    
                    _logger.LogInformation("Usuario Consultado: {@DtoUsuario}", dtoUsuario);

                    if (dtoUsuario != null)
                    {
                        HttpContext.Session.SetObjectAsJson("Usuario", dtoUsuario);
                        ViewBag.UsuarioLogin = objUsuario;
                        // return await Portada(objUsuario.Perfil.Nombre, objUsuario.Id);
                        return View(nameof(Portada), dtoUsuario);
                    }
                    else
                    {
                        ModelState.AddModelError(string.Empty, "Invalid login attempt.");
                        return View(nameof(Login));
                    }
                }
                else
                    return View(nameof(Login));
            }
            catch (Exception ex)
            {
                ViewBag.error = ex.Message;
                return View(nameof(Login), ViewBag);
            }
        }

        [HttpPost]
        public async Task<IActionResult> Portada()
        {

            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            DtoPerfilMenuOpcion lstPerfilOpcion = await ApiClientFactory.Instance.RetornarPerfilOpcion<DtoPerfilMenuOpcion>(new DtoPerfilMenuOpcion() { }, Entidad);

           // return View(lstPerfilOpcion.DataList);

            //MEMensaje<DtoPerfilMenuOpcion> lstPerfilOpcion = await ApiClientFactory.Instance.RetornarPerfilOpcion<DtoPerfilMenuOpcion>(new DtoPerfilMenuOpcion() { }, "Sistema", UsuarioId);

            //switch (PerfilNombre)
            //{
            //    case "SEGURIDAD":
            //        //mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            //        //MEMensaje<DtoPerfilMenuOpcion> lstPerfilOpcion = await ApiClientFactory.Instance.RetornarPerfilOpcion<DtoPerfilMenuOpcion>(new DtoPerfilMenuOpcion() { }, Entidad);

            //        return RedirectToAction("Index", "Reservacion", lstPerfilOpcion.DataList);


            //    //case "AMINISTRADOR":
            //    //case "SEGURIDAD":
            //    //case "SEGURIDAD":

            //    default:
            //        return View(lstPerfilOpcion.DataList);


            //}

            return View(lstPerfilOpcion);

        }

        // GET: AspNetUsuario/Create
        public async Task<IActionResult> Create(DtoUsuario objUsuario)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
           // _msjUsuario = await ApiClientFactory.Instance.RetornarCrearNuevo<DtoUsuario>(new DtoUsuario() { Perfil = mEUsuario.Perfil, EmpresaId = mEUsuario.EmpresaId }, Entidad);

            return View(_msjUsuario.Data);
        }

        // POST: AspNetUsuario/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            DtoUsuario objUsuario = new DtoUsuario();
            try
            {
                if (ModelState.IsValid)
                {

                    objUsuario = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objUsuario) as DtoUsuario;
                    objUsuario.Estado = 1;
                    DtoUsuario lstPerfil = await ApiClientFactory.Instance.InsertarEntidad<DtoUsuario>(objUsuario, Entidad);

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

        // GET: AspNetUsuario/Edit/5
        public async Task<IActionResult> Edit(int id)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            // Envio datos de Usuario y Empresa del Usuario autenticado para sacar los datos en función de ese
            //MEMensaje<DtoUsuario> _msjUsuario = await ApiClientFactory.Instance.ConsultarEntidadId<DtoUsuario>(new DtoUsuario() { Id = id, Perfil = mEUsuario.Perfil, Empresa = mEUsuario.Empresa }, Entidad);

            return View(nameof(Create), _msjUsuario.Data);
        }


        // POST: AspNetUsuario/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(string id, IFormCollection frmCollection)
        {
            try
            {
                DtoUsuario objTemporal = new DtoUsuario();
                mEUsuario = await ApiClientFactory.Instance.ConsultarEntidadUsuarioId<DtoUsuario>(id, Entidad);
                objTemporal.Clave = mEUsuario.Clave;
                mEUsuario = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, mEUsuario) as DtoUsuario;

                if (string.IsNullOrEmpty(mEUsuario.Clave))
                    mEUsuario.Clave = objTemporal.Clave;

                DtoUsuario msjUsuario = await ApiClientFactory.Instance.ActualizarEntidad<DtoUsuario>(mEUsuario, Entidad);
                return RedirectToAction(nameof(Index));
            }
            catch (Exception ex)
            {
                return View(nameof(Create));
            }
        }

        // POST: AspNetUsuario/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(string id, IFormCollection frmCollection)
        {
            try
            {
                DtoUsuario objUsuario = new DtoUsuario();
                objUsuario = await ApiClientFactory.Instance.ConsultarEntidadUsuarioId<DtoUsuario>(id, Entidad);
                objUsuario.Estado = 1;
                DtoUsuario msjUsuario = await ApiClientFactory.Instance.EliminarEntidad(objUsuario, Entidad);

                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }

        public IActionResult Salir(int id)
        {
            HttpContext.Session.Clear();

            return LocalRedirect("~/");

        }

        // private helper methods

        private static void CreatePasswordHash(string password, out byte[] passwordHash, out byte[] passwordSalt)
        {
            if (password == null) throw new ArgumentNullException("password");
            if (string.IsNullOrWhiteSpace(password)) throw new ArgumentException("Value cannot be empty or whitespace only string.", "password");

            using (var hmac = new System.Security.Cryptography.HMACSHA512())
            {
                passwordSalt = hmac.Key;
                passwordHash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password));
            }
        }

        private static bool VerifyPasswordHash(string password, byte[] storedHash, byte[] storedSalt)
        {
            if (password == null) throw new ArgumentNullException("password");
            if (string.IsNullOrWhiteSpace(password)) throw new ArgumentException("Value cannot be empty or whitespace only string.", "password");
            if (storedHash.Length != 64) throw new ArgumentException("Invalid length of password hash (64 bytes expected).", "passwordHash");
            if (storedSalt.Length != 128) throw new ArgumentException("Invalid length of password salt (128 bytes expected).", "passwordHash");

            using (var hmac = new System.Security.Cryptography.HMACSHA512(storedSalt))
            {
                var computedHash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password));
                for (int i = 0; i < computedHash.Length; i++)
                {
                    if (computedHash[i] != storedHash[i]) return false;
                }
            }

            return true;
        }

    }
}