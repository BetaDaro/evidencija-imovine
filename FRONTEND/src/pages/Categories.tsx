import React, { useEffect, useState } from 'react';
import { api } from '../api';
type Row = { id:number; name:string; }
const empty = { id:0, name:'' };
export default function CategoriesPage(){
  const [items,setItems] = useState<Row[]>([]);
  const [form,setForm] = useState<Row>(empty);
  const load = ()=> api.get('/api/categories').then(r=>setItems(r.data));
  useEffect(()=>{ load(); },[]);
  const submit = async (e:React.FormEvent) => { e.preventDefault(); if (!form.name.trim()) return; if (form.id) await api.put(`/api/categories/${form.id}`, form); else await api.post('/api/categories', { name: form.name.trim() }); setForm(empty); load(); };
  const del = async(id:number)=>{ if(confirm('Obrisati?')){ await api.delete(`/api/categories/${id}`); load(); } };
  return (<div className='container'><h2 className='mb-3 text-success'>Kategorije</h2><form className='row g-3 mb-4' onSubmit={submit}><div className='col-md-6'><label className='form-label'>Naziv</label><input className='form-control' value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required /></div><div className='col-12'><button className='btn btn-success me-2' type='submit'>{form.id?'Spremi':'Dodaj'}</button>{form.id ? <button className='btn btn-outline-secondary' type='button' onClick={()=>setForm(empty)}>Odustani</button> : null}</div></form><table className='table table-striped'><thead><tr><th>Naziv</th><th style={{width:140}}></th></tr></thead><tbody>{items.map(x=>(<tr key={x.id}><td>{x.name}</td><td className='text-end'><button className='btn btn-sm btn-outline-success me-2' onClick={()=>setForm(x)}>Uredi</button><button className='btn btn-sm btn-outline-danger' onClick={()=>del(x.id)}>Obriši</button></td></tr>))}</tbody></table></div>);
}