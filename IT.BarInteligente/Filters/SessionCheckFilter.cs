using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace IT.BarInteligente.Filters
{
    public class SessionCheckFilter : IActionFilter
    {
        public void OnActionExecuting(ActionExecutingContext context)
        {
            var controller = context.RouteData.Values["controller"]?.ToString();
            var action = context.RouteData.Values["action"]?.ToString();

            // Excluir Login y Autenticar
            if (controller == "Usuario" && (action == "Login" || action == "Autenticar"))
                return;

            var usuario = context.HttpContext.Session.GetString("Usuario");
            if (string.IsNullOrEmpty(usuario))
            {
                context.Result = new RedirectToActionResult("Login", "Usuario", new { area = "Administracion" });
            }
        }

        public void OnActionExecuted(ActionExecutedContext context) { }
    }
}
