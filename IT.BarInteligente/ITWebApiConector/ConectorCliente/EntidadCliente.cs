using IT.Model.Transacciones;

namespace IT.Web.ConectorWebApi.ConectorCliente
{
    public partial class ApiClient
    {
        public async Task<List<T>> RetornarListaEntidades<T>(string strEntidad) where T: new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad));
            return await GetAsync<List<T>>(requestUrl);
        }
        public async Task<List<T>> RetornarListaEntidadesId<T>(int Id, string strEntidad) where T : new()
        {
            var requestUrl = CrearPeticionUrl(strEntidad, Id.ToString());
            return await GetAsync<List<T>>(requestUrl);
        }

        public async Task<T> RetornarEntidadesId<T>(int Id, string strEntidad) where T : new()
        {
            var requestUrl = CrearPeticionUrl(strEntidad, Id.ToString());
            return await GetAsync<T>(requestUrl);
        }

        public async Task<T> RetornarListaEntidades<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            //var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/listarentidades"));
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/listarentidades"));
            var respuesta = await PostAsync<T>(requestUrl, mdlEntidad);
            return respuesta;
        }
        public async Task<T> RetornarPerfilOpcion<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/retornarperfilopcion"));
            var respuesta = await PostAsync<T>(requestUrl, mdlEntidad);
            return respuesta;
        }
        //public async Task<MEMensaje<T>> RetornarPerfilOpcion<T>(T mdlEntidad, string strEntidad, int UsuarioId) where T : new()
        //{
        //    var requestUrl = CreateRequestUri(string.Concat(strEntidad, "/retornarperfilopcion"), "UsuarioId=" + UsuarioId);
        //    var respuesta = await PostAsync<T>(requestUrl, mdlEntidad);
        //    return respuesta;
        //}
        public async Task<T> RetornarCrearNuevo<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/crearnuevo"));
            var respuesta = await PostAsync<T>(requestUrl, mdlEntidad);
            return respuesta;
        }

        public async Task<List<T>> RetornarPerfilesSistema<T>(string strEntidad, string strAccion) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/" + strAccion));
            var respuesta = await GetAsync<List<T>>(requestUrl);
            return respuesta;
        }

        public async Task<T> InsertarEntidad<T>(T mdlEntidad, string strEntidad) where T: new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/create"));
            return await PostAsync<T>(requestUrl, mdlEntidad);
        }

        public async Task<T> InsertarEntidadNuevo<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad));
            return await PostAsyncrono<T>(requestUrl, mdlEntidad);
        }

        public async Task<T> ActualizarEntidad<T>(T mdlEntidad, string strEntidad) where T: new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/edit"));
            return await PostAsync<T>(requestUrl, mdlEntidad);
        }

        public async Task<T> EliminarEntidad<T>(T mdlEntidad, string strEntidad) where T: new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/delete"));
            return await PostAsync<T>(requestUrl, mdlEntidad);
        }

        public async Task<T>  ConsultarEntidadId<T>(int id, string strEntidad) where T: new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/edit/" + id));
            return await GetAsync<T>(requestUrl);
        }

        public async Task<T> ConsultarEntidadId<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/consultarentidadid"));
            var respuesta = await PostAsync<T>(requestUrl, mdlEntidad);
            return respuesta;
        }

        public async Task<T> ConsultarEntidadUsuarioId<T>(string id, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/edit/" + id));
            return await GetAsync<T>(requestUrl);
        }
        public async Task<T> AutenticarUsuario<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/autenticar"));
            var respuesta = await PostAsync<T>(requestUrl, mdlEntidad);
            return respuesta;
        }

        public async Task<MEMensaje<T1>> ListarDatosReporte<T1, T2>(T2 mdlEntidad, string strEntidad)
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/listardatosreporte"));
            var respuesta = await PostAsync<T1, T2>(requestUrl, mdlEntidad);
            return respuesta;
        }

        public async Task<MEMensaje<T1>> ListarTransaccionesConsolidadas<T1, T2>(T2 mdlEntidad, string strEntidad)
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad + "/listartransaccionesconsolidadas"));
            var respuesta = await PostAsync<T1, T2>(requestUrl, mdlEntidad);
            return respuesta;
        }

        /// <summary>
        /// Llama get, formato Funcion/variable/valor/, usar este
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="strEntidad"></param>
        /// <returns></returns>
        public async Task<T> ConsultarEntidadId<T>(string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad));
            return await GetAsync<T>(requestUrl);
        }

        public async Task<T> ActualizarEntidadPut<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad));
            return await PutAsync<T>(requestUrl.AbsoluteUri, mdlEntidad);
        }

        public async Task<T> EliminarEntidadNuevo<T>(T mdlEntidad, string strEntidad) where T : new()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture, strEntidad));
            return await PostAsync<T>(requestUrl, mdlEntidad);
        }
    }
}
