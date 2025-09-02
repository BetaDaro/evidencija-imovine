import React, { useEffect, useState } from 'react';
import { api, url } from '../api';

type Category = { id: number; name: string };
type Location  = { id: number; name: string };
type Employee  = { id: number; fullName: string };
type Asset = {
  id: number;
  name: string;
  value: number;
  categoryId: number;
  locationId?: number | null;
  employeeId?: number | null;
};

type FormState = {
  id?: number;
  name: string;
  value: string;          // unos kao string zbog validacije (0.00, bez vodeće nule)
  categoryId: string;
  locationId: string;
  employeeId: string;
};

const emptyForm: FormState = {
  name: '',
  value: '',
  categoryId: '',
  locationId: '',
  employeeId: ''
};

export default function AssetsPage() {
  const [items, setItems] = useState<Asset[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [categories, setCategories] = useState<Category[]>([]);
  const [locations, setLocations]   = useState<Location[]>([]);
  const [employees, setEmployees]   = useState<Employee[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);

  // Učitavanje svih listi i tablice; koristimo Promise.allSettled da dropdowni
  // rade čak i ako /api/assets trenutno vrati grešku.
  useEffect(() => {
    (async () => {
      setError(null);
      try {
        const [a, c, l, e] = await Promise.allSettled([
          api.get(url('/api/assets')),
          api.get(url('/api/categories')),
          api.get(url('/api/locations')),
          api.get(url('/api/employees')),
        ]);

        if (a.status === 'fulfilled') setItems(a.value.data);
        if (c.status === 'fulfilled') setCategories(c.value.data);
        if (l.status === 'fulfilled') setLocations(l.value.data);
        if (e.status === 'fulfilled') setEmployees(e.value.data);

        if (a.status === 'rejected') {
          // prikaži kratku poruku, ali ne ruši dropdown-e
          setError('Greška: popis imovine trenutno nije dostupan.');
        }
      } catch (ex: any) {
        setError(ex?.message ?? 'Neočekivana greška.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Validacija iznosa – bez vodeće nule, najviše 2 decimale
  const onValueChange = (v: string) => {
    v = v.replace(',', '.');
    if (!/^\d*\.?\d{0,2}$/.test(v)) return;       // max 2 decimale
    if (/^0\d+/.test(v)) v = v.replace(/^0+/, ''); // ukloni vodeće nule
    setForm(prev => ({ ...prev, value: v }));
  };

  const resetForm = () => setForm(emptyForm);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const payload: Asset = {
      id: form.id ?? 0,
      name: form.name.trim(),
      value: parseFloat(form.value || '0'),
      categoryId: parseInt(form.categoryId),
      locationId: form.locationId ? parseInt(form.locationId) : null,
      employeeId: form.employeeId ? parseInt(form.employeeId) : null,
    };

    if (!payload.name || !payload.categoryId || isNaN(payload.value)) {
      setError('Molim ispunite Naziv, Kategoriju i ispravan Iznos.');
      return;
    }

    try {
      if (form.id) {
        await api.put(url(`/api/assets/${form.id}`), payload);
      } else {
        await api.post(url('/api/assets'), payload);
      }
      const res = await api.get(url('/api/assets'));
      setItems(res.data);
      resetForm();
    } catch (ex: any) {
      setError(ex?.response?.data?.title ?? ex?.message ?? 'Greška pri spremanju.');
    }
  };

  const editRow = (a: Asset) => {
    setForm({
      id: a.id,
      name: a.name,
      value: (a as any).value?.toString?.() ?? String(a.value ?? ''),
      categoryId: String(a.categoryId),
      locationId: a.locationId ? String(a.locationId) : '',
      employeeId: a.employeeId ? String(a.employeeId) : '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const delRow = async (id: number) => {
    if (!confirm('Obrisati stavku?')) return;
    try {
      await api.delete(url(`/api/assets/${id}`));
      setItems(prev => prev.filter(x => x.id !== id));
    } catch (ex: any) {
      setError(ex?.response?.data?.title ?? ex?.message ?? 'Greška pri brisanju.');
    }
  };

  if (loading) return <div className="container">Učitavanje…</div>;

  return (
    <div className="container">
      <h2 className="mb-3 text-success">Imovina</h2>

      {error && <div className="alert alert-danger mb-3">{error}</div>}

      <form className="row g-3 mb-4" onSubmit={submit}>
        <div className="col-md-4">
          <label className="form-label">Naziv</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Iznos (EUR)</label>
          <input
            className="form-control"
            inputMode="decimal"
            placeholder="0.00"
            value={form.value}
            onChange={(e) => onValueChange(e.target.value)}
            pattern="^\d*\.?\d{0,2}$"
            required
          />
          <div className="form-text">Bez vodeće nule (dopušteno 0.50)</div>
        </div>

        <div className="col-md-3">
          <label className="form-label">Kategorija</label>
          <select
            className="form-select"
            required
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          >
            <option value="">-- odaberi --</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Lokacija</label>
          <select
            className="form-select"
            value={form.locationId}
            onChange={(e) => setForm({ ...form, locationId: e.target.value })}
          >
            <option value="">-- nema --</option>
            {locations.map(l => (
              <option key={l.id} value={l.id}>{l.name}</option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Zaposlenik</label>
          <select
            className="form-select"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          >
            <option value="">-- nema --</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.fullName}</option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <button className="btn btn-success me-2" type="submit">
            {form.id ? 'Spremi izmjene' : 'Dodaj'}
          </button>
          {form.id && (
            <button className="btn btn-outline-secondary" type="button" onClick={resetForm}>
              Odustani
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Naziv</th>
              <th>Iznos</th>
              <th>Kategorija</th>
              <th>Lokacija</th>
              <th>Zaposlenik</th>
              <th style={{ width: 150 }}></th>
            </tr>
          </thead>
          <tbody>
            {items.map(a => (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td>{(a as any).value?.toFixed ? (a as any).value.toFixed(2) : a.value}</td>
                <td>{categories.find(c => c.id === a.categoryId)?.name}</td>
                <td>{a.locationId ? locations.find(l => l.id === a.locationId)?.name : '-'}</td>
                <td>{a.employeeId ? employees.find(e => e.id === a.employeeId)?.fullName : '-'}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-success me-2" onClick={() => editRow(a)}>Uredi</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => delRow(a.id)}>Obriši</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={6} className="text-center text-muted">Nema zapisa.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
