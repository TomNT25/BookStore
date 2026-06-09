using BookStore_Backend.Models;
using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public CategoriesController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet]
    public async Task<List<Category>> Get() => await _bookStoreService.GetCategoriesAsync();

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<Category>> Get(string id)
    {
        var category = await _bookStoreService.GetCategoryAsync(id);
        if (category is null) return NotFound();
        return category;
    }

    [HttpPost]
    public async Task<IActionResult> Post(Category newCategory)
    {
        await _bookStoreService.CreateCategoryAsync(newCategory);
        return CreatedAtAction(nameof(Get), new { id = newCategory.Id }, newCategory);
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, Category updatedCategory)
    {
        var category = await _bookStoreService.GetCategoryAsync(id);
        if (category is null) return NotFound();
        updatedCategory.Id = category.Id;
        await _bookStoreService.UpdateCategoryAsync(id, updatedCategory);
        return NoContent();
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var category = await _bookStoreService.GetCategoryAsync(id);
        if (category is null) return NotFound();
        await _bookStoreService.RemoveCategoryAsync(id);
        return NoContent();
    }
}
