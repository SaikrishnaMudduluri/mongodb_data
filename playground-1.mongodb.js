// db.users.find({
//     role: 'admin',
//     email_verified: true,
//     phone_verified: true,
//     two_factor_enabled: true,
//     'address.state': { $regex: 'kerala', $options: 'i' }
// });

// db.orders.find().limit(1)

// db.orders.aggregate([
//   {
//     $group: {
//       _id: "$status",
//       total_price_sum: { $sum: "$pricing.total" },
//       total_records: { $sum: 1 }
//     }
//   }
// ]);

// db.orders.aggregate([
//   { $group: { _id: "$status", totalRevenue: { $sum: "$pricing.total" }, count: { $sum: 1 } } },
//   { $sort: { totalRevenue: -1 } }
// ])

// db.products.aggregate([
//   { $group: { _id: "$category_name", avgPrice: { $avg: "$price" }, minPrice: { $min: "$price" }, maxPrice: { $max: "$price" }, count: { $sum: 1 } } },
//   { $sort: { avgPrice: -1 } }
// ])

// db.transactions.aggregate([
//   { $group: { _id: { method: "$method", status: "$status" }, total: { $sum: "$amount" }, count: { $sum: 1 } } },
//   { $sort: { total: -1 } }
// ])

// db.employees.aggregate([
//   { $group: { _id: "$department", avgSalary: { $avg: "$compensation.base_salary" }, maxSalary: { $max: "$compensation.base_salary" }, headcount: { $sum: 1 } } },
//   { $sort: { avgSalary: -1 } }
// ])


// db.users.aggregate([
//     {$group: {
//         _id: '$address.city',
//         total_recards: { $sum: 1 },
//     },},
//     {$sort: { total_recards: -1, _id: 1}},
//     {$limit: 10}
// ])


// db.orders.aggregate([
//     {$unwind: '$items'},
//     {$group: {_id: '$items.product_id', total_price_sum: {$sum: '$items.total_price'}, units_sold: {$sum: '$items.quantity'} }},
//     {$sort: {total_price_sum: -1}},
//     {$limit: 2}
// ])

// db.reviews.find();

// db.reviews.aggregate([
//     {$group: {_id: '$rating', count: {$sum: 1}}},
//     {$sort: { _id: -1}}
// ])


// db.userd.aggregate([
//   { $group: { _id: { year: { $year: "$created_at" }, month: { $month: "$created_at" } }, signups: { $sum: 1 } } },
//   { $sort: { "_id.year": 1, "_id.month": 1 } }
// ]) 

// db.courses.aggregate([
//     { $group: {_id: '$topic', total_enrolment: {$sum: '$stats.enrolled'}, average_rating: {$avg: '$stats.rating_avg'}, count: {$sum: 1}}},
//     {$sort: {average_rating: -1, _id: 1}}
// ])


// db.support_tickets.find().limit(1);

// db.support_tickets.aggregate([
//     {$match: {status: 'resolved', resolved_at: {$exists: true}}},
//     {$addFields: { resolution_date: {$dateDiff: {startDate: '$created_at', endDate: '$resolved_at', unit: "day" }} }},
//     {$group: {_id: '$category', avg_resolution_date: {$avg: resolution_date}}}
// ])


// db.support_tickets.aggregate([
//   { $match: { status: "resolved", resolved_at: { $exists: true } } },
//   { $addFields: { resolutionDays: { $dateDiff: { startDate: "$created_at", endDate: "$resolved_at", unit: "day" } } } },
//   { $group: { _id: "$category", avgDays: { $avg: "$resolutionDays" }, count: { $sum: 1 } } },
//   { $sort: { avgDays: 1 } }
// ])

db.orders.aggregate([
  { $limit: 10 },
  { $lookup: { from: "users", localField: "user_id", foreignField: "_id", as: "user" } },
  { $unwind: "$user" },
  { $project: { order_number: 1, "pricing.total": 1, status: 1, "user.name": 1, "user.email": 1, "user.address.city": 1 } }
])