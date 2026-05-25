import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://127.0.0.1:8000/api'

function App() {
  const [siswa, setSiswa] = useState([])
  const [form, setForm] = useState({ nama: '', kelas: '' })
  const [loading, setLoading] = useState(false)
  const [editId, setEditId] = useState(null)

  const fetchSiswa = () => {
    setLoading(true)
    axios.get(`${API_URL}/siswa`)
      .then(res => {
        setSiswa(res.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  useEffect(() => {
    fetchSiswa()
  }, [])

  const simpan = () => {
    if (!form.nama.trim() || !form.kelas.trim()) {  
      alert('Nama dan kelas wajib diisi!')
      return
    }

    if (editId) {
      axios.put(`${API_URL}/siswa/${editId}`, form)
        .then(() => {
          fetchSiswa()
          setForm({ nama: '', kelas: '' })
          setEditId(null)
        })
    } else {
      axios.post(`${API_URL}/siswa`, form)
        .then(() => {
          fetchSiswa()
          setForm({ nama: '', kelas: '' })
        })
    }
  }

  const mulaiEdit = (s) => {
    setForm({ nama: s.nama, kelas: s.kelas })
    setEditId(s.id)
  }

  const hapus = (id) => {
    if (!window.confirm('Yakin mau hapus?')) return
    axios.delete(`${API_URL}/siswa/${id}`)
      .then(() => fetchSiswa())
  }

  const batal = () => {
    setForm({ nama: '', kelas: '' })
    setEditId(null)
  }

  return (
    <div className="container">
      <h1>🎓 Data Siswa</h1>

      <div className="form-card">
        <h3>{editId ? '✏️ Edit Siswa' : '➕ Tambah Siswa'}</h3>
        <div className="form-row">
          <input
            placeholder="Nama siswa"
            value={form.nama}
            onChange={e => setForm({ ...form, nama: e.target.value })}
          />
          <input
            placeholder="Kelas (contoh: XI RPL 1)"
            value={form.kelas}
            onChange={e => setForm({ ...form, kelas: e.target.value })}
          />
          <button onClick={simpan} className="btn-simpan">
            {editId ? 'Update' : 'Simpan'}
          </button>
          {editId && (
            <button onClick={batal} className="btn-batal">Batal</button>
          )}
        </div>
      </div>

      {loading ? (
        <p className="info">Memuat data...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Kelas</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {siswa.length === 0 ? (
              <tr>
                <td colSpan="4" className="info">Belum ada data siswa.</td>
              </tr>
            ) : (
              siswa.map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td>{s.nama}</td>
                  <td>{s.kelas}</td>
                  <td>
                    <button className="btn-edit" onClick={() => mulaiEdit(s)}>Edit</button>
                    <button className="btn-hapus" onClick={() => hapus(s.id)}>Hapus</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App