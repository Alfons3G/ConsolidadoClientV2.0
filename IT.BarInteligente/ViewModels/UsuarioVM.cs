namespace AppLogin.ViewModels
{
    public class UsuarioVM
    {
        
        public string NombreCompleto { get; set; }

        public string Correo { get; set; }

        public string Clave { get; set; }

        public required string ConfirmarClave { get; set; }
    }
}
