<?php

namespace App\Http\Controllers;

use App\Models\Siswa;
use Illuminate\Http\Request;

class SiswaController extends Controller
{
    public function index()
    {
        return response()->json(Siswa::all());
    }

    public function store(Request $request)
    {
        $siswa = Siswa::create([
            'nama'  => $request->nama,
            'kelas' => $request->kelas,
        ]);
        return response()->json($siswa, 201);
    }

    public function update(Request $request, $id)
    {
        $siswa = Siswa::findOrFail($id);
        $siswa->update([
            'nama'  => $request->nama,
            'kelas' => $request->kelas,
        ]);
        return response()->json($siswa);
    }

    public function destroy($id)
    {
        Siswa::findOrFail($id)->delete();
        return response()->json(['message' => 'Data berhasil dihapus']);
    }
}