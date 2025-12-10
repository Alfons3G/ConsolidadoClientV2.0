using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace IT.Web.ConectorWebApi
{
    public class MySettingsModel
    {
        public required string WebApiBaseUrl { get; set; }
        public required string BaseUrl { get; set; }
    }
}
