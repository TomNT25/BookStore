FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["BookStore-Backend.csproj", "./"]
RUN dotnet restore "BookStore-Backend.csproj"
COPY . .
RUN dotnet build "BookStore-Backend.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "BookStore-Backend.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
EXPOSE 80
EXPOSE 443
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "BookStore-Backend.dll"]
