using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BookStore_Backend.Models;

public class Publisher
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("name")]
    public string Name { get; set; } = null!;

    [BsonElement("address")]
    public string Address { get; set; } = null!;

    [BsonElement("website")]
    public string Website { get; set; } = null!;

    [BsonElement("contactEmail")]
    public string ContactEmail { get; set; } = null!;

    [BsonElement("foundedYear")]
    public int FoundedYear { get; set; }

    [BsonElement("description")]
    public string Description { get; set; } = null!;
}
