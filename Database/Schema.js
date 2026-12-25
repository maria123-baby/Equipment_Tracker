import db from "../Server/db/config.js"

export const createTable = async () =>{
    try{
        await db.query(`CREATE TABLE IF NOT EXISTS users(user_id INT PRIMARY KEY AUTO_INCREMENT, username VARCHAR(20), email VARCHAR(30), password VARCHAR(100));`);
        await db.query(`CREATE TABLE IF NOT EXISTS equipments(equipment_id VARCHAR(10) PRIMARY KEY, name VARCHAR(50) NOT NULL, type VARCHAR(20) NOT NULL, description TEXT, status varchar(20));`);
        
    }
    catch(error){
        console.log("Error in creating table", error);
    }
}