import mysql from 'mysql2/promise';
import dotenv from "dotenv";
dotenv.config();
const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "user@123",
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    allowPublicKeyRetrieval: true,
    waitForConnections: true
});
export const checkconnection = async() => {
    try{
        const connection = await db.getConnection();
        console.log("Database connected");
        connection.release();
    }
    catch(error){
        console.log("Error in database connection",error);
    }
}
export default db;