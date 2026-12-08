// Index: Index is a database object, use this we can fetch the data from the table faster, Instead of scan full table.
// Indexes are used to speed up the retrieval of data from the table.

// What are the types of Indexes in MySQL?
// 1. Primary Index: It is created automatically when we create a primary key on a table.
// 2. Unique Index: It is created automatically when we create a unique key on a table.
// 3. Composite Index: It is created automatically when we create a composite key on a table.
// 4. Full_text Index: It is used for full-text searches.
// 5. Spatial Index: It is used for spatial data types.
//-------------------------------------------------------------------------------------

// What is the difference between Clustered and Non-Clustered Index?
// Clustered Index: 
//              1. Used this store the data in the same order as the index. 
//              2. There can be only one clustered index per table.
// Non-Clustered Index: 
//              1. Used this store the data in the different order than the index. 
//              2. There can be multiple non-clustered indexes per table.
//-------------------------------------------------------------------------------------

// What is the difference between Primary Key and Unique Key?
// Primary Key: 
//              1. It is used to uniquely identify each record in the table.
//              2. It cannot contain NULL values.
// Unique Key:
//              1. It is used to uniquely identify each record in the table.
//              2. It can contain NULL values.
//-------------------------------------------------------------------------------------

// What is the difference between Primary Key and Foreign Key?
// Primary Key: 
//              1. It is used to uniquely identify each record in the table.
//              2. It cannot contain NULL values.
// Foreign Key:
//              1. It is used to establish a relationship between two tables.
//              2. It can contain NULL values.