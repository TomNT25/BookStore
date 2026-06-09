using BookStore_Backend.Models;
using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthorsController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public AuthorsController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet]
    public async Task<List<Author>> Get() => await _bookStoreService.GetAuthorsAsync();

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<Author>> Get(string id)
    {
        var author = await _bookStoreService.GetAuthorAsync(id);
        if (author is null) return NotFound();
        return author;
    }

    [HttpPost]
    public async Task<IActionResult> Post(Author newAuthor)
    {
        await _bookStoreService.CreateAuthorAsync(newAuthor);
        return CreatedAtAction(nameof(Get), new { id = newAuthor.Id }, newAuthor);
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, Author updatedAuthor)
    {
        var author = await _bookStoreService.GetAuthorAsync(id);
        if (author is null) return NotFound();
        updatedAuthor.Id = author.Id;
        await _bookStoreService.UpdateAuthorAsync(id, updatedAuthor);
        return NoContent();
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var author = await _bookStoreService.GetAuthorAsync(id);
        if (author is null) return NotFound();
        await _bookStoreService.RemoveAuthorAsync(id);
        return NoContent();
    }
}
