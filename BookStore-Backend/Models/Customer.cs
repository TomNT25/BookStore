using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BookStore_Backend.Models;

public class Customer
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("name")]
    public string Name { get; set; } = null!;

    [BsonElement("email")]
    public string Email { get; set; } = null!;

    [BsonElement("phone")]
    public string Phone { get; set; } = null!;

    [BsonElement("address")]
    public CustomerAddress Address { get; set; } = null!;

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("loyaltyPoints")]
    public int LoyaltyPoints { get; set; }

    [BsonElement("totalOrders")]
    public int TotalOrders { get; set; }

    [BsonElement("userId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? UserId { get; set; }
}

public class CustomerAddress
{
    [BsonElement("street")]
    public string Street { get; set; } = null!;

    [BsonElement("ward")]
    public string Ward { get; set; } = null!;

    [BsonElement("district")]
    public string District { get; set; } = null!;

    [BsonElement("city")]
    public string City { get; set; } = null!;
}
