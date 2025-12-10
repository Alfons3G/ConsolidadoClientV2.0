using IT.Model.Entidades;
using System.ComponentModel.DataAnnotations;

namespace IT.BarInteligente.Models
{
    public class UploadExcelViewModel
    {
        [Required(ErrorMessage = "Seleccione un archivo Excel")]
        [Display(Name = "Archivo Excel")]
        public required IFormFile Archivo { get; set; }
    }

    public class ResultadoExcelViewModel
    {
        public string NombreArchivo { get; set; }
        public int TotalRegistros { get; set; }
        public List<DtoPersona> Personas { get; set; } = new List<DtoPersona>();
    }
}
