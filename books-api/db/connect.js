import mongoose from 'mongoose';

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_DB);
        const { name, host } = mongoose.connection;
        console.log(`Database connected to ${name} on ${host}`);
    } catch (err) {
        console.error(`Database connection error: ${err.message}`);
        process.exit(1);
    }

    mongoose.connection.on('disconnected', () => {
        console.log('Database disconnected');
    });
}