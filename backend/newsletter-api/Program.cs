using Microsoft.Data.Sqlite;


var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(
            "http://127.0.0.1:5500",
            "http://localhost:5500")
            .WithMethods("GET", "POST")
            .AllowAnyHeader();
    });
});
var app = builder.Build();
app.UseCors("AllowFrontend");

    {
        using var connection = new SqliteConnection("Data Source=./EmailDatabase.db");   
        connection.Open();
        string createTable = 
            """ 
            CREATE TABLE IF NOT EXISTS subscribers(
                email TEXT PRIMARY KEY
            );
            """;
            
        using var createCommand = new SqliteCommand(createTable, connection);
        createCommand.ExecuteNonQuery();
        connection.Close();
    }


app.MapPost("/subscriptions/{email}", (string email) =>
{
    try {

        using var connection = new SqliteConnection("Data Source=./EmailDatabase.db");   
        connection.Open();

        using var insertCommand = new SqliteCommand();
        insertCommand.CommandText = "INSERT OR IGNORE INTO subscribers (email) VALUES($email);";
        insertCommand.Parameters.AddWithValue("$email", email);
        insertCommand.Connection = connection;
        insertCommand.ExecuteNonQuery();

        return Results.Ok();

    } catch (SqliteException e) {
        Console.WriteLine(e.Message);
        return Results.Problem(
            title: "Database error",
            detail: e.Message
        );
    }

});

app.MapGet("/subscriptions", () =>
{
    using var connection = new SqliteConnection("Data Source=./EmailDatabase.db");   
    connection.Open();
    using var getCommand = new SqliteCommand();
    getCommand.Connection = connection;
    getCommand.CommandText = "SELECT email FROM subscribers;";
    using SqliteDataReader reader = getCommand.ExecuteReader();
    var emails = new List<string>();

    while (reader.Read())
    {
        emails.Add(reader.GetString(0));
    }

    return Results.Ok(emails);
});

app.Run();
