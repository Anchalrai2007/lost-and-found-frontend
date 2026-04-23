import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = process.env.REACT_APP_API;

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: "",
    date: "",
    contactInfo: ""
  });
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Fetch items
  const fetchItems = async () => {
    const res = await axios.get(API + "/items");
    setItems(res.data);
  };

  useEffect(() => {
    if (!token) return navigate("/login");
    fetchItems();
  }, []);

  // Add item
  const addItem = async () => {
    await axios.post(API + "/items", form, {
      headers: { Authorization: "Bearer " + token }
    });
    fetchItems();
  };

  // Delete item
  const deleteItem = async (id) => {
    await axios.delete(API + "/items/" + id, {
      headers: { Authorization: "Bearer " + token }
    });
    fetchItems();
  };

  // Search
  const searchItem = async () => {
    const res = await axios.get(API + "/items/search?name=" + search);
    setItems(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>

      {/* ADD ITEM */}
      <h4>Add Item</h4>
      <input className="form-control my-1" placeholder="Item Name"
        onChange={(e)=>setForm({...form, itemName:e.target.value})} />
      <input className="form-control my-1" placeholder="Description"
        onChange={(e)=>setForm({...form, description:e.target.value})} />
      
      <select className="form-control my-1"
        onChange={(e)=>setForm({...form, type:e.target.value})}>
        <option>Lost</option>
        <option>Found</option>
      </select>

      <input className="form-control my-1" placeholder="Location"
        onChange={(e)=>setForm({...form, location:e.target.value})} />
      <input className="form-control my-1" placeholder="Date"
        onChange={(e)=>setForm({...form, date:e.target.value})} />
      <input className="form-control my-1" placeholder="Contact Info"
        onChange={(e)=>setForm({...form, contactInfo:e.target.value})} />

      <button className="btn btn-primary my-2" onClick={addItem}>Add</button>

      {/* SEARCH */}
      <h4>Search</h4>
      <input className="form-control my-2"
        placeholder="Search item"
        onChange={(e)=>setSearch(e.target.value)} />

      <button className="btn btn-info" onClick={searchItem}>Search</button>

      {/* ITEMS */}
      <h4 className="mt-4">All Items</h4>

      {items.map(item => (
        <div key={item._id} className="border p-2 my-2">
          <p><b>{item.itemName}</b> ({item.type})</p>
          <p>{item.description}</p>
          <p>Location: {item.location}</p>
          <button className="btn btn-danger"
            onClick={()=>deleteItem(item._id)}>Delete</button>
        </div>
      ))}

      <button className="btn btn-dark mt-3" onClick={logout}>Logout</button>
    </div>
  );
}