import './CreateForm.css';
import { useState, useEffect } from 'react';
import axios from "axios";
function CreateForm({onClose, isEdit, editItem}) {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [desc, setDesc] = useState("");
    const [status, setStatus] = useState("");
    const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
};
    useEffect(()=>{
        if(editItem){
            setId(editItem.equipment_id || "");
            setName(editItem.name || "");
            setType(editItem.type || "");
            setDesc(editItem.description || "");
            setStatus(editItem.status || "");
        }
    },[editItem])
    const handleSubmit = async (e) =>{
        e.preventDefault();
        if(!id || !name || !type || !status){
            return;
        }
        console.log(name);
        if(isEdit){
        await axios.put(`http://localhost:5000/api/equipments/${id}`, {id, name, type, desc, status}, config);
        console.log("Update successful");
    
        }
        else{
            await axios.post("http://localhost:5000/api/equipments", {id, name, type, desc, status}, config);
        }
         onClose();
         console.log("onClose executed");
    }
    return (<div className='create-form'>
    <div className="form-container">
        <div className='form-header'><h3>{isEdit ? "Edit":"Add"} Equipment</h3>
        <button type="button" className="close-btn" onClick={onClose}>x</button></div>
        <form onSubmit={handleSubmit}>
        <div className='form-control'>
        <label>Equipment ID</label>
        <input type="text" value={id} placeholder="Eg:- ROV-101" onChange={(e)=>setId(e.target.value)}/></div>
        <div className='form-control'>
        <label>Name</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/></div>
        <div className='form-control'>
        <label>Type</label>
        <input type="text" value={type} onChange={(e)=>setType(e.target.value)}/>
        </div>
        <div className='form-control'>
        <label>Description</label>
        <input type="text" value={desc} placeholder="Optional" onChange={(e)=>setDesc(e.target.value)}/>
        </div>
        <div className='form-control'>
        <label>Status</label>
        <select value={status} onChange={(e)=>setStatus(e.target.value)}>
            <option value="Available">Available</option>
            <option value="In use">In use</option>
            <option value="Faulty">Faulty</option>
        </select>
        </div>
        <button className="add-btn" type="submit">{isEdit ? "Update" : "Add"}</button>
        </form>
    </div>
    </div>)
}

export default CreateForm;
