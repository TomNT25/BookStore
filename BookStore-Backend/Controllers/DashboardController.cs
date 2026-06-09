using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public DashboardController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        var stats = await _bookStoreService.GetDashboardStatsAsync();
        return Ok(stats);
    }
}
