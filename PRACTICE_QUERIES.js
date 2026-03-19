// ═══════════════════════════════════════════════════════════════════════════
// MONGODB PRACTICE QUERIES — 100+ Queries Across All 20 Collections
// Database: sample_learning_db
// Import the JSON files first, then run these in Compass or mongosh
// ═══════════════════════════════════════════════════════════════════════════

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 1: BASIC CRUD & FILTERING
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q1. Find all active admin users
db.users.find({ role: "admin", status: "active" })

// Q2. Find users from Mumbai or Delhi, sorted by name
db.users.find({ "address.city": { $in: ["Mumbai", "Delhi"] } }).sort({ name: 1 })

// Q3. Find users who have verified email AND phone
db.users.find({ email_verified: true, phone_verified: true }).count()

// Q4. Find users with loyalty points over 5000
db.users.find({ "stats.loyalty_points": { $gt: 5000 } }).sort({ "stats.loyalty_points": -1 })

// Q5. Find products between ₹500 and ₹5000 with stock > 0
db.products.find({ price: { $gte: 500, $lte: 5000 }, stock: { $gt: 0 } })

// Q6. Find Electronics products with rating >= 4.0
db.products.find({ category_name: "Electronics", "ratings.average": { $gte: 4.0 } }).sort({ "ratings.average": -1 })

// Q7. Find products with "bestseller" tag that are on sale
db.products.find({ tags: "bestseller", discount_pct: { $gt: 10 } })

// Q8. Find orders with total above ₹10000 that are delivered
db.orders.find({ "pricing.total": { $gt: 10000 }, status: "delivered" })

// Q9. Find all orders where coupon was applied
db.orders.find({ "pricing.coupon_code": { $ne: null } }).count()

// Q10. Find reviews with rating 5 that have images
db.reviews.find({ rating: 5, images: { $ne: [], $exists: true } }).count()

// Q11. Products where stock < reorder threshold (simulate with stock < 10)
db.products.find({ stock: { $lt: 10, $gt: 0 } }).sort({ stock: 1 })

// Q12. Find all users tagged as VIP
db.users.find({ tags: "vip" })

// Q13. Find employees in Engineering department earning above 2,000,000
db.employees.find({ department: "Engineering", "compensation.base_salary": { $gt: 2000000 } }).sort({ "compensation.base_salary": -1 })

// Q14. Find flights that are delayed by more than 60 minutes
db.flights.find({ delay_min: { $gt: 60 } }).sort({ delay_min: -1 })

// Q15. Find support tickets with "urgent" priority that are still open
db.support_tickets.find({ priority: "urgent", status: { $in: ["open","in_progress"] } })


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 2: PROJECTION & FIELD SELECTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q16. Get only name, email, city for all users (no _id)
db.users.find({}, { _id: 0, name: 1, email: 1, "address.city": 1 }).limit(10)

// Q17. Get product name, price, brand, rating — no full description
db.products.find({ is_active: true }, { name: 1, price: 1, brand: 1, "ratings.average": 1, discount_pct: 1 }).limit(20)

// Q18. Order summary — number, total, status, user only
db.orders.find({}, { order_number: 1, "pricing.total": 1, status: 1, user_id: 1 }).limit(15)

// Q19. Employee name and department and salary only
db.employees.find({}, { name: 1, department: 1, "compensation.base_salary": 1 }).sort({ "compensation.base_salary": -1 }).limit(10)


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 3: ARRAY QUERIES ($elemMatch, $all, $size)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q20. Find products where tags contain both "trending" and "bestseller"
db.products.find({ tags: { $all: ["trending", "bestseller"] } })

// Q21. Find employees who know both "MongoDB" and "Node.js"
db.employees.find({ skills: { $all: ["MongoDB", "Node.js"] } })

// Q22. Find events with exactly 2 sponsors
db.events.find({ sponsors: { $size: 2 } })

// Q23. Find flights with Business class seats available > 5
db.flights.find({ "seats.business.available": { $gt: 5 } })

// Q24. Find orders that contain more than 3 items
db.orders.find({ $expr: { $gt: [{ $size: "$items" }, 3] } })

// Q25. Find hotel bookings where adults >= 3
db.hotel_bookings.find({ "guests.adults": { $gte: 3 } })

// Q26. Find courses with more than 10000 enrolled students
db.courses.find({ "stats.enrolled": { $gt: 10000 } }).sort({ "stats.enrolled": -1 })

// Q27. Find coupons for the "Electronics" category
db.coupons.find({ "applicable_to.categories": "Electronics" })

// Q28. Find blog posts with exactly 5 tags
db.blog_posts.find({ $expr: { $eq: [{ $size: "$tags" }, 5] } })

// Q29. Find reviews with at least 2 images
db.reviews.find({ $expr: { $gte: [{ $size: "$images" }, 2] } })

// Q30. Find employees with AWS certification
db.employees.find({ certifications: { $regex: /AWS/i } })


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 4: AGGREGATION — $group, $count, $sum, $avg
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q31. Total revenue and order count by status
db.orders.aggregate([
  { $group: { _id: "$status", totalRevenue: { $sum: "$pricing.total" }, count: { $sum: 1 } } },
  { $sort: { totalRevenue: -1 } }
])

// Q32. Average product price by category
db.products.aggregate([
  { $group: { _id: "$category_name", avgPrice: { $avg: "$price" }, minPrice: { $min: "$price" }, maxPrice: { $max: "$price" }, count: { $sum: 1 } } },
  { $sort: { avgPrice: -1 } }
])

// Q33. Total transactions by payment method and status
db.transactions.aggregate([
  { $group: { _id: { method: "$method", status: "$status" }, total: { $sum: "$amount" }, count: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

// Q34. Average employee salary by department
db.employees.aggregate([
  { $group: { _id: "$department", avgSalary: { $avg: "$compensation.base_salary" }, maxSalary: { $max: "$compensation.base_salary" }, headcount: { $sum: 1 } } },
  { $sort: { avgSalary: -1 } }
])

// Q35. Count users by city (top 10 cities)
db.users.aggregate([
  { $group: { _id: "$address.city", userCount: { $sum: 1 } } },
  { $sort: { userCount: -1 } },
  { $limit: 10 }
])

// Q36. Product revenue from orders (unwind items)
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.product_id", totalRevenue: { $sum: "$items.total_price" }, unitsSold: { $sum: "$items.quantity" }, orderCount: { $sum: 1 } } },
  { $sort: { totalRevenue: -1 } },
  { $limit: 10 }
])

// Q37. Count reviews by rating (distribution)
db.reviews.aggregate([
  { $group: { _id: "$rating", count: { $sum: 1 }, avgHelpful: { $avg: "$helpful_votes" } } },
  { $sort: { _id: -1 } }
])

// Q38. Monthly signups trend (users created_at by month)
db.users.aggregate([
  { $group: { _id: { year: { $year: "$created_at" }, month: { $month: "$created_at" } }, signups: { $sum: 1 } } },
  { $sort: { "_id.year": 1, "_id.month": 1 } }
])

// Q39. Course enrollment stats by topic
db.courses.aggregate([
  { $group: { _id: "$topic", totalEnrolled: { $sum: "$stats.enrolled" }, avgRating: { $avg: "$stats.rating_avg" }, courseCount: { $sum: 1 } } },
  { $sort: { totalEnrolled: -1 } }
])

// Q40. Support ticket resolution time by category
db.support_tickets.aggregate([
  { $match: { status: "resolved", resolved_at: { $exists: true } } },
  { $addFields: { resolutionDays: { $dateDiff: { startDate: "$created_at", endDate: "$resolved_at", unit: "day" } } } },
  { $group: { _id: "$category", avgDays: { $avg: "$resolutionDays" }, count: { $sum: 1 } } },
  { $sort: { avgDays: 1 } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 5: $LOOKUP JOINS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q41. Orders with full user details
db.orders.aggregate([
  { $limit: 10 },
  { $lookup: { from: "users", localField: "user_id", foreignField: "_id", as: "user" } },
  { $unwind: "$user" },
  { $project: { order_number: 1, "pricing.total": 1, status: 1, "user.name": 1, "user.email": 1, "user.address.city": 1 } }
])

// Q42. Products with their category details
db.products.aggregate([
  { $lookup: { from: "categories", localField: "category_id", foreignField: "_id", as: "category" } },
  { $unwind: "$category" },
  { $project: { name: 1, price: 1, brand: 1, "ratings.average": 1, "category.name": 1, "category.icon": 1 } },
  { $limit: 20 }
])

// Q43. Reviews with product and user names
db.reviews.aggregate([
  { $limit: 20 },
  { $lookup: { from: "products", localField: "product_id", foreignField: "_id", as: "product" } },
  { $lookup: { from: "users",    localField: "user_id",    foreignField: "_id", as: "user"    } },
  { $unwind: "$product" },
  { $unwind: "$user" },
  { $project: { rating: 1, title: 1, body: 1, "product.name": 1, "user.name": 1 } }
])

// Q44. Enrollments with course and user info (3-way join)
db.enrollments.aggregate([
  { $limit: 15 },
  { $lookup: { from: "courses", localField: "course_id", foreignField: "_id", as: "course" } },
  { $lookup: { from: "users",   localField: "user_id",   foreignField: "_id", as: "user"   } },
  { $unwind: "$course" },
  { $unwind: "$user" },
  { $project: { progress_pct: 1, completed: 1, "course.title": 1, "user.name": 1, "user.email": 1 } }
])

// Q45. Support tickets with assigned employee details
db.support_tickets.aggregate([
  { $match: { assigned_to: { $ne: null } } },
  { $limit: 15 },
  { $lookup: { from: "employees",  localField: "assigned_to", foreignField: "_id", as: "agent"   } },
  { $lookup: { from: "users",      localField: "user_id",     foreignField: "_id", as: "customer"} },
  { $unwind: { path: "$agent",    preserveNullAndEmpty: true } },
  { $unwind: { path: "$customer", preserveNullAndEmpty: true } },
  { $project: { ticket_id: 1, subject: 1, priority: 1, status: 1, "agent.name": 1, "customer.name": 1 } }
])

// Q46. Inventory with product details
db.inventory.aggregate([
  { $lookup: { from: "products", localField: "product_id", foreignField: "_id", as: "product" } },
  { $unwind: "$product" },
  { $project: { warehouse: 1, quantity: 1, available: 1, "product.name": 1, "product.category_name": 1, unit_cost: 1 } },
  { $sort: { quantity: -1 } },
  { $limit: 20 }
])

// Q47. Flight bookings with flight info
db.flight_bookings.aggregate([
  { $limit: 10 },
  { $lookup: { from: "flights", localField: "flight_id", foreignField: "_id", as: "flight" } },
  { $unwind: "$flight" },
  { $project: { pnr: 1, seat_class: 1, "pricing.total": 1, "flight.flight_number": 1, "flight.airline": 1, "flight.departure.airport": 1, "flight.arrival.airport": 1 } }
])

// Q48. Hotel bookings with hotel details
db.hotel_bookings.aggregate([
  { $limit: 10 },
  { $lookup: { from: "hotels", localField: "hotel_id", foreignField: "_id", as: "hotel" } },
  { $unwind: "$hotel" },
  { $project: { booking_ref: 1, room_type: 1, "pricing.total": 1, "hotel.name": 1, "hotel.stars": 1, "hotel.address.city": 1 } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 6: ADVANCED AGGREGATION PIPELINES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q49. Customer Lifetime Value (CLV) — top 20 customers
db.orders.aggregate([
  { $match: { status: { $in: ["delivered", "completed"] } } },
  { $group: {
    _id: "$user_id",
    totalSpent:  { $sum: "$pricing.total" },
    orderCount:  { $sum: 1 },
    avgOrder:    { $avg: "$pricing.total" },
    firstOrder:  { $min: "$created_at" },
    lastOrder:   { $max: "$created_at" }
  }},
  { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
  { $unwind: "$user" },
  { $project: { "user.name": 1, "user.email": 1, totalSpent: { $round: ["$totalSpent", 2] }, orderCount: 1, avgOrder: { $round: ["$avgOrder", 2] } } },
  { $sort: { totalSpent: -1 } },
  { $limit: 20 }
])

// Q50. Sales funnel — analytics events conversion
db.analytics_events.aggregate([
  { $group: { _id: "$event", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
])

// Q51. Product revenue with rating and join
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.product_id", totalRevenue: { $sum: "$items.total_price" }, unitsSold: { $sum: "$items.quantity" } } },
  { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
  { $unwind: "$product" },
  { $lookup: { from: "reviews", localField: "_id", foreignField: "product_id", as: "reviews" } },
  { $addFields: { reviewCount: { $size: "$reviews" }, avgRating: { $avg: "$reviews.rating" } } },
  { $project: { "product.name": 1, "product.category_name": 1, totalRevenue: { $round: ["$totalRevenue",2] }, unitsSold: 1, reviewCount: 1, avgRating: { $round: ["$avgRating",1] } } },
  { $sort: { totalRevenue: -1 } },
  { $limit: 15 }
])

// Q52. Cohort analysis — user signup month vs orders placed
db.users.aggregate([
  { $addFields: { signup_month: { $dateToString: { format: "%Y-%m", date: "$created_at" } } } },
  { $lookup: { from: "orders", localField: "_id", foreignField: "user_id", as: "orders" } },
  { $addFields: { orderCount: { $size: "$orders" }, totalSpent: { $sum: "$orders.pricing.total" } } },
  { $group: {
    _id: "$signup_month",
    users: { $sum: 1 },
    usersWithOrders: { $sum: { $cond: [{ $gt: ["$orderCount", 0] }, 1, 0] } },
    avgOrdersPerUser: { $avg: "$orderCount" },
    totalRevenue: { $sum: "$totalSpent" }
  }},
  { $addFields: { conversionRate: { $round: [{ $multiply: [{ $divide: ["$usersWithOrders","$users"] }, 100] }, 1] } } },
  { $sort: { _id: 1 } }
])

// Q53. Department headcount, avg salary, performance rating
db.employees.aggregate([
  { $group: {
    _id: "$department",
    headcount:    { $sum: 1 },
    avgSalary:    { $avg: "$compensation.base_salary" },
    totalPayroll: { $sum: "$compensation.base_salary" },
    avgPerfRating:{ $avg: "$performance.last_rating" },
    seniorCount:  { $sum: { $cond: [{ $in: ["$level", ["Senior","Lead","Principal"]] }, 1, 0] } }
  }},
  { $addFields: { avgSalary: { $round: ["$avgSalary", 0] }, totalPayroll: { $round: ["$totalPayroll",0] } } },
  { $sort: { headcount: -1 } }
])

// Q54. Hotel revenue by city
db.hotel_bookings.aggregate([
  { $match: { "payment.status": "paid" } },
  { $lookup: { from: "hotels", localField: "hotel_id", foreignField: "_id", as: "hotel" } },
  { $unwind: "$hotel" },
  { $group: { _id: "$hotel.address.city", totalRevenue: { $sum: "$pricing.total" }, bookings: { $sum: 1 }, avgStay: { $avg: "$dates.nights" } } },
  { $sort: { totalRevenue: -1 } }
])

// Q55. Flight route popularity and avg fare
db.flight_bookings.aggregate([
  { $lookup: { from: "flights", localField: "flight_id", foreignField: "_id", as: "flight" } },
  { $unwind: "$flight" },
  { $group: {
    _id: { from: "$flight.departure.airport", to: "$flight.arrival.airport" },
    bookings: { $sum: 1 },
    avgFare:  { $avg: "$pricing.total" },
    airlines: { $addToSet: "$flight.airline" }
  }},
  { $sort: { bookings: -1 } },
  { $limit: 15 }
])

// Q56. Inventory value by warehouse
db.inventory.aggregate([
  { $addFields: { stockValue: { $multiply: ["$quantity", "$unit_cost"] } } },
  { $group: { _id: "$warehouse", totalItems: { $sum: "$quantity" }, totalValue: { $sum: "$stockValue" }, skuCount: { $sum: 1 } } },
  { $sort: { totalValue: -1 } }
])

// Q57. Course completion rate and revenue
db.enrollments.aggregate([
  { $group: {
    _id: "$course_id",
    totalStudents: { $sum: 1 },
    completed:     { $sum: { $cond: ["$completed", 1, 0] } },
    totalRevenue:  { $sum: "$payment.amount" },
    avgProgress:   { $avg: "$progress_pct" }
  }},
  { $lookup: { from: "courses", localField: "_id", foreignField: "_id", as: "course" } },
  { $unwind: "$course" },
  { $addFields: {
    completionRate: { $round: [{ $multiply: [{ $divide: ["$completed","$totalStudents"] }, 100] }, 1] }
  }},
  { $project: { "course.title": 1, "course.topic": 1, totalStudents: 1, completionRate: 1, totalRevenue: { $round: ["$totalRevenue",2] } } },
  { $sort: { completionRate: -1 } }
])

// Q58. Transaction fraud analysis
db.transactions.aggregate([
  { $group: {
    _id: "$status",
    count:         { $sum: 1 },
    totalAmount:   { $sum: "$amount" },
    fraudCount:    { $sum: { $cond: ["$fraud_flag", 1, 0] } },
    avgRiskScore:  { $avg: "$risk_score" }
  }},
  { $sort: { count: -1 } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 7: $BUCKET, $FACET, $DENSIFY (Atlas / Mongo 5.0+)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q59. Price range buckets for products
db.products.aggregate([
  { $bucket: {
    groupBy: "$price",
    boundaries: [0, 500, 1000, 5000, 10000, 50000, 150000],
    default: "150000+",
    output: { count: { $sum: 1 }, avgRating: { $avg: "$ratings.average" }, avgDiscount: { $avg: "$discount_pct" } }
  }}
])

// Q60. Salary distribution buckets for employees
db.employees.aggregate([
  { $bucket: {
    groupBy: "$compensation.base_salary",
    boundaries: [0, 500000, 1000000, 2000000, 3000000, 5000000],
    default: "5M+",
    output: { count: { $sum: 1 }, avgRating: { $avg: "$performance.last_rating" }, departments: { $addToSet: "$department" } }
  }}
])

// Q61. Order value bucket analysis
db.orders.aggregate([
  { $bucketAuto: { groupBy: "$pricing.total", buckets: 5, output: { count: { $sum: 1 }, avgTotal: { $avg: "$pricing.total" } } } }
])

// Q62. $facet — multi-dimensional product analysis in one query
db.products.aggregate([
  { $facet: {
    "byCategory": [
      { $group: { _id: "$category_name", count: { $sum: 1 }, avgPrice: { $avg: "$price" } } },
      { $sort: { count: -1 } }
    ],
    "byBrand": [
      { $group: { _id: "$brand", count: { $sum: 1 }, avgRating: { $avg: "$ratings.average" } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ],
    "priceRanges": [
      { $bucket: { groupBy: "$price", boundaries: [0,1000,5000,15000,50000,150000], default: "150K+", output: { count: { $sum: 1 } } } }
    ],
    "topRated": [
      { $match: { "ratings.count": { $gt: 100 } } },
      { $sort: { "ratings.average": -1 } },
      { $limit: 5 },
      { $project: { name: 1, price: 1, "ratings.average": 1, brand: 1 } }
    ]
  }}
])

// Q63. $facet on orders — complete dashboard in one query
db.orders.aggregate([
  { $facet: {
    "statusBreakdown": [
      { $group: { _id: "$status", count: { $sum: 1 }, revenue: { $sum: "$pricing.total" } } }
    ],
    "paymentMethods": [
      { $group: { _id: "$payment.method", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ],
    "monthlyRevenue": [
      { $group: { _id: { year: { $year: "$created_at" }, month: { $month: "$created_at" } }, revenue: { $sum: "$pricing.total" } } },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ],
    "topCities": [
      { $group: { _id: "$shipping.address.city", orders: { $sum: 1 } } },
      { $sort: { orders: -1 } }, { $limit: 5 }
    ]
  }}
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 8: $WINDOW FUNCTIONS (MongoDB 5.0+)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q64. Rank employees by salary within department (window function)
db.employees.aggregate([
  { $setWindowFields: {
    partitionBy: "$department",
    sortBy:      { "compensation.base_salary": -1 },
    output: {
      salaryRank:      { $rank: {} },
      deptAvgSalary:   { $avg: "$compensation.base_salary", window: { documents: ["unbounded","unbounded"] } },
      salaryPercentile:{ $percentile: { p: [0.5, 0.75, 0.9], method: "approximate" }, window: { documents: ["unbounded","unbounded"] } }
    }
  }},
  { $project: { name: 1, department: 1, "compensation.base_salary": 1, salaryRank: 1, deptAvgSalary: { $round: ["$deptAvgSalary",0] } } },
  { $sort: { department: 1, salaryRank: 1 } }
])

// Q65. Running total of orders by date
db.orders.aggregate([
  { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$created_at" } }, dailyRevenue: { $sum: "$pricing.total" }, dailyOrders: { $sum: 1 } } },
  { $sort: { _id: 1 } },
  { $setWindowFields: {
    sortBy: { _id: 1 },
    output: {
      runningTotal:  { $sum: "$dailyRevenue", window: { documents: ["unbounded","current"] } },
      movingAvg7Day: { $avg: "$dailyRevenue", window: { documents: [-6, "current"] } }
    }
  }},
  { $limit: 30 }
])

// Q66. Product rank within category by revenue
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.product_id", totalRevenue: { $sum: "$items.total_price" } } },
  { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
  { $unwind: "$product" },
  { $setWindowFields: {
    partitionBy: "$product.category_name",
    sortBy:      { totalRevenue: -1 },
    output: { rankInCategory: { $rank: {} } }
  }},
  { $match: { rankInCategory: { $lte: 3 } } },
  { $project: { "product.name": 1, "product.category_name": 1, totalRevenue: { $round: ["$totalRevenue",2] }, rankInCategory: 1 } },
  { $sort: { "product.category_name": 1, rankInCategory: 1 } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 9: TEXT SEARCH & REGEX
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q67. Full-text search on products (requires text index)
// First create index: db.products.createIndex({ name: "text", description: "text", tags: "text" })
db.products.find({ $text: { $search: "keyboard gaming mechanical" } }, { score: { $meta: "textScore" } }).sort({ score: { $meta: "textScore" } }).limit(10)

// Q68. Regex search for product names containing "Pro"
db.products.find({ name: { $regex: /pro/i } }).limit(10)

// Q69. Search blog posts by keyword in title
db.blog_posts.find({ title: { $regex: /mongodb/i } }, { title: 1, author_name: 1, "stats.views": 1 })

// Q70. Find users whose email ends with gmail.com
db.users.find({ email: { $regex: /@gmail\.com$/ } }).count()

// Q71. Find employees whose name starts with 'R'
db.employees.find({ name: { $regex: /^R/i } }).sort({ name: 1 })


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 10: $GRAPHLOOKUP — Hierarchical Data
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q72. Employee org chart — who reports to whom (up to 5 levels)
db.employees.aggregate([
  { $match: { manager_id: null } },   // start from top-level (no manager)
  { $limit: 5 },
  { $graphLookup: {
    from:             "employees",
    startWith:        "$_id",
    connectFromField: "_id",
    connectToField:   "manager_id",
    as:               "directReports",
    maxDepth:         3,
    depthField:       "level"
  }},
  { $project: { name: 1, job_title: 1, department: 1, reportCount: { $size: "$directReports" } } }
])

// Q73. Find complete reporting chain for a random employee
db.employees.aggregate([
  { $limit: 1 },
  { $graphLookup: {
    from:             "employees",
    startWith:        "$manager_id",
    connectFromField: "manager_id",
    connectToField:   "_id",
    as:               "reportingChain",
    maxDepth:         5,
    depthField:       "depth"
  }},
  { $project: { name: 1, job_title: 1, "reportingChain.name": 1, "reportingChain.job_title": 1, "reportingChain.depth": 1 } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 11: UPDATE OPERATIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q74. Increment view count on all published blog posts
db.blog_posts.updateMany({ status: "published" }, { $inc: { "stats.views": 1 } })

// Q75. Add "premium" tag to all products above ₹50,000
db.products.updateMany({ price: { $gt: 50000 } }, { $addToSet: { tags: "premium" } })

// Q76. Set all "shipped" orders older than 30 days to "delivered"
db.orders.updateMany(
  { status: "shipped", created_at: { $lt: new Date(Date.now() - 30*24*60*60*1000) } },
  { $set: { status: "delivered", "shipping.delivered_at": new Date() } }
)

// Q77. Upsert: update user loyalty points or create entry
db.users.updateOne(
  { _id: ObjectId("REPLACE_WITH_ACTUAL_ID") },
  { $inc: { "stats.loyalty_points": 500 }, $set: { updated_at: new Date() } },
  { upsert: false }
)

// Q78. Array update: update price of specific item in order
db.orders.updateOne(
  { _id: ObjectId("REPLACE_WITH_ACTUAL_ID"), "items.sku": "SKU-12345" },
  { $set: { "items.$.unit_price": 999 } }
)

// Q79. Update nested array element using arrayFilters
db.orders.updateMany(
  { "items.quantity": { $gt: 3 } },
  { $set: { "items.$[elem].bulk_discount": 0.1 } },
  { arrayFilters: [{ "elem.quantity": { $gt: 3 } }] }
)

// Q80. Remove a field from all documents
db.analytics_events.updateMany({}, { $unset: { "__v": "" } })


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 12: INDEXING COMMANDS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q81. Create useful indexes for this dataset

// Users
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ "address.city": 1, role: 1 })
db.users.createIndex({ created_at: -1 })
db.users.createIndex({ "stats.loyalty_points": -1 })

// Products
db.products.createIndex({ category_id: 1, price: 1 })
db.products.createIndex({ "ratings.average": -1, "ratings.count": -1 })
db.products.createIndex({ name: "text", description: "text", tags: "text" }, { weights: { name: 10, tags: 5, description: 1 } })
db.products.createIndex({ is_active: 1, is_featured: -1 })
db.products.createIndex({ brand: 1, category_name: 1 })

// Orders
db.orders.createIndex({ user_id: 1, created_at: -1 })
db.orders.createIndex({ status: 1, created_at: -1 })
db.orders.createIndex({ "payment.status": 1 })
db.orders.createIndex({ order_number: 1 }, { unique: true })

// Reviews
db.reviews.createIndex({ product_id: 1, rating: -1 })
db.reviews.createIndex({ user_id: 1, created_at: -1 })

// Analytics
db.analytics_events.createIndex({ user_id: 1, timestamp: -1 })
db.analytics_events.createIndex({ event: 1, timestamp: -1 })
db.analytics_events.createIndex({ timestamp: -1 }, { expireAfterSeconds: 7776000 }) // TTL: 90 days

// Transactions
db.transactions.createIndex({ user_id: 1, created_at: -1 })
db.transactions.createIndex({ status: 1, created_at: -1 })
db.transactions.createIndex({ transaction_id: 1 }, { unique: true })

// Q82. Check index usage with explain
db.products.find({ category_name: "Electronics", "ratings.average": { $gte: 4.0 } }).explain("executionStats")

// Q83. List all indexes on a collection
db.orders.getIndexes()

// Q84. Check collection stats
db.orders.stats()


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 13: GEOSPATIAL (if you add coordinates)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q85. Create 2dsphere index on hotels
db.hotels.createIndex({ "address.location": "2dsphere" })

// First add GeoJSON location to hotels
db.hotels.updateMany(
  {},
  [{ $set: { "address.location": {
    type: "Point",
    coordinates: ["$address.lng", "$address.lat"]
  }}}]
)

// Q86. Find hotels within 50km of Mumbai (72.8777, 19.0760)
db.hotels.find({
  "address.location": {
    $near: {
      $geometry: { type: "Point", coordinates: [72.8777, 19.0760] },
      $maxDistance: 50000
    }
  }
})


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 14: CHANGE STREAMS (Run in mongosh on a replica set / Atlas)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q87. Watch for new orders in real-time
const orderStream = db.orders.watch([
  { $match: { operationType: "insert" } }
], { fullDocument: "updateLookup" })

while (orderStream.hasNext()) {
  const change = orderStream.next()
  print("New order:", change.fullDocument.order_number)
}

// Q88. Watch for payment status changes
const paymentStream = db.orders.watch([
  { $match: { operationType: "update", "updateDescription.updatedFields.payment.status": "paid" } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 15: ATLAS SEARCH (requires Atlas Search index)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q89. Atlas full-text search on products (create Atlas Search index first)
db.products.aggregate([
  { $search: {
    index: "default",
    text: { query: "wireless keyboard gaming", path: ["name", "description", "tags"] }
  }},
  { $addFields: { score: { $meta: "searchScore" } } },
  { $sort: { score: -1 } },
  { $limit: 10 },
  { $project: { name: 1, price: 1, brand: 1, score: 1 } }
])

// Q90. Fuzzy search (handles typos)
db.products.aggregate([
  { $search: {
    text: { query: "mechanicall keyborad", path: "name", fuzzy: { maxEdits: 2 } }
  }},
  { $limit: 5 },
  { $project: { name: 1, price: 1 } }
])

// Q91. Autocomplete search
db.products.aggregate([
  { $search: {
    autocomplete: { query: "mec", path: "name", fuzzy: { maxEdits: 1 } }
  }},
  { $limit: 5 },
  { $project: { name: 1 } }
])

// Q92. Compound search with filter and boost
db.products.aggregate([
  { $search: {
    compound: {
      must:   [{ text: { query: "laptop", path: "name" } }],
      filter: [{ range: { path: "price", gte: 50000, lte: 200000 } }],
      should: [{ text: { query: "Apple MacBook", path: "name", score: { boost: { value: 3 } } } }]
    }
  }},
  { $limit: 10 },
  { $project: { name: 1, price: 1, brand: 1, score: { $meta: "searchScore" } } }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 16: TRANSACTIONS (requires replica set / Atlas)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q93. Multi-collection atomic transaction
const session = db.getMongo().startSession()
session.startTransaction()
try {
  const db2 = session.getDatabase("sample_learning_db")
  db2.orders.insertOne({ order_number: "ORD-TEST-001", status: "pending", "pricing.total": 1999 }, { session })
  db2.users.updateOne({ _id: ObjectId("REPLACE_ID") }, { $inc: { "stats.total_orders": 1 } }, { session })
  db2.transactions.insertOne({ type: "purchase", amount: 1999, status: "success" }, { session })
  session.commitTransaction()
  print("Transaction committed")
} catch(e) {
  session.abortTransaction()
  print("Transaction aborted:", e.message)
} finally {
  session.endSession()
}


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 17: AGGREGATION WITH $MERGE AND $OUT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q94. Materialize daily sales summary to a new collection
db.orders.aggregate([
  { $group: {
    _id: { $dateToString: { format: "%Y-%m-%d", date: "$created_at" } },
    totalRevenue: { $sum: "$pricing.total" },
    orderCount:   { $sum: 1 },
    avgOrder:     { $avg: "$pricing.total" }
  }},
  { $addFields: { date: "$_id", computed_at: new Date() } },
  { $merge: { into: "daily_sales_summary", on: "date", whenMatched: "replace", whenNotMatched: "insert" } }
])

// Q95. Export top products to a separate collection
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.product_id", totalRevenue: { $sum: "$items.total_price" } } },
  { $sort: { totalRevenue: -1 } },
  { $limit: 50 },
  { $out: "top_50_products_by_revenue" }
])


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 18: USEFUL ADMIN COMMANDS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Q96. Count all documents in every collection
db.getCollectionNames().forEach(col => {
  print(col + ": " + db[col].countDocuments() + " docs")
})

// Q97. Get total database size
db.stats()

// Q98. Find duplicate emails in users collection
db.users.aggregate([
  { $group: { _id: "$email", count: { $sum: 1 } } },
  { $match: { count: { $gt: 1 } } },
  { $sort: { count: -1 } }
])

// Q99. Find products with no reviews
db.products.aggregate([
  { $lookup: { from: "reviews", localField: "_id", foreignField: "product_id", as: "reviews" } },
  { $match: { reviews: { $size: 0 } } },
  { $project: { name: 1, category_name: 1, "ratings.count": 1 } },
  { $limit: 20 }
])

// Q100. Users who enrolled in courses but never placed an order
db.users.aggregate([
  { $lookup: { from: "orders",      localField: "_id", foreignField: "user_id", as: "orders"      } },
  { $lookup: { from: "enrollments", localField: "_id", foreignField: "user_id", as: "enrollments" } },
  { $match: { $expr: { $and: [{ $gt: [{ $size: "$enrollments" }, 0] }, { $eq: [{ $size: "$orders" }, 0] }] } } },
  { $project: { name: 1, email: 1, enrollmentCount: { $size: "$enrollments" } } },
  { $limit: 20 }
])
