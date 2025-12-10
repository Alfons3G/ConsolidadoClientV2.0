namespace IT.BarInteligente.Interfaces
{
    public interface IHttpClientWrapper : IDisposable
    {
        // Métodos principales
        Task<TResponse> GetAsync<TResponse>(
            string endpoint,
            Dictionary<string, string> queryParams = null,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<TResponse> PostAsync<TRequest, TResponse>(
            string endpoint,
            TRequest content,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<TResponse> PutAsync<TRequest, TResponse>(
            string endpoint,
            TRequest content,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<TResponse> PatchAsync<TRequest, TResponse>(
            string endpoint,
            TRequest content,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<bool> DeleteAsync(
            string endpoint,
            Dictionary<string, string> queryParams = null,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<TResponse> DeleteAsync<TResponse>(
            string endpoint,
            Dictionary<string, string> queryParams = null,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        // Métodos especializados
        Task<Stream> GetStreamAsync(
            string endpoint,
            Dictionary<string, string> queryParams = null,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<byte[]> GetByteArrayAsync(
            string endpoint,
            Dictionary<string, string> queryParams = null,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<TResponse> PostFormAsync<TResponse>(
            string endpoint,
            Dictionary<string, string> formData,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        Task<TResponse> PostMultipartAsync<TResponse>(
            string endpoint,
            MultipartFormDataContent content,
            Dictionary<string, string> headers = null,
            CancellationToken cancellationToken = default);

        // Configuración
        void SetBaseAddress(string baseAddress);
        void SetDefaultHeaders(Dictionary<string, string> headers);
        void AddDefaultHeader(string key, string value);
        void SetTimeout(TimeSpan timeout);
    }

}
