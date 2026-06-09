using BookStore_Backend.Models;
using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public CustomersController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet]
    public async Task<List<Customer>> Get() => await _bookStoreService.GetCustomersAsync();

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<Customer>> Get(string id)
    {
        var customer = await _bookStoreService.GetCustomerAsync(id);
        if (customer is null) return NotFound();
        return customer;
    }

    [HttpPost]
    public async Task<IActionResult> Post(Customer newCustomer)
    {
        newCustomer.CreatedAt = DateTime.UtcNow;
        await _bookStoreService.CreateCustomerAsync(newCustomer);
        return CreatedAtAction(nameof(Get), new { id = newCustomer.Id }, newCustomer);
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, Customer updatedCustomer)
    {
        var customer = await _bookStoreService.GetCustomerAsync(id);
        if (customer is null) return NotFound();
        updatedCustomer.Id = customer.Id;
        updatedCustomer.CreatedAt = customer.CreatedAt; // Preserve creation date
        await _bookStoreService.UpdateCustomerAsync(id, updatedCustomer);
        return NoContent();
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var customer = await _bookStoreService.GetCustomerAsync(id);
        if (customer is null) return NotFound();
        await _bookStoreService.RemoveCustomerAsync(id);
        return NoContent();
    }
}
