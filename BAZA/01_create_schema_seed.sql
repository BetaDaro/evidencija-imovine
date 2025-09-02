-- =============================================
-- Evidencija imovine - shema i seed podaci
-- Server: db26498.public.databaseasp.net,1433
-- Baza:   db26498
-- Pokreni u SSMS-u ili Azure Data Studio
-- =============================================

IF OBJECT_ID('dbo.Assets', 'U') IS NOT NULL DROP TABLE dbo.Assets;
IF OBJECT_ID('dbo.Categories', 'U') IS NOT NULL DROP TABLE dbo.Categories;
IF OBJECT_ID('dbo.Locations', 'U') IS NOT NULL DROP TABLE dbo.Locations;
IF OBJECT_ID('dbo.Employees', 'U') IS NOT NULL DROP TABLE dbo.Employees;

CREATE TABLE Categories (Id INT IDENTITY PRIMARY KEY, Name NVARCHAR(100) NOT NULL);
CREATE TABLE Locations  (Id INT IDENTITY PRIMARY KEY, Name NVARCHAR(100) NOT NULL);
CREATE TABLE Employees  (Id INT IDENTITY PRIMARY KEY, FullName NVARCHAR(100) NOT NULL);

CREATE TABLE Assets (
  Id INT IDENTITY PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL,
  Value DECIMAL(18,2) NOT NULL DEFAULT(0),
  CategoryId INT NOT NULL,
  LocationId INT NULL,
  EmployeeId INT NULL,
  CONSTRAINT FK_Assets_Categories FOREIGN KEY(CategoryId) REFERENCES Categories(Id),
  CONSTRAINT FK_Assets_Locations FOREIGN KEY(LocationId) REFERENCES Locations(Id),
  CONSTRAINT FK_Assets_Employees FOREIGN KEY(EmployeeId) REFERENCES Employees(Id)
);

-- Seed
INSERT INTO Categories(Name) VALUES (N'Računala'), (N'Uredska oprema'), (N'Namještaj');
INSERT INTO Locations(Name)  VALUES (N'Ured 101'), (N'Ured 102'), (N'Skladište');
INSERT INTO Employees(FullName) VALUES (N'Ivana Horvat'), (N'Marko Marić'), (N'Petra Kovač');

INSERT INTO Assets(Name, Value, CategoryId, LocationId, EmployeeId) VALUES
  (N'Dell Latitude', 1200.00, 1, 1, 1),
  (N'HP LaserJet',   450.00,  2, 2, 2),
  (N'Stolica',       80.00,   3, 3, 3),
  (N'Lenovo ThinkPad', 1350.00, 1, 1, NULL);