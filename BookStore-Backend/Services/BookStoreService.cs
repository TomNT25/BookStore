using BookStore_Backend.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace BookStore_Backend.Services;

public class BookStoreService
{
    private readonly IMongoCollection<Book> _booksCollection;
    private readonly IMongoCollection<Author> _authorsCollection;
    private readonly IMongoCollection<Category> _categoriesCollection;
    private readonly IMongoCollection<Customer> _customersCollection;
    private readonly IMongoCollection<Order> _ordersCollection;
    private readonly IMongoCollection<Publisher> _publishersCollection;
    private readonly IMongoCollection<User> _usersCollection;

    public BookStoreService(IOptions<BookStoreDatabaseSettings> bookStoreDatabaseSettings)
    {
        var mongoClient = new MongoClient(bookStoreDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(bookStoreDatabaseSettings.Value.DatabaseName);

        _booksCollection = mongoDatabase.GetCollection<Book>(bookStoreDatabaseSettings.Value.BooksCollectionName);
        _authorsCollection = mongoDatabase.GetCollection<Author>(bookStoreDatabaseSettings.Value.AuthorsCollectionName);
        _categoriesCollection = mongoDatabase.GetCollection<Category>(bookStoreDatabaseSettings.Value.CategoriesCollectionName);
        _customersCollection = mongoDatabase.GetCollection<Customer>(bookStoreDatabaseSettings.Value.CustomersCollectionName);
        _ordersCollection = mongoDatabase.GetCollection<Order>(bookStoreDatabaseSettings.Value.OrdersCollectionName);
        _publishersCollection = mongoDatabase.GetCollection<Publisher>(bookStoreDatabaseSettings.Value.PublishersCollectionName);
        _usersCollection = mongoDatabase.GetCollection<User>(bookStoreDatabaseSettings.Value.UsersCollectionName);
    }

    // --- BOOKS ---
    public async Task<List<Book>> GetBooksAsync() => await _booksCollection.Find(_ => true).ToListAsync();
    public async Task<Book?> GetBookAsync(string id) => await _booksCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateBookAsync(Book newBook) => await _booksCollection.InsertOneAsync(newBook);
    public async Task UpdateBookAsync(string id, Book updatedBook) => await _booksCollection.ReplaceOneAsync(x => x.Id == id, updatedBook);
    public async Task RemoveBookAsync(string id) => await _booksCollection.DeleteOneAsync(x => x.Id == id);

    // --- AUTHORS ---
    public async Task<List<Author>> GetAuthorsAsync() => await _authorsCollection.Find(_ => true).ToListAsync();
    public async Task<Author?> GetAuthorAsync(string id) => await _authorsCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAuthorAsync(Author newAuthor) => await _authorsCollection.InsertOneAsync(newAuthor);
    public async Task UpdateAuthorAsync(string id, Author updatedAuthor) => await _authorsCollection.ReplaceOneAsync(x => x.Id == id, updatedAuthor);
    public async Task RemoveAuthorAsync(string id) => await _authorsCollection.DeleteOneAsync(x => x.Id == id);
    
    // --- CATEGORIES ---
    public async Task<List<Category>> GetCategoriesAsync() => await _categoriesCollection.Find(_ => true).ToListAsync();
    public async Task<Category?> GetCategoryAsync(string id) => await _categoriesCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateCategoryAsync(Category newCategory) => await _categoriesCollection.InsertOneAsync(newCategory);
    public async Task UpdateCategoryAsync(string id, Category updatedCategory) => await _categoriesCollection.ReplaceOneAsync(x => x.Id == id, updatedCategory);
    public async Task RemoveCategoryAsync(string id) => await _categoriesCollection.DeleteOneAsync(x => x.Id == id);
    
    // --- PUBLISHERS ---
    public async Task<List<Publisher>> GetPublishersAsync() => await _publishersCollection.Find(_ => true).ToListAsync();
    public async Task<Publisher?> GetPublisherAsync(string id) => await _publishersCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreatePublisherAsync(Publisher newPublisher) => await _publishersCollection.InsertOneAsync(newPublisher);
    public async Task UpdatePublisherAsync(string id, Publisher updatedPublisher) => await _publishersCollection.ReplaceOneAsync(x => x.Id == id, updatedPublisher);
    public async Task RemovePublisherAsync(string id) => await _publishersCollection.DeleteOneAsync(x => x.Id == id);

    // --- CUSTOMERS ---
    public async Task<List<Customer>> GetCustomersAsync() => await _customersCollection.Find(_ => true).ToListAsync();
    public async Task<Customer?> GetCustomerAsync(string id) => await _customersCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateCustomerAsync(Customer newCustomer) => await _customersCollection.InsertOneAsync(newCustomer);
    public async Task UpdateCustomerAsync(string id, Customer updatedCustomer) => await _customersCollection.ReplaceOneAsync(x => x.Id == id, updatedCustomer);
    public async Task RemoveCustomerAsync(string id) => await _customersCollection.DeleteOneAsync(x => x.Id == id);
    
    // --- ORDERS ---
    public async Task<List<Order>> GetOrdersAsync() => await _ordersCollection.Find(_ => true).SortByDescending(o => o.CreatedAt).ToListAsync();
    public async Task<Order?> GetOrderAsync(string id) => await _ordersCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateOrderAsync(Order newOrder) => await _ordersCollection.InsertOneAsync(newOrder);
    public async Task UpdateOrderAsync(string id, Order updatedOrder) => await _ordersCollection.ReplaceOneAsync(x => x.Id == id, updatedOrder);
    public async Task RemoveOrderAsync(string id) => await _ordersCollection.DeleteOneAsync(x => x.Id == id);
    public async Task UpdateOrderStatusAsync(string id, string status) 
    {
        var update = Builders<Order>.Update.Set(o => o.Status, status);
        await _ordersCollection.UpdateOneAsync(o => o.Id == id, update);
    }

    // --- DASHBOARD STATS ---
    public async Task<object> GetDashboardStatsAsync()
    {
        var totalBooks = await _booksCollection.CountDocumentsAsync(_ => true);
        var totalOrders = await _ordersCollection.CountDocumentsAsync(_ => true);
        var totalCustomers = await _customersCollection.CountDocumentsAsync(_ => true);
        
        var orders = await _ordersCollection.Find(_ => true).ToListAsync();
        var totalRevenue = orders.Where(o => o.Status != "cancelled").Sum(o => o.TotalAmount);

        return new {
            TotalBooks = totalBooks,
            TotalOrders = totalOrders,
            TotalCustomers = totalCustomers,
            TotalRevenue = totalRevenue
        };
    }

    public async Task<List<CustomerSegmentationResult>> GetCustomerSegmentationAsync()
    {
        var orders = await _ordersCollection.Find(_ => true).ToListAsync();
        var customers = await _customersCollection.Find(_ => true).ToListAsync();

        if (customers.Count == 0) return new List<CustomerSegmentationResult>();

        // 1. Tính toán RFM
        var rfmData = customers.Select(c => {
            var customerOrders = orders.Where(o => o.Customer.Email == c.Email).ToList();
            double recency = 365; 
            double frequency = customerOrders.Count;
            double monetary = (double)customerOrders.Sum(o => o.TotalAmount);

            if (customerOrders.Any())
            {
                var lastOrderDate = customerOrders.Max(o => o.CreatedAt);
                recency = (DateTime.UtcNow - lastOrderDate).TotalDays;
            }

            return new RFMPoint {
                CustomerId = c.Id!,
                CustomerName = c.Name,
                Recency = recency,
                Frequency = frequency,
                Monetary = monetary
            };
        }).ToList();

        var clusters = RunKMeans(rfmData, 2);

        double avgMonetary = rfmData.Any() ? rfmData.Average(p => p.Monetary) : 0;

        return clusters.Select(p => {
            string clusterName;
            string color;

            if (p.Monetary > 0 && p.Monetary >= avgMonetary) { clusterName = "Tiềm năng"; color = "blue"; }
            else { clusterName = "Cần chăm sóc"; color = "amber"; }

            return new CustomerSegmentationResult {
                CustomerId = p.CustomerId,
                ClusterName = clusterName,
                ClusterColor = color,
                Recency = Math.Round(p.Recency, 1),
                Frequency = p.Frequency,
                Monetary = p.Monetary
            };
        }).ToList();
    }

    private List<RFMPoint> RunKMeans(List<RFMPoint> data, int k)
    {
        if (data.Count < k) return data;

        Random rand = new Random(42);
        var centroids = data.OrderBy(x => rand.Next()).Take(k).Select(p => new { p.Recency, p.Frequency, p.Monetary }).ToList();

        bool changed = true;
        int maxIterations = 100;
        int iter = 0;

        while (changed && iter < maxIterations)
        {
            changed = false;
            iter++;

            foreach (var p in data)
            {
                int bestCluster = 0;
                double minDistance = double.MaxValue;

                for (int i = 0; i < k; i++)
                {
                    double dR = (p.Recency - centroids[i].Recency) / 365.0;
                    double dF = (p.Frequency - centroids[i].Frequency) / 10.0;
                    double dM = (p.Monetary - centroids[i].Monetary) / 1000000.0;
                    double dist = Math.Sqrt(dR * dR + dF * dF + dM * dM);

                    if (dist < minDistance)
                    {
                        minDistance = dist;
                        bestCluster = i;
                    }
                }

                if (p.Cluster != bestCluster)
                {
                    p.Cluster = bestCluster;
                    changed = true;
                }
            }

            for (int i = 0; i < k; i++)
            {
                var clusterPoints = data.Where(p => p.Cluster == i).ToList();
                if (clusterPoints.Any())
                {
                    centroids[i] = new {
                        Recency = clusterPoints.Average(p => p.Recency),
                        Frequency = clusterPoints.Average(p => p.Frequency),
                        Monetary = clusterPoints.Average(p => p.Monetary)
                    };
                }
            }
        }

        return data;
    }

    // --- USERS ---
    public async Task<List<User>> GetUsersAsync() => await _usersCollection.Find(_ => true).ToListAsync();
    public async Task<User?> GetUserAsync(string id) => await _usersCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task<User?> GetUserByUsernameAsync(string username) => await _usersCollection.Find(x => x.Username == username).FirstOrDefaultAsync();
    public async Task CreateUserAsync(User newUser) => await _usersCollection.InsertOneAsync(newUser);
    public async Task UpdateUserAsync(string id, User updatedUser) => await _usersCollection.ReplaceOneAsync(x => x.Id == id, updatedUser);
    public async Task RemoveUserAsync(string id) => await _usersCollection.DeleteOneAsync(x => x.Id == id);

    public async Task<User?> AuthenticateAsync(string username, string password)
    {
        return await _usersCollection.Find(x => x.Username == username && x.Password == password).FirstOrDefaultAsync();
    }
}
