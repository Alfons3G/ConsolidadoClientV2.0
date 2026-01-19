using AppLogin.Areas.Administracion.Data;
using AppLogin.Areas.Administracion.Models;
using AppLogin.Data;
using IT.BarInteligente.Filters;
using IT.BarInteligente.Middleware;
using IT.Web.ConectorWebApi;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

using NLog;
using NLog.Web;

var logger = LogManager.Setup().LoadConfigurationFromFile("nlog.config").GetCurrentClassLogger();

try
{
    //logger.Info("Iniciando aplicación Bar Restaurant...");

    var builder = WebApplication.CreateBuilder(args);

    // Integrar NLog con ASP.NET Core
    builder.Logging.ClearProviders();
    builder.Logging.SetMinimumLevel(Microsoft.Extensions.Logging.LogLevel.Trace);
    builder.Host.UseNLog();

    // Add services to the container.
    builder.Services.AddControllersWithViews();

    builder.Services.AddDbContext<AppDBContext>(options =>
    {
        options.UseSqlServer(builder.Configuration.GetConnectionString("CadenaSQL"));
    });

    builder.Services.AddDbContext<ApplicationDbContext>(options =>
    {
        options.UseSqlServer(builder.Configuration.GetConnectionString("CadenaSQL"));
    });

    builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
        .AddCookie(options =>
        {
            options.LoginPath = "/Administracion/Usuario/Login";
            options.ExpireTimeSpan = TimeSpan.FromMinutes(20);
            options.SlidingExpiration = true; // Renueva si hay actividad
        });

    builder.Services.Configure<MySettingsModel>(builder.Configuration.GetSection("MySettings"));
    //builder.Services.Configure<AppSettings>(builder.Configuration.GetSection("AppSettings"));


    // Configuración de Identity
    builder.Services.AddIdentity<ApplicationUser, IdentityRole>(options =>
    {
        options.SignIn.RequireConfirmedAccount = false;
        options.Password.RequireDigit = true;
        options.Password.RequireLowercase = true;
        options.Password.RequireNonAlphanumeric = false; // Cambiado a false para facilitar testing
        options.Password.RequireUppercase = true;
        options.Password.RequiredLength = 6;
        options.Password.RequiredUniqueChars = 1;
    })
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddDefaultTokenProviders();

    builder.Services.AddDistributedMemoryCache();

    builder.Services.AddSession(options =>
    {
        options.IdleTimeout = TimeSpan.FromMinutes(20);
        options.Cookie.HttpOnly = true;
        options.Cookie.IsEssential = true;
    });

    // Para poder inyectar IOptions<AppSettings>
    builder.Services.AddScoped(provider =>
        provider.GetRequiredService<IOptions<MySettingsModel>>().Value);

    builder.Services.AddControllersWithViews(options =>
    {
        options.Filters.Add<UsuarioFilter>();
    });

    var app = builder.Build();

    // Configure the HTTP request pipeline.
    if (!app.Environment.IsDevelopment())
    {
        app.UseExceptionHandler("/Home/error");
    }

    app.UseMiddleware<ErrorHandlingMiddleware>();

    app.UseStaticFiles();

    app.UseRouting();

    // Registrar el middleware de sesión antes de usar HttpContext.Session
    app.UseSession();

    app.UseAuthentication();
    app.UseAuthorization();

    app.MapControllerRoute(
        name: "areas",
        pattern: "{area:exists}/{controller=Home}/{action=Index}/{id?}"
        );

    app.MapControllerRoute(
        name: "default",
        pattern: "{controller=Acceso}/{action=Login}/{id?}");

    app.Run();

}
catch (Exception ex)
{
    logger.Error(ex, "Error al iniciar la aplicación");
    throw;
}
finally
{
    LogManager.Shutdown();
}