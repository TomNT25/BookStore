using BookStore_Backend.Models;
using BookStore_Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookStore_Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly BookStoreService _bookStoreService;

    public UsersController(BookStoreService bookStoreService)
    {
        _bookStoreService = bookStoreService;
    }

    [HttpGet]
    public async Task<List<User>> Get() => await _bookStoreService.GetUsersAsync();

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<User>> Get(string id)
    {
        var user = await _bookStoreService.GetUserAsync(id);
        if (user is null) return NotFound();
        return user;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(User newUser)
    {
        var existingUser = await _bookStoreService.GetUserByUsernameAsync(newUser.Username);
        if (existingUser != null) return BadRequest(new { message = "Username already exists" });

        await _bookStoreService.CreateUserAsync(newUser);
        return CreatedAtAction(nameof(Get), new { id = newUser.Id }, newUser);
    }

    [HttpPost("login")]
    public async Task<ActionResult<User>> Login([FromBody] LoginRequest loginRequest)
    {
        var user = await _bookStoreService.AuthenticateAsync(loginRequest.Username, loginRequest.Password);
        if (user is null) return Unauthorized(new { message = "Invalid username or password" });

        return user;
    }

    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, User updatedUser)
    {
        var user = await _bookStoreService.GetUserAsync(id);
        if (user is null) return NotFound();

        updatedUser.Id = user.Id;
        await _bookStoreService.UpdateUserAsync(id, updatedUser);
        return NoContent();
    }

    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var user = await _bookStoreService.GetUserAsync(id);
        if (user is null) return NotFound();

        await _bookStoreService.RemoveUserAsync(id);
        return NoContent();
    }
}

public class LoginRequest
{
    public string Username { get; set; } = null!;
    public string Password { get; set; } = null!;
}
