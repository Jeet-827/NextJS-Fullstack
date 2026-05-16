import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

let cached = global.mongoose

if (!cached) {

  cached = global.mongoose = {
    conn: null,
  }
}

const dbConnect = async () => {

  if (cached.conn) {
    return cached.conn
  }

  cached.conn = await mongoose.connect(MONGODB_URI)

  console.log("MongoDB Connected")

  return cached.conn
}

export default dbConnect