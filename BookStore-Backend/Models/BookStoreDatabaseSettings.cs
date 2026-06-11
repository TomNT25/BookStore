namespace BookStore_Backend.Models;

public class BookStoreDatabaseSettings
{
    public string ConnectionString { get; set; } = null!;
    public string DatabaseName { get; set; } = null!;
    public string BooksCollectionName { get; set; } = null!;
    public string AuthorsCollectionName { get; set; } = null!;
    public string CategoriesCollectionName { get; set; } = null!;
    public string PublishersCollectionName { get; set; } = null!;
    public string CustomersCollectionName { get; set; } = null!;
    public string OrdersCollectionName { get; set; } = null!;
    public string UsersCollectionName { get; set; } = null!;
}
