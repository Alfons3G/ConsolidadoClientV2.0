using CposCliente.Model.Transacciones;

namespace CposCliente.Web.ConectorWebApi.ConectorCliente
{
    public partial class ApiClient
    {
        public async Task<List<METransacciones>> RetornarTransacciones()
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "Transacciones"));
            return await GetAsync<List<METransacciones>>(requestUrl);
        }

        public async Task<MEMensaje<METransacciones>> InsertarTransaccion(METransacciones mdlTransacciones)
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "Transacciones/create"));
            return await PostAsync<METransacciones>(requestUrl, mdlTransacciones);
        }

        public async Task<MEMensaje<METransacciones>> ActualizarTransaccion(METransacciones mdlTransacciones)
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "Transacciones/edit"));
            return await PostAsync<METransacciones>(requestUrl, mdlTransacciones);
        }

        public async Task<MEMensaje<METransacciones>> EliminarTransaccion(METransacciones mdlTransacciones)
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "Transacciones/delete"));
            return await PostAsync<METransacciones>(requestUrl, mdlTransacciones);
        }

        public async Task<METransacciones> ConsultarTransaccionId(int id)
        {
            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "Transacciones/edit/" + id));
            return await GetAsync<METransacciones>(requestUrl);
        }

        public async Task<MEMensaje<T>> LeerTarjetaEnvio<T>(string strEntidad, T mdlTransaccion) where T : new()
        {
            MELecturaTarjeta meLecturaTarjeta = new MELecturaTarjeta("465465654", "4564654");

            var requestUrl = CreateRequestUri(string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "LecturaTarjeta" + "/leertarjetaenvio"));
            MEMensaje<MELecturaTarjeta> objRespuesta = await PostAsync<MELecturaTarjeta>(requestUrl, meLecturaTarjeta);

            return null;
        }
    }
}
