using BookStore_Backend.Models;
using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PublishersController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public PublishersController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet]
    public async Task<List<Publisher>> Get() => await _bookStoreService.GetPublishersAsync();

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<Publisher>> Get(string id)
    {
        var publisher = await _bookStoreService.GetPublisherAsync(id);
        if (publisher is null) return NotFound();
        return publisher;
    }

    [HttpPost]
    public async Task<IActionResult> Post(Publisher newPublisher)
    {
        await _bookStoreService.CreatePublisherAsync(newPublisher);
        return CreatedAtAction(nameof(Get), new { id = newPublisher.Id }, newPublisher);
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, Publisher updatedPublisher)
    {
        var publisher = await _bookStoreService.GetPublisherAsync(id);
        if (publisher is null) return NotFound();
        updatedPublisher.Id = publisher.Id;
        await _bookStoreService.UpdatePublisherAsync(id, updatedPublisher);
        return NoContent();
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var publisher = await _bookStoreService.GetPublisherAsync(id);
        if (publisher is null) return NotFound();
        await _bookStoreService.RemovePublisherAsync(id);
        return NoContent();
    }
}
