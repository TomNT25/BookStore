using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnalysisController : ControllerBase
    {
        private readonly BookStoreService _bookStoreService;

        public AnalysisController(BookStoreService bookStoreService)
        {
            _bookStoreService = bookStoreService;
        }

        [HttpGet("segmentation")]
        public async Task<IActionResult> GetSegmentation()
        {
            var result = await _bookStoreService.GetCustomerSegmentationAsync();
            return Ok(result);
        }
    }
}
