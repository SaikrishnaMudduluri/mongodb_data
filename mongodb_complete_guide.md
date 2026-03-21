# MongoDB Complete Guide: In-Depth Explanations
## From Beginner to Expert

---

# PHASE 1: FOUNDATIONS

## 1. Understanding Databases

### What is a Database?
A database is an organized collection of structured data stored electronically. Think of it as a sophisticated filing system that:
- Stores data persistently (survives system restarts)
- Allows efficient retrieval and manipulation
- Ensures data integrity and consistency
- Supports concurrent access by multiple users
- Provides security and access control

**Real-world analogy**: A library is a database of books. It has:
- Organization system (catalog)
- Retrieval mechanism (search system)
- Rules (borrowing policies)
- Multiple users accessing simultaneously

### SQL vs NoSQL Databases

#### SQL (Relational) Databases
**Examples**: MySQL, PostgreSQL, Oracle, SQL Server

**Characteristics**:
- Data stored in tables with predefined schemas
- Relationships defined through foreign keys
- ACID transactions (Atomicity, Consistency, Isolation, Durability)
- Structured Query Language (SQL) for operations
- Vertical scaling (add more power to existing server)

**Best for**:
- Banking systems
- ERP applications
- Applications requiring complex joins
- Data with well-defined relationships

**Example Structure**:
```
Users Table:
+----+----------+------------------+
| id | name     | email            |
+----+----------+------------------+
| 1  | John Doe | john@email.com   |
+----+----------+------------------+

Orders Table:
+----+---------+--------+------------+
| id | user_id | amount | date       |
+----+---------+--------+------------+
| 1  | 1       | 99.99  | 2024-01-15 |
+----+---------+--------+------------+
```

#### NoSQL Databases
**Examples**: MongoDB, Cassandra, Redis, DynamoDB

**Characteristics**:
- Flexible schema (schema-less or dynamic schema)
- Various data models (document, key-value, graph, column-family)
- Horizontal scaling (add more servers)
- Eventual consistency (in many cases)
- Optimized for specific use cases

**MongoDB specifically**:
- Document-oriented (stores data as JSON-like documents)
- Rich query language
- Supports indexing, aggregation, transactions
- Horizontal scaling through sharding

**Best for**:
- Rapid development with changing requirements
- Big data applications
- Real-time analytics
- Content management systems
- IoT applications
- Mobile apps

**Example Structure (MongoDB)**:
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Doe",
  "email": "john@email.com",
  "orders": [
    {
      "order_id": 1,
      "amount": 99.99,
      "date": ISODate("2024-01-15T00:00:00Z"),
      "items": ["laptop", "mouse"]
    }
  ]
}
```

### When to Use MongoDB vs Relational Databases

**Choose MongoDB when**:
1. **Flexible Schema**: Requirements change frequently
2. **Hierarchical Data**: Natural parent-child relationships (comments on posts)
3. **High Write Load**: Need to handle massive write operations
4. **Horizontal Scaling**: Need to scale across multiple servers
5. **Rapid Development**: Want to iterate quickly without migrations
6. **Document-Centric**: Data naturally fits document structure (catalogs, profiles)

**Choose SQL when**:
1. **Complex Transactions**: Need ACID across multiple operations
2. **Complex Joins**: Frequent multi-table joins with normalization
3. **Mature Ecosystem**: Need extensive tooling and expertise
4. **Strict Schema**: Data structure is well-defined and stable
5. **Reporting**: Complex analytical queries with aggregations

**Hybrid Approach**: Many modern applications use both!
- SQL for transactional data
- MongoDB for product catalogs, user profiles, logs

### CAP Theorem Basics

The CAP theorem states that a distributed database can only guarantee 2 out of 3 properties:

1. **Consistency (C)**: All nodes see the same data at the same time
2. **Availability (A)**: Every request receives a response (success or failure)
3. **Partition Tolerance (P)**: System continues operating despite network failures

**MongoDB's Position**:
- Primarily **CP** (Consistency + Partition Tolerance)
- With replica sets, prioritizes consistency
- Can be configured for eventual consistency (AP) with read preferences
- Offers tunable consistency through read/write concerns

**Real-world Example**:
```
Scenario: Network split in 3-node replica set

CP Approach (MongoDB default):
- Primary on one side continues accepting writes
- Secondary on other side refuses writes (maintains consistency)
- Some requests fail (sacrifices availability)

AP Approach:
- Both sides accept writes
- Data diverges (sacrifices consistency)
- Must reconcile conflicts later
```

---

## 2. MongoDB Basics

### Installing MongoDB

#### Local Installation (Community Edition)

**Windows**:
1. Download MSI installer from mongodb.com
2. Run installer with default settings
3. MongoDB installed as Windows Service
4. Default data directory: `C:\data\db`
5. Default port: 27017

**macOS** (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu)**:
```bash
# Import public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start service
sudo systemctl start mongod
```

**Verify Installation**:
```bash
mongosh  # New shell (MongoDB 5.0+)
# or
mongo    # Legacy shell

# Should connect to mongodb://localhost:27017
```

### MongoDB Atlas (Cloud Setup)

MongoDB Atlas is a fully managed cloud database service.

**Setup Process**:
1. **Sign up** at cloud.mongodb.com
2. **Create Cluster**:
   - Choose cloud provider (AWS, Azure, GCP)
   - Select region (choose nearest for low latency)
   - Choose tier (M0 Free tier for learning)
3. **Security Setup**:
   - Create database user (username/password)
   - Whitelist IP addresses (0.0.0.0/0 for learning - not production!)
4. **Connect**:
   - Get connection string: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`

**Advantages**:
- No infrastructure management
- Automatic backups
- Built-in monitoring
- Easy scaling
- Global distribution
- Free tier available

### Understanding Documents and Collections

#### Documents

A **document** is MongoDB's basic unit of data, similar to a row in SQL.

**Structure**:
- Stored as BSON (Binary JSON)
- Key-value pairs
- Can contain nested documents and arrays
- Maximum size: 16MB per document

**Example**:
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "username": "johndoe",
  "email": "john@example.com",
  "age": 29,
  "address": {
    "street": "123 Main St",
    "city": "Boston",
    "zipcode": "02101"
  },
  "hobbies": ["reading", "gaming", "cooking"],
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "isActive": true
}
```

**Field Types**:
- String: `"text"`
- Number: `42`, `3.14`
- Boolean: `true`, `false`
- Array: `[1, 2, 3]`
- Object/Document: `{ key: "value" }`
- Date: `ISODate("2024-01-15")`
- Null: `null`
- ObjectId: `ObjectId("...")`
- Binary data, Regular expressions, etc.

#### Collections

A **collection** is a group of documents, similar to a table in SQL.

**Characteristics**:
- Schema-flexible (documents in same collection can have different fields)
- Created automatically when you insert first document
- Name restrictions: no null characters, no system. prefix, max 64 bytes

**Comparison**:
```
SQL               MongoDB
---               -------
Database    →     Database
Table       →     Collection
Row         →     Document
Column      →     Field
Index       →     Index
Join        →     Embedded docs or $lookup
```

### JSON and BSON Format

#### JSON (JavaScript Object Notation)

**Human-readable format**:
```json
{
  "name": "John",
  "age": 30,
  "city": "New York"
}
```

**Characteristics**:
- Text-based
- Language-independent
- Supports: String, Number, Boolean, Array, Object, null
- Used for data interchange

#### BSON (Binary JSON)

**MongoDB's internal format**:
- Binary-encoded serialization of JSON-like documents
- More efficient for storage and transmission
- Supports additional data types

**Additional BSON Types**:
```javascript
{
  "_id": ObjectId("507f191e810c19729de860ea"),  // 12-byte identifier
  "date": ISODate("2024-01-15T10:30:00Z"),     // Date type
  "binary": BinData(0, "base64string"),         // Binary data
  "regex": /pattern/i,                           // Regular expression
  "code": function() { return 1; },              // JavaScript code
  "timestamp": Timestamp(1421006159, 1),         // Internal type
  "decimal": NumberDecimal("1000.55"),           // High precision
  "long": NumberLong("9223372036854775807"),     // 64-bit integer
  "int": NumberInt("42")                         // 32-bit integer
}
```

**Why BSON?**
1. **Traversability**: Easy to scan through documents
2. **Efficiency**: Faster encoding/decoding than JSON
3. **Rich Types**: Supports more data types than JSON
4. **Size Optimization**: Compact representation

**Size Comparison**:
```
JSON: {"name":"John","age":30}  → ~27 bytes
BSON: Same document             → ~29 bytes (includes type info)
```

### MongoDB Compass (GUI Tool)

**What is Compass?**
- Official graphical user interface for MongoDB
- Visual exploration of data
- Query building without code
- Performance monitoring
- Schema analysis

**Key Features**:

1. **Visual Query Builder**:
   - Build queries with filters without writing code
   - Preview results in real-time

2. **Schema Analysis**:
   - Automatically detect document structure
   - Show field types and distribution
   - Identify data anomalies

3. **Index Management**:
   - Create/drop indexes visually
   - View index performance
   - Identify missing indexes

4. **Aggregation Pipeline Builder**:
   - Visual pipeline construction
   - Stage-by-stage preview
   - Export to code

5. **Data Import/Export**:
   - Import JSON, CSV
   - Export collections

**When to Use**:
- Initial data exploration
- Schema validation during development
- Creating complex aggregations visually
- Performance analysis
- Learning MongoDB (visual feedback)

### Basic Mongo Shell Commands

#### Connection

```bash
# Connect to local instance
mongosh

# Connect to specific host/port
mongosh "mongodb://localhost:27017"

# Connect to Atlas
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/mydb"
```

#### Database Commands

```javascript
// Show all databases
show dbs

// Switch to database (creates if doesn't exist)
use myDatabase

// Show current database
db

// Drop current database
db.dropDatabase()

// Show database statistics
db.stats()
```

#### Collection Commands

```javascript
// Show all collections
show collections

// Create collection explicitly
db.createCollection("users")

// Drop collection
db.users.drop()

// Collection statistics
db.users.stats()

// Rename collection
db.users.renameCollection("customers")
```

#### Help Commands

```javascript
// General help
help

// Database methods
db.help()

// Collection methods
db.users.help()

// Cursor methods
db.users.find().help()
```

#### Utility Commands

```javascript
// Show command history
history

// Clear screen
cls  // or Ctrl+L

// Exit shell
exit  // or Ctrl+D

// Execute JavaScript file
load("myScript.js")

// Time execution
db.users.find().explain("executionStats")
```

---

## 3. CRUD Operations

### Create Operations

#### insertOne()

Inserts a single document into a collection.

**Syntax**:
```javascript
db.collection.insertOne(
  <document>,
  {
    writeConcern: <document>
  }
)
```

**Examples**:

```javascript
// Basic insert
db.users.insertOne({
  name: "Alice Johnson",
  email: "alice@example.com",
  age: 28,
  registered: new Date()
})

// Response
{
  acknowledged: true,
  insertedId: ObjectId("65a1b2c3d4e5f6g7h8i9j0k1")
}

// Insert with custom _id
db.products.insertOne({
  _id: "PROD-001",
  name: "Laptop",
  price: 999.99,
  inStock: true
})

// Insert nested document
db.orders.insertOne({
  orderNumber: "ORD-2024-001",
  customer: {
    name: "Bob Smith",
    email: "bob@example.com"
  },
  items: [
    { productId: "PROD-001", quantity: 1, price: 999.99 },
    { productId: "PROD-002", quantity: 2, price: 29.99 }
  ],
  totalAmount: 1059.97,
  status: "pending",
  createdAt: new Date()
})
```

**Key Points**:
- If no `_id` provided, MongoDB generates ObjectId automatically
- `_id` must be unique within collection
- Returns `insertedId` of created document
- Atomic operation (all or nothing)

#### insertMany()

Inserts multiple documents in a single operation.

**Syntax**:
```javascript
db.collection.insertMany(
  [ <document1>, <document2>, ... ],
  {
    writeConcern: <document>,
    ordered: <boolean>
  }
)
```

**Examples**:

```javascript
// Insert multiple users
db.users.insertMany([
  {
    name: "Charlie Brown",
    email: "charlie@example.com",
    age: 35,
    role: "admin"
  },
  {
    name: "Diana Prince",
    email: "diana@example.com",
    age: 29,
    role: "user"
  },
  {
    name: "Ethan Hunt",
    email: "ethan@example.com",
    age: 42,
    role: "user"
  }
])

// Response
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId("65a1b2c3d4e5f6g7h8i9j0k2"),
    '1': ObjectId("65a1b2c3d4e5f6g7h8i9j0k3"),
    '2': ObjectId("65a1b2c3d4e5f6g7h8i9j0k4")
  }
}

// Ordered vs Unordered inserts
// Ordered (default): Stops on first error
db.products.insertMany([
  { _id: 1, name: "Product A" },
  { _id: 2, name: "Product B" },
  { _id: 1, name: "Product C" },  // Error: duplicate _id
  { _id: 3, name: "Product D" }   // NOT inserted
], { ordered: true })

// Unordered: Continues on error
db.products.insertMany([
  { _id: 1, name: "Product A" },
  { _id: 2, name: "Product B" },
  { _id: 1, name: "Product C" },  // Error: duplicate _id
  { _id: 3, name: "Product D" }   // Still inserted!
], { ordered: false })
```

**Performance**:
- Much faster than multiple `insertOne()` calls
- Batch size limit: 100,000 documents or 16MB
- Network round trips: 1 vs N

### Read Operations

#### find()

Queries documents from a collection.

**Syntax**:
```javascript
db.collection.find(
  <query>,
  <projection>
)
```

**Basic Examples**:

```javascript
// Find all documents
db.users.find()

// Find with pretty printing
db.users.find().pretty()

// Find with condition
db.users.find({ age: 28 })

// Find with multiple conditions (implicit AND)
db.users.find({
  age: 28,
  role: "user"
})

// Find with OR condition
db.users.find({
  $or: [
    { age: 28 },
    { role: "admin" }
  ]
})

// Find with comparison operators
db.products.find({ price: { $gt: 100 } })  // Greater than
db.products.find({ price: { $gte: 100 } }) // Greater than or equal
db.products.find({ price: { $lt: 50 } })   // Less than
db.products.find({ price: { $lte: 50 } })  // Less than or equal
db.products.find({ price: { $ne: 0 } })    // Not equal

// Find in array
db.products.find({ tags: "electronics" })  // Array contains value
db.products.find({ tags: { $in: ["electronics", "computers"] } })

// Find nested fields
db.orders.find({ "customer.email": "bob@example.com" })

// Regular expressions
db.users.find({ name: /^Alice/ })  // Starts with Alice
db.users.find({ email: /@example\.com$/ })  // Ends with @example.com
```

**Advanced Examples**:

```javascript
// Complex query
db.orders.find({
  status: "pending",
  totalAmount: { $gte: 100, $lte: 1000 },
  "items.quantity": { $gt: 1 },
  createdAt: {
    $gte: ISODate("2024-01-01"),
    $lt: ISODate("2024-02-01")
  }
})

// Query array of subdocuments
db.orders.find({
  items: {
    $elemMatch: {
      productId: "PROD-001",
      quantity: { $gte: 2 }
    }
  }
})

// Check field existence
db.users.find({ phone: { $exists: true } })
db.users.find({ phone: { $exists: false } })

// Check field type
db.users.find({ age: { $type: "number" } })
db.users.find({ age: { $type: "string" } })
```

#### findOne()

Returns a single document matching the query.

```javascript
// Find first matching document
db.users.findOne({ email: "alice@example.com" })

// Find by _id
db.users.findOne({ _id: ObjectId("65a1b2c3d4e5f6g7h8i9j0k1") })

// Returns null if no match
db.users.findOne({ age: 150 })  // null
```

**Difference from find()**:
- `find()` returns a cursor (iterable)
- `findOne()` returns document or null
- `findOne()` is equivalent to `find().limit(1)`

#### Projection

Select which fields to include/exclude in results.

```javascript
// Include specific fields (1 = include)
db.users.find(
  { age: { $gte: 25 } },
  { name: 1, email: 1 }
)
// Returns: { _id: ..., name: "...", email: "..." }

// Exclude _id
db.users.find(
  { age: { $gte: 25 } },
  { name: 1, email: 1, _id: 0 }
)
// Returns: { name: "...", email: "..." }

// Exclude specific fields (0 = exclude)
db.users.find(
  {},
  { password: 0, ssn: 0 }
)
// Returns all fields except password and ssn

// Project nested fields
db.orders.find(
  {},
  { "customer.name": 1, totalAmount: 1 }
)

// Project array elements
db.orders.find(
  {},
  { items: { $slice: 2 } }  // First 2 items
)

// Project with $elemMatch
db.orders.find(
  {},
  {
    items: {
      $elemMatch: { quantity: { $gte: 2 } }
    }
  }
)
```

**Rules**:
- Can't mix inclusion and exclusion (except for `_id`)
- `_id` is included by default (must explicitly exclude)
- Projection happens after query matching

#### Limiting Results

```javascript
// Limit number of documents
db.users.find().limit(10)

// Skip documents (pagination)
db.users.find().skip(20).limit(10)  // Page 3 (assuming 10 per page)

// Sort and limit
db.products.find().sort({ price: -1 }).limit(5)  // Top 5 expensive

// Count documents
db.users.find({ age: { $gte: 18 } }).count()
db.users.countDocuments({ age: { $gte: 18 } })  // Preferred method

// Check if any documents exist
db.users.find({ email: "test@example.com" }).limit(1).hasNext()
```

### Update Operations

#### updateOne()

Updates a single document matching the filter.

**Syntax**:
```javascript
db.collection.updateOne(
  <filter>,
  <update>,
  {
    upsert: <boolean>,
    writeConcern: <document>,
    collation: <document>,
    arrayFilters: <array>
  }
)
```

**Update Operators**:

**$set** - Set field value:
```javascript
// Update single field
db.users.updateOne(
  { email: "alice@example.com" },
  { $set: { age: 29 } }
)

// Update multiple fields
db.users.updateOne(
  { _id: ObjectId("...") },
  {
    $set: {
      age: 30,
      city: "Boston",
      updatedAt: new Date()
    }
  }
)

// Update nested field
db.orders.updateOne(
  { orderNumber: "ORD-001" },
  { $set: { "customer.phone": "+1234567890" } }
)

// Response
{
  acknowledged: true,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedId: null
}
```

**$inc** - Increment/decrement numeric value:
```javascript
// Increment age by 1
db.users.updateOne(
  { email: "alice@example.com" },
  { $inc: { age: 1 } }
)

// Decrement stock by 5
db.products.updateOne(
  { _id: "PROD-001" },
  { $inc: { stock: -5 } }
)

// Increment multiple fields
db.analytics.updateOne(
  { page: "/home" },
  {
    $inc: {
      views: 1,
      clicks: 1
    }
  }
)
```

**$unset** - Remove field:
```javascript
db.users.updateOne(
  { email: "alice@example.com" },
  { $unset: { temporaryField: "" } }
)
```

**$rename** - Rename field:
```javascript
db.users.updateOne(
  { email: "alice@example.com" },
  { $rename: { "name": "fullName" } }
)
```

**$min** / **$max** - Update only if smaller/larger:
```javascript
// Update only if new value is smaller
db.products.updateOne(
  { _id: "PROD-001" },
  { $min: { price: 899.99 } }  // Only updates if 899.99 < current price
)

// Update only if new value is larger
db.scores.updateOne(
  { userId: "user123" },
  { $max: { highScore: 1500 } }  // Only updates if 1500 > current highScore
)
```

**$mul** - Multiply value:
```javascript
// Apply 10% discount (multiply by 0.9)
db.products.updateOne(
  { _id: "PROD-001" },
  { $mul: { price: 0.9 } }
)
```

**Array Update Operators**:

**$push** - Add element to array:
```javascript
// Add single item
db.users.updateOne(
  { email: "alice@example.com" },
  { $push: { hobbies: "photography" } }
)

// Add multiple items
db.users.updateOne(
  { email: "alice@example.com" },
  {
    $push: {
      hobbies: {
        $each: ["cycling", "painting"],
        $position: 0  // Insert at beginning
      }
    }
  }
)

// Add and sort
db.users.updateOne(
  { email: "alice@example.com" },
  {
    $push: {
      scores: {
        $each: [85, 92, 78],
        $sort: -1,  // Sort descending
        $slice: 5   // Keep only top 5
      }
    }
  }
)
```

**$pull** - Remove elements from array:
```javascript
// Remove specific value
db.users.updateOne(
  { email: "alice@example.com" },
  { $pull: { hobbies: "reading" } }
)

// Remove with condition
db.users.updateOne(
  { email: "alice@example.com" },
  { $pull: { scores: { $lt: 60 } } }
)

// Remove from array of objects
db.orders.updateOne(
  { orderNumber: "ORD-001" },
  {
    $pull: {
      items: { productId: "PROD-002" }
    }
  }
)
```

**$addToSet** - Add to array if not exists:
```javascript
// Add unique value
db.users.updateOne(
  { email: "alice@example.com" },
  { $addToSet: { tags: "premium" } }
)

// Add multiple unique values
db.users.updateOne(
  { email: "alice@example.com" },
  {
    $addToSet: {
      tags: {
        $each: ["premium", "verified", "active"]
      }
    }
  }
)
```

**$pop** - Remove first/last element:
```javascript
// Remove last element
db.users.updateOne(
  { email: "alice@example.com" },
  { $pop: { hobbies: 1 } }
)

// Remove first element
db.users.updateOne(
  { email: "alice@example.com" },
  { $pop: { hobbies: -1 } }
)
```

**$ (positional operator)** - Update array element:
```javascript
// Update first matching array element
db.orders.updateOne(
  {
    orderNumber: "ORD-001",
    "items.productId": "PROD-001"
  },
  {
    $set: { "items.$.quantity": 5 }
  }
)
```

**Upsert** - Insert if not exists:
```javascript
db.users.updateOne(
  { email: "newuser@example.com" },
  {
    $set: {
      name: "New User",
      registeredAt: new Date()
    }
  },
  { upsert: true }  // Creates document if not found
)
```

#### updateMany()

Updates all documents matching the filter.

```javascript
// Update all inactive users
db.users.updateMany(
  { status: "inactive" },
  {
    $set: {
      status: "archived",
      archivedAt: new Date()
    }
  }
)

// Response
{
  acknowledged: true,
  matchedCount: 150,
  modifiedCount: 150,
  upsertedId: null
}

// Apply discount to all products in category
db.products.updateMany(
  { category: "electronics" },
  { $mul: { price: 0.85 } }  // 15% discount
)

// Add field to all documents missing it
db.users.updateMany(
  { role: { $exists: false } },
  { $set: { role: "user" } }
)
```

**Performance Considerations**:
- Updates all matching documents in one operation
- Can be resource-intensive for large updates
- Consider using batches for very large collections

#### replaceOne()

Replaces entire document (except `_id`).

```javascript
// Replace entire document
db.users.replaceOne(
  { email: "alice@example.com" },
  {
    email: "alice@example.com",
    name: "Alice Johnson",
    age: 30,
    city: "Boston",
    updatedAt: new Date()
  }
)
```

**Difference from update**:
- `updateOne()`: Modifies specific fields
- `replaceOne()`: Replaces entire document content
- `_id` cannot be changed
- Omitted fields are removed (except `_id`)

### Delete Operations

#### deleteOne()

Deletes a single document matching the filter.

```javascript
// Delete by _id
db.users.deleteOne({
  _id: ObjectId("65a1b2c3d4e5f6g7h8i9j0k1")
})

// Delete by condition
db.users.deleteOne({
  email: "test@example.com"
})

// Response
{
  acknowledged: true,
  deletedCount: 1
}

// Delete first document matching multiple conditions
db.orders.deleteOne({
  status: "cancelled",
  createdAt: { $lt: ISODate("2023-01-01") }
})
```

**Key Points**:
- Deletes only the first matching document
- Returns `deletedCount` (0 or 1)
- Permanent operation (no undo)

#### deleteMany()

Deletes all documents matching the filter.

```javascript
// Delete all inactive users
db.users.deleteMany({
  status: "inactive"
})

// Response
{
  acknowledged: true,
  deletedCount: 47
}

// Delete old orders
db.orders.deleteMany({
  createdAt: { $lt: ISODate("2022-01-01") },
  status: "completed"
})

// Delete all documents in collection
db.tempData.deleteMany({})  // ⚠️ Dangerous! Deletes everything
```

**Safety Tips**:
1. Always test filter with `find()` first
2. Use `countDocuments()` to verify match count
3. Consider soft deletes (update status field instead)
4. Enable backups before bulk deletes

**Soft Delete Pattern**:
```javascript
// Instead of deleting, mark as deleted
db.users.updateMany(
  { status: "inactive" },
  {
    $set: {
      deleted: true,
      deletedAt: new Date()
    }
  }
)

// Exclude deleted from queries
db.users.find({ deleted: { $ne: true } })
```

---

# PHASE 2: INTERMEDIATE CONCEPTS

## 4. Query Operators

### Comparison Operators

#### $eq (Equal)
```javascript
// Explicit equal
db.users.find({ age: { $eq: 28 } })

// Implicit (same as above)
db.users.find({ age: 28 })

// Array equality (exact match)
db.posts.find({ tags: { $eq: ["javascript", "nodejs"] } })
```

#### $ne (Not Equal)
```javascript
// Not equal to value
db.users.find({ status: { $ne: "inactive" } })

// Documents without field or with different value
db.products.find({ category: { $ne: "electronics" } })
```

#### $gt, $gte, $lt, $lte (Comparison)
```javascript
// Greater than
db.products.find({ price: { $gt: 100 } })

// Greater than or equal
db.users.find({ age: { $gte: 18 } })

// Less than
db.products.find({ stock: { $lt: 10 } })

// Less than or equal
db.users.find({ loginAttempts: { $lte: 3 } })

// Range query (combining)
db.products.find({
  price: { $gte: 50, $lte: 200 }
})

// Date ranges
db.orders.find({
  createdAt: {
    $gte: ISODate("2024-01-01"),
    $lt: ISODate("2024-02-01")
  }
})
```

#### $in (In Array)
```javascript
// Match any value in array
db.users.find({
  role: { $in: ["admin", "moderator"] }
})

// Multiple values
db.products.find({
  category: { $in: ["electronics", "computers", "gadgets"] }
})

// With numbers
db.orders.find({
  status: { $in: [1, 2, 3] }
})

// Combine with other operators
db.products.find({
  _id: { $in: ["PROD-001", "PROD-002"] },
  inStock: true
})
```

#### $nin (Not In Array)
```javascript
// Exclude specific values
db.users.find({
  status: { $nin: ["banned", "deleted", "suspended"] }
})

// Documents without field also match
db.products.find({
  category: { $nin: ["clearance"] }
})
```

### Logical Operators

#### $and
```javascript
// Implicit AND (both conditions must match)
db.users.find({
  age: { $gte: 18 },
  status: "active"
})

// Explicit AND
db.users.find({
  $and: [
    { age: { $gte: 18 } },
    { status: "active" }
  ]
})

// When needed: same field, different operators
db.inventory.find({
  $and: [
    { price: { $ne: 1.99 } },
    { price: { $exists: true } }
  ]
})

// Complex AND
db.orders.find({
  $and: [
    { totalAmount: { $gte: 100 } },
    { status: "pending" },
    { "customer.country": "USA" }
  ]
})
```

#### $or
```javascript
// Match any condition
db.users.find({
  $or: [
    { status: "active" },
    { role: "admin" }
  ]
})

// Multiple OR conditions
db.products.find({
  $or: [
    { price: { $lt: 20 } },
    { onSale: true },
    { featured: true }
  ]
})

// Combine AND and OR
db.orders.find({
  status: "pending",
  $or: [
    { totalAmount: { $gte: 500 } },
    { priority: "high" }
  ]
})

// Complex nested
db.users.find({
  $or: [
    { age: { $lt: 18 } },
    {
      $and: [
        { age: { $gte: 65 } },
        { status: "active" }
      ]
    }
  ]
})
```

#### $not
```javascript
// Negation of expression
db.products.find({
  price: { $not: { $gt: 100 } }
})
// Equivalent to: price <= 100 OR price doesn't exist

// With regex
db.users.find({
  email: { $not: /^admin/ }
})

// With other operators
db.inventory.find({
  qty: { $not: { $mod: [5, 0] } }
})
```

#### $nor
```javascript
// Neither condition matches
db.products.find({
  $nor: [
    { onSale: true },
    { discontinued: true }
  ]
})
// Returns products that are NOT on sale AND NOT discontinued

// Multiple conditions
db.users.find({
  $nor: [
    { status: "inactive" },
    { banned: true },
    { age: { $lt: 18 } }
  ]
})
```

### Element Operators

#### $exists
```javascript
// Field exists
db.users.find({
  phone: { $exists: true }
})

// Field doesn't exist
db.users.find({
  middleName: { $exists: false }
})

// Combine with value check
db.products.find({
  discount: { $exists: true, $ne: null }
})

// Find incomplete profiles
db.users.find({
  $or: [
    { email: { $exists: false } },
    { phone: { $exists: false } }
  ]
})
```

#### $type
```javascript
// Match by BSON type
db.users.find({
  age: { $type: "number" }
})

// Type by code
db.users.find({
  age: { $type: 16 }  // 32-bit integer
})

// Common types:
// "double" (1), "string" (2), "object" (3), "array" (4)
// "binData" (5), "objectId" (7), "bool" (8), "date" (9)
// "null" (10), "int" (16), "long" (18), "decimal" (19)

// Find type mismatches
db.products.find({
  price: { $type: "string" }  // Should be number
})

// Multiple types
db.data.find({
  value: { $type: ["number", "string"] }
})
```

### Array Operators

#### $all
```javascript
// Array contains all values
db.products.find({
  tags: { $all: ["electronics", "sale"] }
})
// Matches: ["electronics", "sale", "new"]
// Doesn't match: ["electronics", "new"]

// Order doesn't matter
db.products.find({
  tags: { $all: ["sale", "electronics"] }
})
// Same result as above

// Nested arrays
db.courses.find({
  "modules.topics": { $all: ["intro", "advanced"] }
})
```

#### $elemMatch
```javascript
// At least one array element matches all conditions
db.orders.find({
  items: {
    $elemMatch: {
      quantity: { $gte: 2 },
      price: { $lte: 50 }
    }
  }
})

// Without $elemMatch (different behavior)
db.orders.find({
  "items.quantity": { $gte: 2 },
  "items.price": { $lte: 50 }
})
// Matches if ANY item has qty >= 2 AND ANY item has price <= 50
// (can be different items)

// Complex nested matching
db.students.find({
  scores: {
    $elemMatch: {
      type: "exam",
      score: { $gte: 80, $lte: 100 }
    }
  }
})

// Multiple $elemMatch
db.users.find({
  certifications: {
    $elemMatch: { name: "AWS", level: "professional" }
  },
  projects: {
    $elemMatch: { status: "completed", budget: { $gte: 10000 } }
  }
})
```

#### $size
```javascript
// Exact array size
db.products.find({
  tags: { $size: 3 }
})

// Cannot use with ranges
// This DOESN'T work:
// db.products.find({ tags: { $size: { $gte: 3 } } })

// Workaround for ranges: add a count field
db.products.updateMany(
  {},
  { $set: { tagCount: { $size: "$tags" } } }
)

db.products.find({
  tagCount: { $gte: 3 }
})

// Find empty arrays
db.products.find({
  tags: { $size: 0 }
})
// Or: { tags: { $eq: [] } }
```

### Evaluation Operators

#### $regex
```javascript
// Pattern matching
db.users.find({
  email: { $regex: /gmail\.com$/ }
})

// Case-insensitive
db.users.find({
  name: { $regex: /^john/i }
})

// Using string pattern
db.products.find({
  description: { $regex: "laptop", $options: "i" }
})

// Options:
// i - case insensitive
// m - multiline
// x - extended (ignore whitespace)
// s - dotall

// Complex patterns
db.articles.find({
  title: { $regex: /^(The|A)\s+\w+/i }
})

// Search in array
db.products.find({
  tags: { $regex: /^elec/i }
})
```

#### $expr
```javascript
// Compare fields within same document
db.products.find({
  $expr: { $gt: ["$discountPrice", "$originalPrice"] }
})

// Use aggregation expressions in queries
db.orders.find({
  $expr: {
    $gt: [
      { $multiply: ["$quantity", "$price"] },
      100
    ]
  }
})

// Date comparisons
db.tasks.find({
  $expr: {
    $lt: ["$dueDate", "$$NOW"]
  }
})

// String operations
db.users.find({
  $expr: {
    $eq: [
      { $substr: ["$email", 0, 5] },
      "admin"
    ]
  }
})

// Array length comparison
db.products.find({
  $expr: {
    $gte: [{ $size: "$reviews" }, 10]
  }
})
```

#### $mod
```javascript
// Modulo operation
db.inventory.find({
  qty: { $mod: [5, 0] }
})
// Matches qty divisible by 5

// Find odd numbers
db.numbers.find({
  value: { $mod: [2, 1] }
})

// Find even numbers
db.numbers.find({
  value: { $mod: [2, 0] }
})
```

#### $text
```javascript
// Text search (requires text index)
db.articles.createIndex({ content: "text", title: "text" })

// Simple text search
db.articles.find({
  $text: { $search: "mongodb database" }
})

// Phrase search
db.articles.find({
  $text: { $search: "\"NoSQL database\"" }
})

// Exclude terms
db.articles.find({
  $text: { $search: "database -SQL" }
})

// Case-insensitive (default)
// Language-specific stemming
db.articles.find({
  $text: {
    $search: "running",
    $language: "english"
  }
})

// Get text score
db.articles.find(
  { $text: { $search: "mongodb" } },
  { score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } })
```

### Practical Query Examples

```javascript
// E-commerce: Find products
db.products.find({
  category: "electronics",
  price: { $gte: 100, $lte: 500 },
  inStock: true,
  $or: [
    { rating: { $gte: 4.5 } },
    { featured: true }
  ],
  tags: { $all: ["wireless", "bluetooth"] }
})

// Social media: Find posts
db.posts.find({
  publishedAt: {
    $gte: ISODate("2024-01-01"),
    $lt: ISODate("2024-02-01")
  },
  status: "published",
  $or: [
    { likes: { $gte: 100 } },
    { comments: { $gte: 50 } }
  ],
  "author.verified": true
})

// User management: Find active premium users
db.users.find({
  status: "active",
  "subscription.plan": "premium",
  "subscription.expiresAt": { $gte: new Date() },
  email: { $exists: true, $ne: null },
  emailVerified: true
})

// Analytics: Find high-value customers
db.customers.find({
  $expr: {
    $gte: [
      { $size: { $ifNull: ["$orders", []] } },
      5
    ]
  },
  totalSpent: { $gte: 1000 },
  lastOrderDate: {
    $gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
  }
})
```

---

## 5. Data Modeling

### Embedding vs Referencing

#### Embedding (Denormalization)

**When to embed**:
- One-to-one relationships
- One-to-few relationships
- Data that's frequently accessed together
- Data that doesn't change often
- When you need atomic updates

**Example: Blog Post with Comments**
```javascript
// EMBEDDED MODEL
{
  _id: ObjectId("..."),
  title: "Introduction to MongoDB",
  author: {
    name: "John Doe",
    email: "john@example.com",
    bio: "Database enthusiast"
  },
  content: "MongoDB is a NoSQL database...",
  comments: [
    {
      author: "Alice",
      text: "Great article!",
      date: ISODate("2024-01-15"),
      likes: 5
    },
    {
      author: "Bob",
      text: "Very helpful",
      date: ISODate("2024-01-16"),
      likes: 3
    }
  ],
  tags: ["mongodb", "database", "nosql"],
  createdAt: ISODate("2024-01-14")
}
```

**Advantages**:
- ✅ Single query to retrieve everything
- ✅ No joins needed
- ✅ Atomic updates (all data in one document)
- ✅ Better performance for reads

**Disadvantages**:
- ❌ Document size limit (16MB)
- ❌ Duplication of data
- ❌ Harder to query embedded data across documents
- ❌ Updates to embedded data may require updating multiple documents

#### Referencing (Normalization)

**When to reference**:
- One-to-many relationships (where "many" is large)
- Many-to-many relationships
- Data accessed independently
- Data that changes frequently
- Need to query data independently

**Example: E-commerce Orders**
```javascript
// REFERENCED MODEL

// Users collection
{
  _id: ObjectId("user1"),
  name: "John Doe",
  email: "john@example.com"
}

// Products collection
{
  _id: ObjectId("prod1"),
  name: "Laptop",
  price: 999.99,
  category: "electronics"
}

// Orders collection
{
  _id: ObjectId("order1"),
  userId: ObjectId("user1"),
  items: [
    {
      productId: ObjectId("prod1"),
      quantity: 1,
      price: 999.99
    }
  ],
  totalAmount: 999.99,
  status: "pending",
  createdAt: ISODate("2024-01-15")
}
```

**Advantages**:
- ✅ No duplication
- ✅ Smaller document size
- ✅ Easier to update shared data
- ✅ Can query referenced data independently

**Disadvantages**:
- ❌ Requires multiple queries or $lookup
- ❌ No atomic updates across documents
- ❌ Slower for reads (unless using $lookup effectively)

### Relationship Patterns

#### One-to-One

**Embedded approach** (preferred):
```javascript
// User with address
{
  _id: ObjectId("..."),
  name: "John Doe",
  email: "john@example.com",
  address: {
    street: "123 Main St",
    city: "Boston",
    state: "MA",
    zipcode: "02101",
    country: "USA"
  }
}
```

**Referenced approach** (if address is queried independently):
```javascript
// Users collection
{
  _id: ObjectId("user1"),
  name: "John Doe",
  addressId: ObjectId("addr1")
}

// Addresses collection
{
  _id: ObjectId("addr1"),
  street: "123 Main St",
  city: "Boston",
  state: "MA"
}
```

#### One-to-Few

**Embed the "few" side**:
```javascript
// Person with phone numbers
{
  _id: ObjectId("..."),
  name: "John Doe",
  phoneNumbers: [
    { type: "home", number: "+1-555-1234" },
    { type: "work", number: "+1-555-5678" },
    { type: "mobile", number: "+1-555-9999" }
  ]
}
```

#### One-to-Many

**Strategy 1: Embed array on "one" side** (if "many" is bounded):
```javascript
// Blog post with comments (limited comments)
{
  _id: ObjectId("..."),
  title: "My Post",
  content: "...",
  comments: [
    { author: "Alice", text: "Great!" },
    { author: "Bob", text: "Thanks!" }
    // ... limited to reasonable number
  ]
}
```

**Strategy 2: Reference on "many" side** (unbounded relationship):
```javascript
// Products collection
{
  _id: ObjectId("prod1"),
  name: "Laptop",
  category: "electronics"
}

// Reviews collection (many reviews per product)
{
  _id: ObjectId("..."),
  productId: ObjectId("prod1"),
  userId: ObjectId("user1"),
  rating: 5,
  comment: "Excellent product!",
  date: ISODate("2024-01-15")
}

// Query: Find all reviews for a product
db.reviews.find({ productId: ObjectId("prod1") })
```

**Strategy 3: Array of references on "one" side** (bounded):
```javascript
// Author with books
{
  _id: ObjectId("author1"),
  name: "John Doe",
  bookIds: [
    ObjectId("book1"),
    ObjectId("book2"),
    ObjectId("book3")
  ]
}

// Books collection
{
  _id: ObjectId("book1"),
  title: "MongoDB Guide",
  isbn: "123-456"
}
```

#### One-to-Squillions

For massive scale (millions of related documents):

**Parent references** (each child points to parent):
```javascript
// Log entries (millions per server)
{
  _id: ObjectId("..."),
  serverId: ObjectId("server1"),
  timestamp: ISODate("2024-01-15T10:30:00Z"),
  level: "ERROR",
  message: "Connection timeout"
}

// Query: Get logs for a server
db.logs.find({ serverId: ObjectId("server1") })
  .sort({ timestamp: -1 })
  .limit(100)
```

#### Many-to-Many

**Strategy 1: Array of references on both sides**:
```javascript
// Students collection
{
  _id: ObjectId("student1"),
  name: "Alice",
  courseIds: [
    ObjectId("course1"),
    ObjectId("course2")
  ]
}

// Courses collection
{
  _id: ObjectId("course1"),
  name: "MongoDB 101",
  studentIds: [
    ObjectId("student1"),
    ObjectId("student2")
  ]
}
```

**Strategy 2: Intermediary collection** (preferred for large scale):
```javascript
// Students collection
{
  _id: ObjectId("student1"),
  name: "Alice"
}

// Courses collection
{
  _id: ObjectId("course1"),
  name: "MongoDB 101"
}

// Enrollments collection (junction/join table)
{
  _id: ObjectId("..."),
  studentId: ObjectId("student1"),
  courseId: ObjectId("course1"),
  enrolledDate: ISODate("2024-01-15"),
  grade: "A"
}

// Query: Find all courses for a student
db.enrollments.find({ studentId: ObjectId("student1") })

// Query: Find all students in a course
db.enrollments.find({ courseId: ObjectId("course1") })
```

### Schema Design Patterns

#### Extended Reference Pattern

Store frequently accessed fields from referenced document:

```javascript
// Orders collection
{
  _id: ObjectId("order1"),
  userId: ObjectId("user1"),
  // Extended reference: store user info that rarely changes
  userInfo: {
    name: "John Doe",
    email: "john@example.com"
  },
  items: [...],
  totalAmount: 999.99
}

// Users collection (full data)
{
  _id: ObjectId("user1"),
  name: "John Doe",
  email: "john@example.com",
  address: {...},
  preferences: {...}
  // ... more fields
}
```

**Benefits**:
- Avoid $lookup for common queries
- Faster reads
- Trade-off: data duplication

#### Subset Pattern

Store only most frequently accessed data in main document:

```javascript
// Products collection
{
  _id: ObjectId("prod1"),
  name: "Laptop",
  price: 999.99,
  // Recent reviews (subset)
  recentReviews: [
    { author: "Alice", rating: 5, text: "Great!" },
    { author: "Bob", rating: 4, text: "Good" }
  ],
  // Summary statistics
  totalReviews: 1250,
  averageRating: 4.5
}

// All Reviews collection (complete data)
{
  _id: ObjectId("..."),
  productId: ObjectId("prod1"),
  author: "Alice",
  rating: 5,
  text: "Great laptop! Fast shipping.",
  helpful: 42,
  date: ISODate("2024-01-10")
}
```

#### Computed Pattern

Pre-calculate expensive operations:

```javascript
// Without computed pattern (expensive query)
db.orders.aggregate([
  { $match: { userId: ObjectId("user1") } },
  { $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" },
      orderCount: { $sum: 1 }
    }
  }
])

// With computed pattern
{
  _id: ObjectId("user1"),
  name: "John Doe",
  email: "john@example.com",
  // Pre-computed values (updated on each order)
  stats: {
    totalSpent: 5432.10,
    orderCount: 15,
    averageOrderValue: 362.14,
    lastOrderDate: ISODate("2024-01-20")
  }
}

// Update on new order
db.users.updateOne(
  { _id: ObjectId("user1") },
  {
    $inc: {
      "stats.totalSpent": 99.99,
      "stats.orderCount": 1
    },
    $set: {
      "stats.lastOrderDate": new Date()
    }
  }
)
```

#### Bucket Pattern

Group related data to avoid large arrays:

```javascript
// Without bucketing (can grow beyond 16MB)
{
  _id: ObjectId("sensor1"),
  readings: [
    { temp: 72, time: ISODate("...") },
    { temp: 73, time: ISODate("...") },
    // ... millions of readings
  ]
}

// With bucketing (group by hour/day)
{
  _id: ObjectId("..."),
  sensorId: ObjectId("sensor1"),
  date: ISODate("2024-01-15T10:00:00Z"),
  bucketSize: "hourly",
  readings: [
    { temp: 72, time: ISODate("2024-01-15T10:01:00Z") },
    { temp: 73, time: ISODate("2024-01-15T10:02:00Z") },
    // ... up to 1 hour of readings
  ],
  stats: {
    min: 70,
    max: 75,
    avg: 72.5,
    count: 60
  }
}
```

#### Attribute Pattern

Handle products with varying attributes:

```javascript
// Bad: Sparse schema
{
  _id: ObjectId("laptop1"),
  name: "Laptop",
  screenSize: 15.6,
  ram: 16,
  storage: 512
}

{
  _id: ObjectId("shirt1"),
  name: "T-Shirt",
  size: "L",
  color: "blue",
  material: "cotton"
}

// Good: Attribute pattern
{
  _id: ObjectId("laptop1"),
  name: "Laptop",
  category: "electronics",
  attributes: [
    { key: "screenSize", value: 15.6, unit: "inches" },
    { key: "ram", value: 16, unit: "GB" },
    { key: "storage", value: 512, unit: "GB" }
  ]
}

{
  _id: ObjectId("shirt1"),
  name: "T-Shirt",
  category: "clothing",
  attributes: [
    { key: "size", value: "L" },
    { key: "color", value: "blue" },
    { key: "material", value: "cotton" }
  ]
}

// Create index for searching
db.products.createIndex({ "attributes.key": 1, "attributes.value": 1 })

// Query
db.products.find({
  "attributes": {
    $elemMatch: {
      key: "color",
      value: "blue"
    }
  }
})
```

### Document Size Limit (16MB)

**Why 16MB?**
- Performance: Keeps documents in RAM
- Network: Reasonable transfer size
- Design: Encourages good modeling

**Strategies when approaching limit**:

1. **Use references** instead of embedding
2. **GridFS** for files (explained later)
3. **Bucketing** for time-series data
4. **Subset pattern** for large arrays

**Example: Large document issue**
```javascript
// Problem: Document might exceed 16MB
{
  _id: ObjectId("movie1"),
  title: "Popular Movie",
  reviews: [
    // ... 100,000+ reviews embedded
  ]
}

// Solution: Reference pattern
// Movies collection
{
  _id: ObjectId("movie1"),
  title: "Popular Movie",
  reviewCount: 100000,
  averageRating: 4.5
}

// Reviews collection
{
  _id: ObjectId("..."),
  movieId: ObjectId("movie1"),
  userId: ObjectId("user1"),
  rating: 5,
  text: "Amazing!"
}
```


## 6. Indexes

### Understanding Index Fundamentals

**What is an index?**
An index is a data structure that improves query performance by allowing MongoDB to quickly locate documents without scanning every document in a collection.

**Analogy**: Like a book index
- Without index: Read entire book to find mentions of "MongoDB"
- With index: Jump directly to pages listed in index

**How indexes work**:
```
Collection without index:
Scan all documents: [Doc1] → [Doc2] → [Doc3] → [Doc4] → [Doc5]

Collection with index on 'email':
Index B-Tree:
    alice@...  → Doc3
    bob@...    → Doc1
    charlie@.. → Doc5
Query: email = "bob@..." → Direct lookup → Doc1
```

**Index Structure**: B-Tree (Balanced Tree)
- Sorted data structure
- Logarithmic search time: O(log n)
- 1 million documents: ~20 comparisons vs 1 million scans

[INDEXES SECTION CONTINUES - This is getting very long. Due to length, I'll create the complete file and present it]
