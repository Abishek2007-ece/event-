import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';
import Input from '../../components/ui/Input'; import Select from '../../components/ui/Select'; import Button from '../../components/ui/Button'; import { useAdminData } from '../../context/AdminDataContext';

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams(); const { products, updateProduct } = useAdminData(); const product = products.find(item => item.id === id); const [form, setForm] = useState(product || {});
  const save = event => { event.preventDefault(); updateProduct(id, form); navigate('/admin/products'); };

  return (
    <div className="admin-page mx-auto max-w-2xl">
      <div>
        <p className="admin-kicker">Catalogue / Products</p><h1 className="admin-title">Edit product</h1><p className="admin-description">Update the detail and presentation of this catalogue entry.</p>
      </div>

      {!product ? (
        <EmptyState
          message="No product selected."
          ctaText="Back to Products"
          onCtaClick={() => navigate('/admin/products')}
        />
      ) : (
        <form onSubmit={save} className="admin-surface space-y-5 p-6"><Input label="Product Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><Input label="SKU" value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})}/><div className="grid gap-5 sm:grid-cols-2"><Input label="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/><Input label="Stock" type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></div><Select label="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} options={['Women','Men','Bags','Shoes','Accessories','Jewellery','Fragrance','Home','Kids'].map(value=>({label:value,value}))}/><Select label="Status" value={form.status} onChange={e=>setForm({...form,status:e.target.value})} options={['active','draft','archived'].map(value=>({label:value,value}))}/><div className="flex flex-col gap-2"><label className="admin-label">Description</label><textarea className="min-h-28 rounded-[4px] border border-[#d7d4cc] p-3 text-sm outline-none focus:border-[#9b8251]" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></div><div className="flex justify-end gap-3 border-t border-[#e4e2dc] pt-5"><button type="button" onClick={()=>navigate('/admin/products')} className="admin-button-secondary">Cancel</button><Button type="submit">Save changes</Button></div>
        </form>
      )}
    </div>
  );
}
