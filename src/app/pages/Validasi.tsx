import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Validasi() {
  const checklistItems = [
    'Kesesuaian dengan Capaian Pembelajaran',
    'Ketepatan Konsep Teknik Elektro',
    'Kesesuaian dengan Level Siswa',
    'Ketersediaan Alat dan Bahan',
    'Keamanan dan K3',
    'Kejelasan Langkah Kerja',
    'Kelayakan Bahasa',
    'Potensi Bias atau Kesalahan',
    'Kebutuhan Revisi'
  ];

  return (
    <div>
      <PageHeader
        title="Checklist Validasi Hasil AI"
        subtitle="Validasi hasil AI sebelum digunakan dalam pembelajaran"
      />

      <Card title="Ringkasan Dokumen" className="mb-6">
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-gray-600">Judul Dokumen:</div>
            <div>RPP Rangkaian Seri Paralel</div>
          </div>
          <div>
            <div className="text-gray-600">Jenis Generator:</div>
            <div>Generator RPP</div>
          </div>
          <div>
            <div className="text-gray-600">Tanggal Dibuat:</div>
            <div>2026-05-28</div>
          </div>
          <div>
            <div className="text-gray-600">Nama Guru:</div>
            <div>Budi Santoso, S.Pd</div>
          </div>
        </div>
      </Card>

      <Card title="Checklist Validasi">
        <div className="space-y-4">
          {checklistItems.map((item, i) => (
            <div key={i} className="border-2 border-gray-800 p-4">
              <div className="flex items-start gap-4">
                <div className="flex gap-4 pt-1">
                  <label className="flex items-center gap-2">
                    <input type="radio" name={`check-${i}`} className="border-2 border-gray-800" />
                    <span className="text-sm">✓</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name={`check-${i}`} className="border-2 border-gray-800" />
                    <span className="text-sm">✗</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name={`check-${i}`} className="border-2 border-gray-800" />
                    <span className="text-sm">N/A</span>
                  </label>
                </div>
                <div className="flex-1">
                  <div className="mb-2">{item}</div>
                  <textarea
                    className="w-full border-2 border-gray-400 p-2 text-sm resize-none"
                    rows={2}
                    placeholder="Catatan validasi guru..."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 border-2 border-gray-800 bg-gray-50">
          <div className="mb-2">Catatan Umum Guru:</div>
          <textarea
            className="w-full border-2 border-gray-800 p-2 resize-none"
            rows={4}
            placeholder="Tuliskan catatan umum terkait validasi dokumen ini..."
          />
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <Button variant="primary">Layak Digunakan</Button>
          <Button variant="secondary">Perlu Revisi</Button>
          <Button variant="outline">Generate Ulang</Button>
        </div>
      </Card>
    </div>
  );
}
