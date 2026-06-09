using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BookStore_Backend.Models;

public class Category
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("name")]
    public string Name { get; set; } = null!;

    [BsonElement("slug")]
    public string Slug { get; set; } = null!;

    [BsonElement("description")]
    public string Description { get; set; } = null!;

    [BsonElement("parentCategory")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? ParentCategory { get; set; }

    [BsonElement("icon")]
    public string Icon { get; set; } = null!;
}
