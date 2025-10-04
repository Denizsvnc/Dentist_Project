import mongoose from "mongoose";

export async function mongooseConnect(): Promise<void> {
  const uri =
    "mongodb+srv://thingfrithtest1_db_user:tarikbektasmongodbpass@cluster0.f1ljvcs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

  try {
    await mongoose.connect(uri);
    console.log("db baglandı");
  } catch (err) {
    console.error("MongoDB bağlantı hatası:", err);
    process.exit(1);
  }
}
