import { nanoid } from 'nanoid';
import notes from '../src/notes.js';

// Handler untuk membuat/menambahkan catatan baru
export const createNote = (req, res) => {
  // 1. Mengambil data title, tags, dan body dari request body (payload) yang dikirim oleh client
  const { title = 'untitled', tags, body } = req.body;

  // 2. Membuat unique ID secara acak sepanjang 16 karakter menggunakan nanoid
  const id = nanoid(16);

  // 3. Membuat timestamp untuk waktu pembuatan catatan (ISO format)
  const createdAt = new Date().toISOString();

  // 4. Inisialisasi updatedAt dengan waktu pembuatan karena catatan baru dibuat
  const updatedAt = createdAt;

  // 5. Menyusun objek catatan baru
  const newNote = { title, tags, body, id, createdAt, updatedAt };

  // 6. Menyimpan objek catatan baru ke dalam array notes
  notes.push(newNote);

  // 7. Memvalidasi apakah catatan baru berhasil masuk ke dalam array notes berdasarkan ID-nya
  const isSuccess = notes.filter((note) => note.id === id).length > 0;

  // 8. Jika berhasil ditambahkan, kirimkan respons sukses dengan status 201 (Created)
  if (isSuccess) {
    return res.status(201).json({
      status: 'success',
      message: 'Catatan berhasil ditambahkan',
      data: { noteId: id }
    });
  }

  // 9. Jika gagal ditambahkan (misal karena masalah server), kirimkan respons gagal dengan status 500 (Internal Server Error)
  return res.status(500).json({
    status: 'fail',
    message: 'Catatan gagal ditambahkan'
  });
};

// Handler untuk mendapatkan seluruh catatan yang terdaftar
export const getNotes = (req, res) => {
  return res.json({
    status: 'success',
    data: { notes }
  });
};

// Handler untuk mendapatkan detail catatan spesifik berdasarkan ID
export const getNoteById = (req, res) => {
  // 1. Mengambil parameter ID catatan dari URL (req.params)
  const { id } = req.params;

  // 2. Mencari catatan di dalam array notes yang memiliki ID yang cocok
  const note = notes.find((n) => n.id === id);

  // 3. Jika catatan ditemukan, kirimkan respons sukses dengan data catatan
  if (note) {
    return res.json({
      status: 'success',
      data: { note }
    });
  }

  // 4. Jika catatan tidak ditemukan, kirimkan respons gagal dengan status 404 (Not Found)
  return res.status(404).json({
    status: 'fail',
    message: 'Catatan tidak ditemukan'
  });
};

// Handler untuk mengubah/memperbarui catatan berdasarkan ID
export const editNoteById = (req, res) => {
  // 1. Mengambil parameter ID catatan dari URL (req.params)
  const { id } = req.params;

  // 2. Mengambil data title, tags, dan body yang baru dari request body (payload)
  const { title, tags, body } = req.body;

  // 3. Membuat timestamp baru untuk waktu pembaruan catatan
  const updatedAt = new Date().toISOString();

  // 4. Mencari indeks catatan yang dicari di dalam array notes
  const index = notes.findIndex((n) => n.id === id);

  // 5. Jika catatan ditemukan (indeks tidak sama dengan -1)
  if (index !== -1) {
    // Memperbarui properti catatan dengan data baru serta memperbarui waktu updatedAt
    notes[index] = { ...notes[index], title, tags, body, updatedAt };

    // Kirimkan respons sukses bahwa catatan berhasil diperbarui
    return res.json({
      status: 'success',
      message: 'Catatan berhasil diperbarui'
    });
  }

  // 6. Jika catatan tidak ditemukan (indeks = -1), kirimkan respons gagal dengan status 404
  return res.status(404).json({
    status: 'fail',
    message: 'Gagal memperbarui catatan. Id tidak ditemukan'
  });
};

// Handler untuk menghapus catatan berdasarkan ID
export const deleteNoteById = (req, res) => {
  // 1. Mengambil parameter ID catatan dari URL (req.params)
  const { id } = req.params;

  // 2. Mencari indeks catatan yang dicari di dalam array notes
  const index = notes.findIndex((n) => n.id === id);

  // 3. Jika catatan ditemukan (indeks tidak sama dengan -1)
  if (index !== -1) {
    // Menghapus 1 elemen pada indeks tersebut dari array notes
    notes.splice(index, 1);

    // Kirimkan respons sukses bahwa catatan berhasil dihapus
    return res.json({
      status: 'success',
      message: 'Catatan berhasil dihapus'
    });
  }

  // 4. Jika catatan tidak ditemukan (indeks = -1), kirimkan respons gagal dengan status 404
  return res.status(404).json({
    status: 'fail',
    message: 'Catatan gagal dihapus. Id tidak ditemukan'
  });
};
