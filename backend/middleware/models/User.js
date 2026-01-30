const { getDB } = require("../config/db");

const UserModel = {
  
  // Get user by email
  async findByEmail(email) {
    const db = getDB();
    return db.collection("users").findOne({ email });
  },

  // Create new user
  async create(data) {
    const db = getDB();
    await db.collection("users").insertOne(data);
    return db.collection("users").findOne({ email: data.email });
  },

  // Update user by email
  async updateByEmail(email, updateData) {
    const db = getDB();
    await db.collection("users").updateOne(
      { email },
      { $set: updateData }
    );
    return db.collection("users").findOne({ email });
  },

  // Get all users
  async getAll() {
    const db = getDB();
    return db.collection("users").find({}).toArray();
  },

  // Search (admin)
  async searchUsers(query) {
    const db = getDB();
    return db.collection("users").find({
      $and: [
        {
          $or: [
            { name: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } }
          ]
        },
        { role: { $ne: "super-admin" } }
      ]
    }).toArray();
  }

};

module.exports = UserModel;
