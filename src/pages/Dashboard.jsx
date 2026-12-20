
import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const blank = {
  brand: '',
  model: '',
  gambar: '',
  harga: '',
  warna: '',
  spesifikasi: {
    kapasitasCc: '',
    transmisi: 'Automatic',
    bahanBakar: 'Bensin'
  }
};

export default function Dashboard() {
  const { user } = useAuth();

  const [items, setItems] = useState([]);
  const [brands, setBrands] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  // Mengambil data motor dan merek dari API
  async function load() {
    try {
      const [m, b] = await Promise.all([
        api.get('/motorcycles', {
          params: { limit: 100 }
        }),
        api.get('/brands')
      ]);

      setItems(m.data.data || []);
      setBrands(b.data.data || []);

      if (!form.brand && b.data.data?.length) {
        setForm((f) => ({
          ...f,
          brand: b.data.data[0]._id
        }));
      }
    } catch (e) {
      setErr(
        e.response?.data?.message ||
        'Gagal mengambil data.'
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Mengubah nilai input form
  const update = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('spesifikasi.')) {
      const k = name.split('.')[1];

      setForm((f) => ({
        ...f,
        spesifikasi: {
          ...f.spesifikasi,
          [k]: value
        }
      }));
    } else {
      setForm((f) => ({
        ...f,
        [name]: value
      }));
    }
  };

  // Menambah atau memperbarui data motor
  async function save(e) {
    e.preventDefault();

    setMsg('');
    setErr('');

    const payload = {
      brand: form.brand,
      model: form.model.trim(),
      gambar: form.gambar.trim(),
      harga: Number(form.harga),
      warna: form.warna
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      spesifikasi: {
        ...form.spesifikasi,
        kapasitasCc: Number(
          form.spesifikasi.kapasitasCc
        )
      }
    };

    try {
      if (editing) {
        await api.put(
          `/motorcycles/${editing}`,
          payload
        );

        setMsg('Data motor berhasil diperbarui.');
      } else {
        await api.post('/motorcycles', payload);

        setMsg('Data motor berhasil ditambahkan.');
      }

      setForm({
        ...blank,
        brand: brands[0]?._id || ''
      });

      setEditing(null);

      await load();
    } catch (e) {
      setErr(
        e.response?.data?.message ||
        'Gagal menyimpan data.'
      );
    }
  }

  // Mengisi form ketika tombol Edit ditekan
  function edit(m) {
    setEditing(m._id);

    setForm({
      brand: m.brand?._id || m.brand,
      model: m.model,
      gambar: m.gambar || '',
      harga: m.harga,
      warna: (m.warna || []).join(', '),
      spesifikasi: {
        kapasitasCc:
          m.spesifikasi?.kapasitasCc || '',
        transmisi:
          m.spesifikasi?.transmisi || 'Automatic',
        bahanBakar:
          m.spesifikasi?.bahanBakar || 'Bensin'
      }
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Membatalkan proses edit
  function cancelEdit() {
    setEditing(null);

    setForm({
      ...blank,
      brand: brands[0]?._id || ''
    });

    setMsg('');
    setErr('');
  }

  // Menghapus data motor khusus admin
  async function remove(id) {
    if (!confirm('Yakin ingin menghapus data motor ini?')) {
      return;
    }

    setMsg('');
    setErr('');

    try {
      await api.delete(`/motorcycles/${id}`);

      setMsg('Data motor berhasil dihapus.');

      await load();
    } catch (e) {
      setErr(
        e.response?.data?.message ||
        'Penghapusan ditolak. Pastikan akun admin.'
      );
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">
            HALAMAN TERPROTEKSI
          </p>

          <h1>Dashboard pengelolaan</h1>

          <p className="muted">
            Login sebagai {user.nama} ({user.role}).
          </p>
        </div>
      </div>

      {/* Form tambah dan edit motor */}
      <section className="form-card">
        <h2>
          {editing ? 'Edit motor' : 'Tambah motor'}
        </h2>

        <form
          className="form-grid two"
          onSubmit={save}
        >
          <label>
            Merek
            <select
              required
              name="brand"
              value={form.brand}
              onChange={update}
            >
              <option value="">Pilih merek</option>

              {brands.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.nama}
                </option>
              ))}
            </select>
          </label>

          <label>
            Model
            <input
              required
              name="model"
              value={form.model}
              onChange={update}
            />
          </label>

          <label>
            URL gambar motor
            <input name="gambar" type="url" placeholder="https://... (opsional)" value={form.gambar} onChange={update} />
          </label>

          <label>
            Harga (Rp)
            <input
              required
              type="number"
              min="0"
              name="harga"
              value={form.harga}
              onChange={update}
            />
          </label>

          <label>
            Warna (pisahkan dengan koma)
            <input
              name="warna"
              value={form.warna}
              onChange={update}
            />
          </label>

          <label>
            Kapasitas CC
            <input
              required
              type="number"
              min="1"
              name="spesifikasi.kapasitasCc"
              value={form.spesifikasi.kapasitasCc}
              onChange={update}
            />
          </label>

          <label>
            Transmisi
            <select
              name="spesifikasi.transmisi"
              value={form.spesifikasi.transmisi}
              onChange={update}
            >
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="CVT">CVT</option>
            </select>
          </label>

          <label>
            Bahan bakar
            <input
              required
              name="spesifikasi.bahanBakar"
              value={form.spesifikasi.bahanBakar}
              onChange={update}
            />
          </label>

          <div className="actions">
            <button
              type="submit"
              className="btn"
            >
              {editing
                ? 'Simpan perubahan'
                : 'Tambah motor'}
            </button>

            {editing && (
              <button
                type="button"
                className="btn ghost"
                onClick={cancelEdit}
              >
                Batal edit
              </button>
            )}
          </div>
        </form>

        {msg && (
          <p className="notice">{msg}</p>
        )}

        {err && (
          <p className="alert">{err}</p>
        )}
      </section>

      {/* Daftar motor */}
      <div className="page-head compact">
        <h2>Daftar motor ({items.length})</h2>

        {user.role === 'admin' ? (
          <span className="tag admin">
            Admin · dapat menghapus
          </span>
        ) : (
          <span className="tag">
            User · hapus tidak diizinkan
          </span>
        )}
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Merek</th>
              <th>Harga</th>
              <th>Spesifikasi</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {items.map((m) => (
              <tr key={m._id}>
                <td>{m.model}</td>

                <td>
                  {m.brand?.nama || '-'}
                </td>

                <td>
                  Rp {Number(m.harga).toLocaleString('id-ID')}
                </td>

                <td>
                  {m.spesifikasi?.kapasitasCc} CC
                  {' · '}
                  {m.spesifikasi?.transmisi}
                </td>

                <td>
                  <button
                    type="button"
                    className="btn tiny ghost"
                    onClick={() => edit(m)}
                  >
                    Edit
                  </button>

                  {user.role === 'admin' && (
                    <button
                      type="button"
                      className="btn tiny danger"
                      onClick={() => remove(m._id)}
                    >
                      Hapus
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {!items.length && (
              <tr>
                <td colSpan="5">
                  Belum ada data motor.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
