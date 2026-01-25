// small sample dataset for users (30 records)
const users = Array.from({ length: 30 }).map((_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? "Admin" : "User",
  status: i % 2 === 0 ? "Active" : "Inactive",
  createdAt: new Date(Date.now() - i * 86400000).toISOString().slice(0, 10),
}));

export default users;
