using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace IT.BarInteligente.Areas.Operacion.Controllers
{
        public class IndexModel : PageModel
        {
            private readonly ILogger<IndexModel> _logger;

            public IndexModel(ILogger<IndexModel> logger)
            {
                _logger = logger;
            Images = new List<Image>();
            AllImages = new List<Image>();

        }

            public List<Image> Images { get; set; } = new List<Image>();
            public List<Image> AllImages { get; set; } = new List<Image>();
            public int CurrentPage { get; set; } = 1;
            public int PageSize { get; set; } = 12;
            public int TotalPages { get; set; }

            public void OnGet(int page = 1)
            {
                // Inicializar datos de ejemplo
                InitializeImages();

                CurrentPage = page;
                var skip = (page - 1) * PageSize;

                Images = AllImages.Skip(skip).Take(PageSize).ToList();
                TotalPages = (int)Math.Ceiling(AllImages.Count / (double)PageSize);
            }

            public IActionResult OnGetSubImages(int mainImageId)
            {
                // Simular imágenes relacionadas
                var relatedImages = AllImages
                    .Where(x => x.Category == AllImages.First(i => i.Id == mainImageId).Category)
                    .Where(x => x.Id != mainImageId)
                    .Take(6)
                    .ToList();

                return Partial("_SubImagesPartial", relatedImages);
            }

            private void InitializeImages()
            {
                if (AllImages.Any()) return;

                var images = new List<Image>();
                var categories = new[] { "nature", "city", "animals" };
                var titles = new Dictionary<string, string[]>
                {
                    ["nature"] = new[] { "Montañas", "Bosque", "Lago", "Playa", "Cascada", "Atardecer" },
                    ["city"] = new[] { "Rascacielos", "Calle Principal", "Parque Urbano", "Plaza", "Mercado", "Estación" },
                    ["animals"] = new[] { "León", "Elefante", "Águila", "Delfín", "Tigre", "Panda" }
                };

                var descriptions = new Dictionary<string, string>
                {
                    ["nature"] = "Hermoso paisaje natural",
                    ["city"] = "Vista urbana impresionante",
                    ["animals"] = "Increíble vida salvaje"
                };

                int id = 1;
                foreach (var category in categories)
                {
                    foreach (var title in titles[category])
                    {
                        for (int i = 1; i <= 8; i++)
                        {
                            images.Add(new Image
                            {
                                Id = id++,
                                Title = $"{title} {i}",
                                Description = descriptions[category],
                                Url = $"https://picsum.photos/400/300?random={id}",
                                Category = category
                            });
                        }
                    }
                }

                AllImages = images.OrderBy(x => x.Id).ToList();
            }
        }

        public class Image
        {
            public int Id { get; set; }
            public string Title { get; set; } = string.Empty;
            public string Description { get; set; } = string.Empty;
            public string Url { get; set; } = string.Empty;
            public string Category { get; set; } = string.Empty;
        }
    }