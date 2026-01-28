using IT.Model.Entidades;
using IT.Model.Transacciones;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace IT.Web.ConectorWebApi.ConectorCliente
{
    public partial class ApiClient
    {
        private readonly HttpClient _httpClient;
        private Uri BaseEndpoint { get; set; }
        private DtoUsuario mEUsuario = new DtoUsuario();

        public ApiClient(Uri baseEndpoint)
        {
            if (baseEndpoint == null)
            {
                throw new ArgumentNullException("baseEndpoint");
            }
            BaseEndpoint = baseEndpoint;
            _httpClient = new HttpClient();
        }

        private async Task<T> GetAsync<T>(Uri requestUrl)
        {
            //AddHeaders();
            var response = await _httpClient.GetAsync(requestUrl, HttpCompletionOption.ResponseHeadersRead);
            var data = await response.Content.ReadAsStringAsync();
            if (!response.IsSuccessStatusCode)
                throw new HttpRequestException($"Status {(int)response.StatusCode}: {data}");            
            return JsonConvert.DeserializeObject<T>(data);
        }

        private static JsonSerializerSettings MicrosoftDateFormatSettings
        {
            get
            {
                return new JsonSerializerSettings
                {
                    DateFormatHandling = DateFormatHandling.MicrosoftDateFormat
                };
            }
        }

        private HttpContent CreateHttpContent<T>(T content)
        {
            var json = JsonConvert.SerializeObject(content, MicrosoftDateFormatSettings);
            return new StringContent(json, Encoding.UTF8, "application/json");
        }

        private async Task<T> PostAsync<T>(Uri requestUrl, T content)
        {
            AddHeaders();
            try
            {
                var response = await _httpClient.PostAsync(requestUrl.ToString(), CreateHttpContent<T>(content));
                var data = await response.Content.ReadAsStringAsync();
                if (!response.IsSuccessStatusCode)
                    throw new HttpRequestException($"Status {(int)response.StatusCode}: {data}");
                return JsonConvert.DeserializeObject<T>(data);
            }catch(Exception ex)
            {
                throw ex;
            }
        }

        private async Task<T> PostAsyncrono<T>(Uri requestUrl, T content)
        {
            AddHeaders();
            try
            {
                var response = await _httpClient.PostAsync(requestUrl.ToString(), CreateHttpContent<T>(content));
                var data = await response.Content.ReadAsStringAsync();
                if (!response.IsSuccessStatusCode)
                    throw new HttpRequestException($"Status {(int)response.StatusCode}: {data}");
                return JsonConvert.DeserializeObject<T>(data);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private async Task<MEMensaje<T1>> PostAsync<T1, T2>(Uri requestUrl, T2 content)
        {

            var response = await _httpClient.PostAsync(requestUrl.ToString(), CreateHttpContent<T2>(content));
            response.EnsureSuccessStatusCode();
            var data = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<MEMensaje<T1>>(data);
        }

        private Uri CreateRequestUri(string relativePath, string queryString = "")
        {
            var endpoint = new Uri(BaseEndpoint, relativePath);
            var uriBuilder = new UriBuilder(endpoint);
            uriBuilder.Query = queryString;
            return uriBuilder.Uri;
        }

        private Uri CrearPeticionUrl(params string[] pathSegments)
        {
            if (pathSegments == null || pathSegments.Length == 0)
                return BaseEndpoint;

            var fullPath = string.Join("/", pathSegments.Select(s => s.Trim('/')));
            return new Uri(BaseEndpoint, fullPath);
        }
        private void AddHeaders()
        {
            //_httpClient.DefaultRequestHeaders.Remove("userIP");
            //_httpClient.DefaultRequestHeaders.Add("userIP", "192.168.1.1");

            _httpClient.DefaultRequestHeaders.Remove("Authorization");
            _httpClient.DefaultRequestHeaders.Add("Authorization", "Bearer " + ApplicationSettings.WebToken);

            //_httpClient.DefaultRequestHeaders.Authorization.Scheme.
            //Authorization: Bearer << token >>
        }


        private async Task<TResponse> PostAsync<TRequest, TResponse>(
    Uri requestUrl,
    TRequest content,
    CancellationToken cancellationToken = default)
        {
            AddHeaders();

            using var httpContent = CreateHttpContent(content);
            using var response = await _httpClient.PostAsync(
                requestUrl,
                httpContent,
                cancellationToken
            );

            var responseContent = await response.Content.ReadAsStringAsync(cancellationToken);

            if (!response.IsSuccessStatusCode)
            {
                var errorMessage = await CreateErrorMessage(response, responseContent);
                throw new HttpRequestException(
                    errorMessage,
                    null,
                    response.StatusCode
                );
            }

            return JsonConvert.DeserializeObject<TResponse>(responseContent);
        }

        private async Task<string> CreateErrorMessage(HttpResponseMessage response, string responseContent)
        {
            var statusCode = (int)response.StatusCode;
            var reasonPhrase = response.ReasonPhrase;

            try
            {
                // Intentar extraer mensaje de error estructurado
                if (!string.IsNullOrEmpty(responseContent))
                {
                    var errorObject = JsonConvert.DeserializeObject<dynamic>(responseContent);
                    if (errorObject?.message != null)
                        return $"Status {statusCode}: {errorObject.message}";

                    if (errorObject?.error != null)
                        return $"Status {statusCode}: {errorObject.error}";

                    if (errorObject?.title != null)
                        return $"Status {statusCode}: {errorObject.title}";
                }
            }
            catch
            {
                // Si falla la deserialización, usar el contenido crudo
            }

            // Limitar longitud del mensaje de error
            var truncatedContent = responseContent?.Length > 500
                ? responseContent.Substring(0, 500) + "..."
                : responseContent;

            return $"Status {statusCode} ({reasonPhrase}): {truncatedContent}";
        }

        /************************************** NUEVOS  *****************************/
        public async Task<T> PutAsync<T>(string url, T data)
        {
            var json = JsonConvert.SerializeObject(data);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PutAsync(url, content);
            response.EnsureSuccessStatusCode();

            var responseContent = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<T>(responseContent);
        }

        public async Task<bool> DeleteAsync(string url)
        {
            var response = await _httpClient.DeleteAsync(url);
            return response.IsSuccessStatusCode;
        }
    }
}


