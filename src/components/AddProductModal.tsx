// src/components/AddProductModal.tsx
import React, { useState } from 'react';
import api from '../api';

export default function AddProductModal({ onClose, onAdded }: { onClose: any, onAdded: any }){
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState<File | null>(null);

  const submit = async () => {
    const fd = new FormData();
    fd.append('title', title);
    fd.append('description', desc);
    if (price) fd.append('price', price);
    if (image) fd.append('image', image);
    try {
      await api.post('/products/', fd, { headers: {'Content-Type': 'multipart/form-data'} });
      onAdded();
      onClose();
    } catch(e){
      alert('Failed to add product');
    }
  };

  return (
    <div style={{position:'fixed', left:0, right:0, top:0, bottom:0, background:'rgba(0,0,0,0.3)', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{background:'#fff', padding:16, width:400}}>
        <h3>Add product</h3>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
        <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <input type="file" accept="image/*" onChange={e=> setImage(e.target.files?.[0] ?? null)} />
        <div style={{marginTop:8}}>
          <button onClick={submit}>Add</button>
          <button onClick={onClose} style={{marginLeft:8}}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
