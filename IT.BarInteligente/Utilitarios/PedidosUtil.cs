using static System.Runtime.InteropServices.JavaScript.JSType;

namespace IT.BarInteligente.Utilitarios
{
    public static class PedidosUtil
    {
        public static string Status { get; set; } = "preparing";

        public static string GetStatusColor(string status)
        {
            return status switch
            {
                "preparing" => "#f44336",
                "ready" => "#2e7d32",
                "delayed" => "red",
                _ => "gray"
            };
        }

        public static string GetStatusText(string status)
        {
            return status switch
            {
                "preparing" => "En Proceso",
                "ready" => "Listo",
                "delayed" => "Retrasado",
                _ => "Desconocido"
            };
        }

        public static int GetProgressWidth(string status)
        {
            return status switch
            {
                "preparing" => 50,
                "ready" => 100,
                "delayed" => 0,
                _ => 0
            };
        }

    }
}

