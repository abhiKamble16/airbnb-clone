const mongoose = require("mongoose");
const path = require("path");
const intData = require("./data.js");
const Listing = require("../modules/listing.js");
const User = require("../modules/user.js");

// Load environment variables from the parent directory
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const mongodbURL = process.env.ATLASDB_URL || process.env.MONGODB_URI || "mongodb://abhijeetkamble2412_db_user:PXJ2LGVPKCevIwXb@ac-edd44su-shard-00-00.rmfrzf6.mongodb.net:27017,ac-edd44su-shard-00-01.rmfrzf6.mongodb.net:27017,ac-edd44su-shard-00-02.rmfrzf6.mongodb.net:27017/AirBnb?ssl=true&replicaSet=atlas-awku3a-shard-0&authSource=admin&appName=AirBnb";

main()
  .then(() => {
    console.log("Connected to DB successfully for seeding");
    return initData();
  })
  .then(() => {
    console.log("Data seeding finished successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Error during DB connection or seeding:", err);
    mongoose.connection.close();
  });

async function main() {
  await mongoose.connect(mongodbURL);
}

const initData = async () => {
  // Clear existing listings
  await Listing.deleteMany({});
  console.log("Cleared existing listings.");

  // Check if a default admin user exists, or create one
  let defaultOwner = await User.findOne({ username: "admin" });
  if (!defaultOwner) {
    console.log("No default owner 'admin' found. Creating one...");
    const admin = new User({ email: "admin@gmail.com", username: "admin" });
    defaultOwner = await User.register(admin, "admin123");
    console.log("Default admin owner registered successfully.");
  }

  // Map data to match schema (convert image URL to object format, assign owner ID)
  const mappedData = intData.data.map((obj) => ({
    ...obj,
    image: {
      url: obj.image,
      filename: "listingimage"
    },
    owner: defaultOwner._id,
  }));

  // Insert listings
  await Listing.insertMany(mappedData);
  console.log(`Successfully seeded ${mappedData.length} listings!`);
};