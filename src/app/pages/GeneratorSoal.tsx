import { PageHeader } from '../components/PageHeader';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function GeneratorSoal() {
  return (
    <div>
      <PageHeader
        title="Generator Soal Evaluasi"
        subtitle="Generate soal evaluasi otomatis dengan berbagai tingkat kesulitan"
      />

      <div className="grid grid-cols-2 gap-6">
        {/* Form Input */}
        <div>
          <Card title="Input Data Soal">
            <FormInput label="Mata Pelajaran" placeholder="Contoh: Dasar Listrik dan Elektronika" />
            <FormInput
              label="Kelas"
              type="select"
              options={['Kelas X', 'Kelas XI', 'Kelas XII']}
            />
            <FormInput label="Topik" placeholder="Contoh: Hukum Ohm dan Kirchoff" />
            <FormInput
              label="Tujuan Pembelajaran"
              type="textarea"
              placeholder="Tuliskan tujuan pembelajaran yang ingin diukur..."
            />
            <FormInput
              label="Jumlah Soal"
              type="number"
              placeholder="Contoh: 20"
            />
            <FormInput
              label="Bentuk Soal"
              type="select"
              options={['Pilihan Ganda', 'Esai', 'Isian Singkat', 'Benar/Salah', 'Kombinasi']}
            />
            <FormInput
              label="Level Kesulitan"
              type="select"
              options={['Mudah', 'Sedang', 'Sulit', 'Campuran']}
            />
            <FormInput
              label="Level Kognitif"
              type="select"
              options={['C1 (Mengingat)', 'C2 (Memahami)', 'C3 (Menerapkan)', 'C4 (Menganalisis)', 'C5 (Mengevaluasi)', 'C6 (Mencipta)', 'Campuran']}
            />
            <FormInput
              label="Jenis Evaluasi"
              type="select"
              options={['Teori', 'Praktik', 'Kombinasi']}
            />

            <div className="mb-4 space-y-2">
              <div className="text-sm mb-2">Opsi Tambahan:</div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="border-2 border-gray-800" />
                <span className="text-sm">Sertakan Kunci Jawaban</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="border-2 border-gray-800" />
                <span className="text-sm">Sertakan Pembahasan</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="border-2 border-gray-800" />
                <span className="text-sm">Sertakan Rubrik Penilaian</span>
              </label>
            </div>

            <Button className="w-full mt-4">Generate Soal</Button>
          </Card>
        </div>

        {/* Result Area */}
        <div>
          <Card title="Hasil Soal Evaluasi dari AI">
            <div className="border-2 border-gray-400 border-dashed p-4 min-h-[600px] bg-gray-50 overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-800">
                    <th className="text-left py-2 pr-2 w-12">No</th>
                    <th className="text-left py-2 pr-2">Pertanyaan</th>
                    <th className="text-left py-2 pr-2 w-16">Kunci</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} className="text-center py-20 text-gray-500">
                      <div>Hasil soal akan muncul di sini</div>
                      <div className="text-xs mt-1">dalam bentuk tabel lengkap dengan opsi, kunci, dan pembahasan</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-4">
              <Button variant="primary">Simpan</Button>
              <Button variant="outline">Edit</Button>
              <Button variant="outline">Generate Ulang</Button>
              <Button variant="secondary">Ekspor PDF</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
