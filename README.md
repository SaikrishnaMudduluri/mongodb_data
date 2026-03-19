# MongoDB Sample Dataset — 20 Collections
## How to Import

### Option A: MongoDB Compass (GUI)
1. Open Compass → Connect to your cluster
2. Create a new database: `sample_learning_db`
3. For each collection:
   - Click "Create Collection"
   - Use "Add Data" → "Import File"
   - Select the JSON file
   - Set "File Type" to JSON (array)

### Option B: mongoimport CLI
```bash
# Replace <connection_string> with your Atlas URI
for file in *.json; do
  name="${file%.json}"
  # Strip the number prefix (01_users -> users)
  col="${name#??_}"
  mongoimport --uri="<connection_string>" \
    --db=sample_learning_db \
    --collection="$col" \
    --file="$file" \
    --jsonArray \
    --drop
  echo "Imported: $col"
done
```

### Option C: MongoDB Atlas UI
1. Navigate to your cluster → Browse Collections
2. Click "Add My Own Data"
3. Create database: `sample_learning_db`
4. Import each JSON file

---

## Collections Summary

| # | Collection | Documents | Key Use Cases |
|---|-----------|-----------|---------------|
| 01 | users | 500 | Auth, roles, preferences, stats |
| 02 | categories | 20 | Product taxonomy, hierarchy |
| 03 | products | 300 | Catalog, variants, ratings, SEO |
| 04 | orders | 800 | E-commerce, status history, items array |
| 05 | reviews | 1000 | Ratings, votes, seller responses |
| 06 | employees | 200 | HR system, org hierarchy, compensation |
| 07 | courses | 80 | EdTech, curriculum, pricing |
| 08 | enrollments | 600 | Many-to-many, progress tracking |
| 09 | blog_posts | 150 | CMS, SEO, tagging |
| 10 | comments | 800 | Nested replies, moderation |
| 11 | events | 100 | Ticketing, speakers, schedules |
| 12 | hotels | 60 | Hospitality, room types, ratings |
| 13 | hotel_bookings | 500 | Reservations, pricing breakdown |
| 14 | flights | 200 | Aviation, seats by class |
| 15 | flight_bookings | 500 | PNR, multi-passenger, addons |
| 16 | support_tickets | 400 | Helpdesk, SLA, conversation thread |
| 17 | transactions | 1000 | Payments, fraud scoring, multi-currency |
| 18 | inventory | ~700 | Warehouse management, bin locations |
| 19 | analytics_events | 2000 | Event tracking, UTM, geo |
| 20 | coupons | 100 | Discount engine, usage limits |

---

## Practice Queries

### Basic Aggregations
```javascript
// Average order value by payment method
db.orders.aggregate([
  { $group: { _id: "$payment.method", avgOrder: { $avg: "$pricing.total" }, count: { $sum: 1 } } },
  { $sort: { avgOrder: -1 } }
])

// Top 10 products by revenue
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.product_id", totalRevenue: { $sum: "$items.total_price" }, unitsSold: { $sum: "$items.quantity" } } },
  { $sort: { totalRevenue: -1 } },
  { $limit: 10 }
])

// Monthly order count and revenue trend
db.orders.aggregate([
  { $group: { _id: { year: { $year: "$created_at" }, month: { $month: "$created_at" } }, orders: { $sum: 1 }, revenue: { $sum: "$pricing.total" } } },
  { $sort: { "_id.year": 1, "_id.month": 1 } }
])
```

### $lookup Joins
```javascript
// Orders with user details
db.orders.aggregate([
  { $lookup: { from: "users", localField: "user_id", foreignField: "_id", as: "user" } },
  { $unwind: "$user" },
  { $project: { order_number: 1, "pricing.total": 1, "user.name": 1, "user.email": 1 } }
])

// Products with category names
db.products.aggregate([
  { $lookup: { from: "categories", localField: "category_id", foreignField: "_id", as: "category" } },
  { $unwind: "$category" },
  { $project: { name: 1, price: 1, "category.name": 1, "ratings.average": 1 } }
])
```

### Advanced Pipelines
```javascript
// Customer lifetime value analysis
db.orders.aggregate([
  { $match: { status: "delivered" } },
  { $group: { _id: "$user_id", totalSpent: { $sum: "$pricing.total" }, orderCount: { $sum: 1 }, avgOrder: { $avg: "$pricing.total" }, firstOrder: { $min: "$created_at" }, lastOrder: { $max: "$created_at" } } },
  { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
  { $unwind: "$user" },
  { $sort: { totalSpent: -1 } },
  { $limit: 20 }
])

// Product rating distribution
db.reviews.aggregate([
  { $group: { _id: "$product_id", avgRating: { $avg: "$rating" }, totalReviews: { $sum: 1 }, fiveStars: { $sum: { $cond: [{ $eq: ["$rating",5] }, 1, 0] } } } },
  { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
  { $unwind: "$product" },
  { $sort: { avgRating: -1 } }
])
```
