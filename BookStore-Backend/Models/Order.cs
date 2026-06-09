using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BookStore_Backend.Models;

public class Order
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("orderCode")]
    public string OrderCode { get; set; } = null!;

    [BsonElement("customer")]
    public OrderCustomer Customer { get; set; } = null!;

    [BsonElement("items")]
    public List<OrderItem> Items { get; set; } = new List<OrderItem>();

    [BsonElement("totalAmount")]
    public decimal TotalAmount { get; set; }

    [BsonElement("status")]
    public string Status { get; set; } = "pending";

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("shippingAddress")]
    public ShippingAddress ShippingAddress { get; set; } = null!;

    [BsonElement("paymentMethod")]
    public string PaymentMethod { get; set; } = "COD";
}

public class OrderCustomer
{
    [BsonElement("name")]
    public string Name { get; set; } = null!;

    [BsonElement("email")]
    public string Email { get; set; } = null!;

    [BsonElement("phone")]
    public string Phone { get; set; } = null!;
}

public class OrderItem
{
    [BsonElement("title")]
    public string Title { get; set; } = null!;

    [BsonElement("quantity")]
    public int Quantity { get; set; }

    [BsonElement("unitPrice")]
    public decimal UnitPrice { get; set; }
}

public class ShippingAddress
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
