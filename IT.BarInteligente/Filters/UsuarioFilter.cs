using IT.Model.Entidades;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace IT.BarInteligente.Filters
{
    public class UsuarioFilter : IActionFilter
    {
        public void OnActionExecuting(ActionExecutingContext context)
        {
            var usuario = context.HttpContext.Session.GetObjectFromJson<DtoUsuario>("Usuario");
            // Cast explícito
            if (context.Controller is Controller controller)
            {
                controller.ViewBag.UsuarioLogin = usuario;
            }
        }

        public void OnActionExecuted(ActionExecutedContext context) { }
    }
}
