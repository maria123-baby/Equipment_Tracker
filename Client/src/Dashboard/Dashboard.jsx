import {useState} from 'react';
import '../App.css';
import CreateForm from '../Components/CreateForm/CreateForm';
import axios from 'axios';
import { useEffect } from 'react';
import editImage from '../assets/edit.svg';
import deleteImage from '../assets/trash.svg';
import io from 'socket.io-client';
import userLogo from '../assets/userlogo.png';
import Logout from '../Components/Logout/Logout';

export default function Dashboard(){
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editItem, setEditItem] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [searchBy, setSearchBy] = useState("");

  const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  };

  const fetchData = async () => {
    try{
      const response = await axios.get('http://localhost:5000/api/equipments', config,);
      setItems(response.data);
    } 
    catch(error){
        console.error(error);
    }
  };
  const user = localStorage.getItem("user");

  useEffect(() => {
    let socket = io('http://localhost:5000');
    socket.on('connect',()=>{
      console.log('Connected to server');
    });
    socket.on('equipmentAdded', () => {
      fetchData();
    });
    socket.on('equipmentUpdated', () => {
      fetchData();
    });
    socket.on('equipmentDeleted', () => {
      fetchData();
    });
    fetchData();
    return () => {
        socket.disconnect();
    };
  },[]);
  
  const handleAdd = () =>{
    setOpen(true);
    setIsEdit(false);
    setEditItem(null);
  }

  const handleDelete = async(id) =>{
    await axios.delete(`http://localhost:5000/api/equipments/${id}`, config);
    fetchData();
  }

  const handleUpdate = async(id) => {
    setOpen(true);
    setIsEdit(true);
    setEditItem(items.find(item => item.equipment_id===id));
  }
  const filteredEquipments = items.filter((item)=>{
    const filtered = String(item[searchBy]).toLowerCase().includes(searchValue.toLowerCase());
    if(filtered){
      return true
    }
    else{
      return false
    }
  });
  
  return (
  <div className="dashboard-container">
    <div className='header'>
    <h2>Dashboard</h2>
    <div className='user-logo'>
      <img className="userLogo" src={userLogo} />
      <div className="vertical-line"></div>
      <p>{user}</p>
    </div>
    <div className='logout-btn'><Logout/></div>
    </div>
    <div className='dashboard-main'>
    <div className='header'>
    <input className="search-bar" type="text" placeholder='Search by name, type or status' value={searchValue} 
    onChange={(e)=>setSearchValue(e.target.value)}/>
    <p style={{margin:"5px 10px"}}>Search By</p>
    <select className='search-options'value={searchBy} onChange={(e)=>setSearchBy(e.target.value)}>
      <option>select</option>
      <option value="name">name</option>
      <option value="type">type</option>
      <option value="status">status</option>
    </select>
    <button className='add-btn' onClick={handleAdd}>Add Equipment</button></div>
    <div className='dashboard-content'>
    {open && <CreateForm onClose={()=>setOpen(false)} isEdit={isEdit} editItem={editItem}/>}
    <table>
      <thead>
        <tr>
          <th>Equipment ID</th>
          <th>Name</th>
          <th>Type</th>
          <th>Description</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {filteredEquipments.map((item)=>{
          return (
          <tr key={item.equipment_id}>
            <td style={{width:"100px"}}>{item.equipment_id}</td>
            <td style={{width:"150px"}}>{item.name}</td>
            <td style={{width:"150px"}}>{item.type}</td>
            <td style={{width:"300px"}}>{item.description}</td>
            <td style={{width:"100px"}}><div className={`status {${item.status}`}>{item.status}</div></td>
            <td style={{width:"100px"}}>
              <button className='btn' onClick={()=>handleUpdate(item.equipment_id)}><img src={editImage}/></button>
              <button className='btn' onClick={()=>handleDelete(item.equipment_id)}><img src={deleteImage}/></button>
            </td>
          </tr>)
        })}
      </tbody>
    </table>
    </div>
    </div>
  </div>);
}