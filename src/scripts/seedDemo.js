const dotenv = require("dotenv");

const connectDB = require("../config/db");
const User = require("../models/User");
const FileItem = require("../models/FileItem");
const Notification = require("../models/Notification");
const SupportTicket = require("../models/SupportTicket");
const { users, files, notifications } = require("../data/demoData");
const { hashPassword } = require("../utils/hash");

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany({}),
      FileItem.deleteMany({}),
      Notification.deleteMany({}),
      SupportTicket.deleteMany({}),
    ]);

    const createdUsers = await User.create(
      users.map((user) => ({
        ...user,
        passwordHash: hashPassword(user.password),
      }))
    );

    const primaryUser = createdUsers[0];

    await FileItem.create(
      files.map((file, index) => ({
        ...file,
        owner: primaryUser._id,
        uploadedAt: new Date(Date.now() - index * 1000 * 60 * 60 * 6),
      }))
    );

    await Notification.create(
      notifications.map((notification) => ({
        ...notification,
        user: primaryUser._id,
      }))
    );

    console.log("Demo data seeded successfully.");
    console.log(`Login email: ${primaryUser.email}`);
    console.log("Login password: Curator@123");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seed();
