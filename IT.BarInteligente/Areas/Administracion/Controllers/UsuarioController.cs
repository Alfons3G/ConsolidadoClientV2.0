using IT.Model.Entidades;
using IT.Model.Transacciones;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;


namespace CposCliente.Web.Areas.Administracion.Controllers
{

    [Area("Administracion")]
    public class UsuarioController : BaseController
    {
        private MEUsuario mEUsuario = new MEUsuario();

        MEMensaje<MEPerfil> _msjPerfil;
        MEMensaje<MEUsuario> _msjUsuario;

        public UsuarioController(IOptions<MySettingsModel> app)
        {
            appSettings = app;
            Entidad = "Usuarios";
            ApplicationSettings.WebApiUrl = appSettings.Value.WebApiBaseUrl;
            _msjPerfil = new MEMensaje<MEPerfil>();
            _msjUsuario = new MEMensaje<MEUsuario>();
        }


        // GET: AspNetUsuario
        public async Task<IActionResult> Index()
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            //ApplicationSettings.WebToken = mEUsuario.Token;
            MEMensaje<MEUsuario> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<MEUsuario>(mEUsuario, Entidad);
            return View(lstUsuarios.DataList);
        }

        public IActionResult Login()
        {
            //List<MEUsuario> lstUsuarios = await ApiClientFactory.Instance.RetornarListaEntidades<MEUsuario>(Entidad);
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Autenticar(IFormCollection frmCollection)
        {
            MEUsuario objUsuario = new MEUsuario();
            try
            {
                if (ModelState.IsValid)
                {
                    objUsuario = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objUsuario) as MEUsuario;

                    MEMensaje<MEUsuario> objUsuarioAsp = await ApiClientFactory.Instance.AutenticarUsuario<MEUsuario>(objUsuario, Entidad);

                    if (objUsuarioAsp.Data != null)
                    {
                        objUsuario = (MEUsuario)objUsuarioAsp.Data;
                        HttpContext.Session.SetObjectAsJson("Usuario", objUsuario);
                        ViewBag.UsuarioLogin = objUsuario;
                        return View(nameof(Portada), objUsuarioAsp.Data.ListaPerfilesOpcionMenu);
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
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            MEMensaje<DtoPerfilMenuOpcion> lstPerfilOpcion = await ApiClientFactory.Instance.RetornarPerfilOpcion<DtoPerfilMenuOpcion>(new DtoPerfilMenuOpcion() { }, Entidad);

            return View(lstPerfilOpcion.DataList);
        }

        // GET: AspNetUsuario/Create
        public async Task<IActionResult> Create(MEUsuario objUsuario)
        {
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            _msjUsuario = await ApiClientFactory.Instance.RetornarCrearNuevo<MEUsuario>(new MEUsuario() { Perfil = mEUsuario.Perfil, EmpresaId = mEUsuario.EmpresaId }, Entidad);

            return View(_msjUsuario.Data);
        }

        // POST: AspNetUsuario/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(IFormCollection frmCollection)
        {
            MEUsuario objUsuario = new MEUsuario();
            try
            {
                if (ModelState.IsValid)
                {

                    objUsuario = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, objUsuario) as MEUsuario;
                    objUsuario.Estado = true;
                    MEMensaje<MEUsuario> lstPerfil = await ApiClientFactory.Instance.InsertarEntidad<MEUsuario>(objUsuario, Entidad);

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
            mEUsuario = HttpContext.Session.GetObjectFromJson<MEUsuario>("Usuario");
            // Envio datos de Usuario y Empresa del Usuario autenticado para sacar los datos en función de ese
            MEMensaje<MEUsuario> _msjUsuario = await ApiClientFactory.Instance.ConsultarEntidadId<MEUsuario>(new MEUsuario() { Id = id, Perfil = mEUsuario.Perfil, Empresa = mEUsuario.Empresa }, Entidad);

            return View(nameof(Create), _msjUsuario.Data);
        }


        // POST: AspNetUsuario/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(string id, IFormCollection frmCollection)
        {
            try
            {
                MEUsuario objTemporal = new MEUsuario();
                mEUsuario = await ApiClientFactory.Instance.ConsultarEntidadUsuarioId<MEUsuario>(id, Entidad);
                objTemporal.Clave = mEUsuario.Clave;
                mEUsuario = MetodosGenericos.CopiaColeccionAObjeto(frmCollection, mEUsuario) as MEUsuario;

                if (string.IsNullOrEmpty(mEUsuario.Clave))
                    mEUsuario.Clave = objTemporal.Clave;

                MEMensaje<MEUsuario> msjUsuario = await ApiClientFactory.Instance.ActualizarEntidad<MEUsuario>(mEUsuario, Entidad);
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
                MEUsuario objUsuario = new MEUsuario();
                objUsuario = await ApiClientFactory.Instance.ConsultarEntidadUsuarioId<MEUsuario>(id, Entidad);
                objUsuario.Estado = false;
                MEMensaje<MEUsuario> msjUsuario = await ApiClientFactory.Instance.EliminarEntidad(objUsuario, Entidad);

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