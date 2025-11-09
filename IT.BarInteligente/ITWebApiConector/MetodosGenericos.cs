using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Threading.Tasks;

namespace IT.Web.ConectorWebApi
{
    public static class MetodosGenericos
    {

        public static object CopiaColeccionAObjeto(IFormCollection frmCollection, object objDestino)
        {
            try
            {

                List<PropertyInfo> proDestino = new List<PropertyInfo>(objDestino.GetType().GetProperties());

                foreach (var item in frmCollection.Keys)
                {
                    PropertyInfo pdestino = proDestino.Find(x => x.Name.ToUpper().Equals(item.ToUpper()));

                    if (pdestino != null)
                    {
                        switch (pdestino.PropertyType.Name)
                        {
                            case "String":
                                pdestino.SetValue(objDestino, frmCollection[item].ToString(), null);
                                break;
                            case "Nullable`1":
                            case "Int32":
                                pdestino.SetValue(objDestino, Convert.ToInt32(frmCollection[item].ToString()), null);
                                break;

                        }
                    }
                }
                return objDestino;
            }
            catch (Exception ex)
            {
                //ClsVisorEventos.LogEvent(ex);
                return null;
            }
        }
    }
}
