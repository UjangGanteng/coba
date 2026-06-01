import { PageHeader } from '../components/PageHeader';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function GeneratorJobSheet() {
  return (
    <div>
      <PageHeader
        title="Generator Job Sheet Praktik"
        subtitle="Generate panduan praktikum untuk mata pelajaran teknik elektro"
      />

      <div className="grid grid-cols-2 gap-6">
        {/* Form Input */}
        <div>
          <Card title="Input Data Job Sheet">
            <FormInput label="Nama Praktik" placeholder="Contoh: Instalasi Lampu Penerangan" />
            <FormInput label="Mata Pelajaran" placeholder="Contoh: Instalasi Tenaga Listrik" />
            <FormInput
              label="Kelas"
              type="select"
              options={['Kelas X', 'Kelas XI', 'Kelas XII']}
            />
            <FormInput
              label="Kompetensi yang Dituju"
              type="textarea"
              placeholder="Tuliskan kompetensi yang ingin dicapai..."
            />
            <FormInput
              label="Tujuan Praktik"
              type="textarea"
              placeholder="Tuliskan tujuan praktik..."
            />
            <FormInput
              label="Alat dan Bahan"
              type="textarea"
              placeholder="Contoh: Multimeter, Kabel NYA, MCB, Stop kontak..."
            />
            <FormInput label="Durasi Praktik" placeholder="Contoh: 3 x 45 menit" />
            <FormInput
              label="Kondisi Laboratorium"
              type="select"
              options={['Lab Lengkap', 'Lab Sederhana', 'Alat Terbatas']}
            />
            <FormInput
              label="Catatan Keselamatan Kerja (K3)"
              type="textarea"
              placeholder="Tuliskan aspek K3 yang perlu diperhatikan..."
            />

            <Button className="w-full mt-4">Generate Job Sheet</Button>
          </Card>
        </div>

        {/* Result Area */}
        <div>
          <Card title="Hasil Job Sheet dari AI">
            <div className="border-2 border-gray-400 border-dashed p-4 min-h-[600px] bg-gray-50 text-sm">
              <div className="mb-4 pb-2 border-b-2 border-gray-800">
                <strong>Struktur Job Sheet:</strong>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li>□ Identitas Praktik</li>
                <li>□ Tujuan Praktik</li>
                <li>□ Dasar Teori Singkat</li>
                <li>□ Alat dan Bahan</li>
                <li>□ Keselamatan dan Kesehatan Kerja (K3)</li>
                <li>□ Langkah Kerja</li>
                <li>□ Tabel Pengamatan</li>
                <li>□ Pertanyaan Analisis</li>
                <li>□ Rubrik Penilaian</li>
                <li>□ Catatan Validasi Guru</li>
              </ul>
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
