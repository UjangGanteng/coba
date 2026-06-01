import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { FormInput } from '../components/FormInput';

export function Riwayat() {
  const historyData = [
    { id: 1, name: 'RPP Rangkaian Seri Paralel', type: 'Generator RPP', date: '2026-05-28', status: 'Tervalidasi' },
    { id: 2, name: 'Job Sheet Instalasi Listrik', type: 'Generator Job Sheet', date: '2026-05-27', status: 'Perlu Revisi' },
    { id: 3, name: 'Soal UTS Semester Genap', type: 'Generator Soal', date: '2026-05-25', status: 'Tervalidasi' },
    { id: 4, name: 'Problem Solving Motor Listrik', type: 'Generator Problem Solving', date: '2026-05-24', status: 'Belum Divalidasi' },
    { id: 5, name: 'Materi Ajar Transformator', type: 'Generator Materi Ajar', date: '2026-05-22', status: 'Tervalidasi' },
    { id: 6, name: 'Proyek PLC Dasar', type: 'Generator Proyek', date: '2026-05-20', status: 'Tervalidasi' },
    { id: 7, name: 'Skenario Praktik Troubleshooting', type: 'Generator Skenario', date: '2026-05-18', status: 'Belum Divalidasi' },
  ];

  return (
    <div>
      <PageHeader
        title="Riwayat dan Ekspor Dokumen"
        subtitle="Kelola dan ekspor dokumen yang telah di-generate"
      />

      {/* Filter Section */}
      <Card title="Filter dan Pencarian" className="mb-6">
        <div className="grid grid-cols-3 gap-4">
          <FormInput label="Cari Dokumen" placeholder="Masukkan nama dokumen..." />
          <FormInput
            label="Jenis Generator"
            type="select"
            options={['Semua', 'Generator RPP', 'Generator Job Sheet', 'Generator Soal', 'Generator Problem Solving', 'Generator Materi Ajar', 'Generator Proyek', 'Generator Skenario']}
          />
          <FormInput
            label="Status Validasi"
            type="select"
            options={['Semua', 'Tervalidasi', 'Perlu Revisi', 'Belum Divalidasi']}
          />
        </div>
      </Card>

      {/* History Table */}
      <Card title="Daftar Riwayat Dokumen">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-800">
                <th className="text-left py-3 pr-4 w-12">No</th>
                <th className="text-left py-3 pr-4">Nama Dokumen</th>
                <th className="text-left py-3 pr-4">Jenis Generator</th>
                <th className="text-left py-3 pr-4">Tanggal Dibuat</th>
                <th className="text-left py-3 pr-4">Status Validasi</th>
                <th className="text-left py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {historyData.map((item, i) => (
                <tr key={item.id} className="border-b border-gray-400">
                  <td className="py-3 pr-4">{i + 1}</td>
                  <td className="py-3 pr-4">{item.name}</td>
                  <td className="py-3 pr-4">{item.type}</td>
                  <td className="py-3 pr-4">{item.date}</td>
                  <td className="py-3 pr-4">
                    <span className={`px-2 py-1 text-xs border-2 ${
                      item.status === 'Tervalidasi' ? 'border-gray-800 bg-gray-100' :
                      item.status === 'Perlu Revisi' ? 'border-gray-600 bg-gray-50' :
                      'border-gray-400'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button className="border-2 border-gray-800 px-2 py-1 text-xs hover:bg-gray-100">
                        Lihat
                      </button>
                      <button className="border-2 border-gray-800 px-2 py-1 text-xs hover:bg-gray-100">
                        Edit
                      </button>
                      <button className="border-2 border-gray-800 px-2 py-1 text-xs hover:bg-gray-100">
                        PDF
                      </button>
                      <button className="border-2 border-gray-800 px-2 py-1 text-xs hover:bg-gray-100">
                        Word
                      </button>
                      <button className="border-2 border-gray-400 px-2 py-1 text-xs hover:bg-gray-50 text-gray-600">
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
