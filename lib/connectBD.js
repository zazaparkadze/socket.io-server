import mongoose from "mongoose"

export  async function connectDB() {
  if (mongoose.connection?.readyState === 1) {
     console.log("✅ MongoDB already connected")
    return
  }

  if (mongoose.connection?.readyState === 2) {
    console.log("⏳ MongoDB connection in progress...")
    return
  }

  try {
    await mongoose
      .connect("mongodb+srv://zazaparkadze_db_user:MMrsMvHyCdYKEK9k@cluster0.ayalhgc.mongodb.net/dataBase")
    //  .then(() => console.log("connected to mongoDB"))
  } catch (error) {
    console.log(error)
  }
}

export async function disconnectDB() {
  if (mongoose.connection?.readyState === 0) {
    console.log("✅ MongoDB already disconnected")
    return
  }

  try {
    await mongoose.disconnect()
    console.log("Disconnected from MongoDB")
  } catch (error) {
    console.log(error)
  }
}