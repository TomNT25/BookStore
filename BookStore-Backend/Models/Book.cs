using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BookStore_Backend.Models;

public class Book
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("title")]
    public string Title { get; set; } = null!;

    [BsonElement("isbn")]
    public string Isbn { get; set; } = null!;

    [BsonElement("price")]
    public decimal Price { get; set; }

    [BsonElement("stock")]
    public int Stock { get; set; }

    [BsonElement("description")]
    public string Description { get; set; } = null!;

    [BsonElement("coverImage")]
    public string CoverImage { get; set; } = null!;

    [BsonElement("publishedDate")]
    public DateTime PublishedDate { get; set; }

    [BsonElement("author")]
    public EmbeddedAuthor Author { get; set; } = null!;

    [BsonElement("category")]
    public EmbeddedCategory Category { get; set; } = null!;

    [BsonElement("publisher")]
    public EmbeddedPublisher Publisher { get; set; } = null!;

    [BsonElement("tags")]
    public List<string> Tags { get; set; } = new List<string>();

    [BsonElement("language")]
    public string Language { get; set; } = null!;

    [BsonElement("pages")]
    public int Pages { get; set; }

    [BsonElement("rating")]
    public double Rating { get; set; }

    [BsonElement("reviewCount")]
    public int ReviewCount { get; set; }
}

public class EmbeddedAuthor
{
    [BsonElement("name")]
    public string Name { get; set; } = null!;
}

public class EmbeddedCategory
{
    [BsonElement("name")]
    public string Name { get; set; } = null!;
}

public class EmbeddedPublisher
{
    [BsonElement("name")]
    public string Name { get; set; } = null!;
}
