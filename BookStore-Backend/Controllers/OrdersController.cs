using BookStore_Backend.Models;
using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public OrdersController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet]
    public async Task<List<Order>> Get() =>
        await _bookStoreService.GetOrdersAsync();

    [HttpGet("customer/{email}")]
    public async Task<List<Order>> GetByCustomerEmail(string email)
    {
        var allOrders = await _bookStoreService.GetOrdersAsync();
        return allOrders
            .Where(o => o.Customer != null &&
                        o.Customer.Email.Equals(email, StringComparison.OrdinalIgnoreCase))
            .OrderByDescending(o => o.CreatedAt)
            .ToList();
    }

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<Order>> Get(string id)
    {
        var order = await _bookStoreService.GetOrderAsync(id);

        if (order is null)
        {
            return NotFound();
        }

        return order;
    }

    [HttpPost]
    public async Task<IActionResult> Post(Order newOrder)
    {
        newOrder.CreatedAt = DateTime.UtcNow;
        newOrder.Status = "pending";
        await _bookStoreService.CreateOrderAsync(newOrder);

        return CreatedAtAction(nameof(Get), new { id = newOrder.Id }, newOrder);
    }

    [HttpPut("{id:length(24)}/status")]
    public async Task<IActionResult> UpdateStatus(string id, [FromBody] string status)
    {
        var order = await _bookStoreService.GetOrderAsync(id);

        if (order is null) return NotFound();

        await _bookStoreService.UpdateOrderStatusAsync(id, status);

        return NoContent();
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, Order updatedOrder)
    {
        var order = await _bookStoreService.GetOrderAsync(id);
        if (order is null) return NotFound();
        
        updatedOrder.Id = order.Id;
        updatedOrder.CreatedAt = order.CreatedAt; // preserve original creation time
        await _bookStoreService.UpdateOrderAsync(id, updatedOrder);
        
        return NoContent();
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var order = await _bookStoreService.GetOrderAsync(id);
        if (order is null) return NotFound();
        
        await _bookStoreService.RemoveOrderAsync(id);
        
        return NoContent();
    }
}
