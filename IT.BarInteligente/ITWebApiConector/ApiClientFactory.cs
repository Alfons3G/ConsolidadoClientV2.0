using System;
using System.Threading;
using IT.Web.ConectorWebApi.ConectorCliente;
using Microsoft.AspNetCore.Http;

namespace IT.Web.ConectorWebApi
{
    internal static class ApiClientFactory
    {
        private static readonly Uri apiUri;

        private static Lazy<ApiClient> restClient = new Lazy<ApiClient>(() => new ApiClient(apiUri), LazyThreadSafetyMode.ExecutionAndPublication);

        static ApiClientFactory()
        {
            apiUri = new Uri(ApplicationSettings.WebApiUrl);
        }

        public static ApiClient Instance
        {
            get
            {
                return restClient.Value;
            }
        }
    }
}
