import mongoose from 'mongoose';

const connectDB = async () => {
    try {

        const MONGODB_URI = process.env.MONGO_URI;

        await mongoose.connect(MONGODB_URI);

        console.log(' Successfully connected to MongoDB via Mongoose!');

    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        process.exit(1); // Exit process with failure
    }
};

export default connectDB;
