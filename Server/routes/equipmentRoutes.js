import express from "express";
import db from '../db/config.js';

const router = express.Router();
router.post('/', async (req, res)=>{
    const data = req.body;
    try{
        await db.query(`INSERT INTO equipments(equipment_id, name, type, description, status) VALUES (?,?,?,?,?);`,[data.id, data.name, data.type, data.desc, data.status]);
        const io = req.app.get("io");
        io.emit("equipmentAdded");
        return res.status(201).json({success:true, message:"Equipment created successfully"});
    }
    catch(error){
        console.log(error);
    }
});
router.get('/', async(req, res)=> {
    try{
        const [results] = await db.query(`SELECT * FROM equipments`);
        return res.status(200).json(results);
    }
    catch(error){
        console.log(error);
        return res.status(500).json({success:false, message:"Failed to fetch data"});
    }
})
router.delete('/:id', async(req, res)=>{
    try{
        const eqp_id =req.params.id;
        await db.query(`DELETE FROM equipments WHERE equipment_id=?`,[eqp_id]);
        const io = req.app.get("io");
        io.emit("equipmentDeleted");
        return res.send('Data deleted successfully');
    }
    catch(error){
        console.log("Deleting equipment failed", error);
    }
})
router.put('/:id', async (req, res)=>{
    try{
        const eqp_id = req.params.id;
        const data = req.body;
        console.log(data);
        await db.query(`UPDATE equipments SET equipment_id = ?, name = ?, type = ?, description = ?,
            status = ? WHERE equipment_id=?`, [data.id, data.name, data.type, data.desc, data.status,eqp_id]);
        const io = req.app.get("io");
        io.emit("equipmentUpdated");
        return res.send('Data updated successfully');
    }
    catch(error){
        console.log(error);
    }
});
export default router;