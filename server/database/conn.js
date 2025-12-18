import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

export default async function connect() {
    try {
        const mongoURI = process.env.Mongodb_Url;
        
        if (!mongoURI) {
            throw new Error("Mongodb_Url environment variable is not defined");
        }

        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log("✅ Database Connected");
    } catch (error) {
        console.error("❌ Database Connection Error:", error.message);
        process.exit(1); // Exit if the database fails to connect
    }
}
