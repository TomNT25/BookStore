using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BookStore_Backend.Models;

public class Author
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("name")]
    public string Name { get; set; } = null!;

    [BsonElement("bio")]
    public string Bio { get; set; } = null!;

    [BsonElement("nationality")]
    public string Nationality { get; set; } = null!;

    [BsonElement("birthYear")]
    public int BirthYear { get; set; }

    [BsonElement("email")]
    public string Email { get; set; } = null!;

    [BsonElement("booksCount")]
    public int BooksCount { get; set; }
}
