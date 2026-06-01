import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function PretestPosttest() {
  const testHistory = [
    { name: 'Pretest Literasi Digital', score: 75, date: '2026-01-15', category: 'Cukup' },
    { name: 'Posttest Literasi Digital', score: 88, date: '2026-05-20', category: 'Baik' },
    { name: 'Pretest Literasi AI', score: 65, date: '2026-01-15', category: 'Cukup' },
    { name: 'Posttest Literasi AI', score: 85, date: '2026-05-20', category: 'Baik' },
  ];

  return (
    <div>
      <PageHeader
        title="Pretest dan Posttest Literasi Digital/AI Guru"
        subtitle="Ukur perkembangan literasi digital dan AI dalam penggunaan aplikasi"
      />

      {/* Test Cards */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card title="Pretest">
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-2">Status Pengerjaan:</div>
            <div className="px-3 py-2 border-2 border-gray-800 bg-gray-100 inline-block">
              Sudah Dikerjakan
            </div>
          </div>
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-1">Jumlah Soal: 30 soal</div>
            <div className="text-sm text-gray-600 mb-1">Waktu Pengerjaan: 45 menit</div>
            <div className="text-sm text-gray-600">Skor Terakhir: 75 (Cukup)</div>
          </div>
          <Button variant="outline" className="w-full">Lihat Hasil Pretest</Button>
        </Card>

        <Card title="Posttest">
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-2">Status Pengerjaan:</div>
            <div className="px-3 py-2 border-2 border-gray-800 bg-gray-100 inline-block">
              Sudah Dikerjakan
            </div>
          </div>
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-1">Jumlah Soal: 30 soal</div>
            <div className="text-sm text-gray-600 mb-1">Waktu Pengerjaan: 45 menit</div>
            <div className="text-sm text-gray-600">Skor Terakhir: 88 (Baik)</div>
          </div>
          <Button variant="outline" className="w-full">Lihat Hasil Posttest</Button>
        </Card>
      </div>

      {/* Test History */}
      <Card title="Riwayat Hasil Tes" className="mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-800">
              <th className="text-left py-2 pr-4">Nama Tes</th>
              <th className="text-left py-2 pr-4">Skor</th>
              <th className="text-left py-2 pr-4">Tanggal</th>
              <th className="text-left py-2 pr-4">Kategori</th>
              <th className="text-left py-2">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {testHistory.map((test, i) => (
              <tr key={i} className="border-b border-gray-400">
                <td className="py-2 pr-4">{test.name}</td>
                <td className="py-2 pr-4">{test.score}</td>
                <td className="py-2 pr-4">{test.date}</td>
                <td className="py-2 pr-4">{test.category}</td>
                <td className="py-2">
                  <button className="border-2 border-gray-800 px-2 py-1 text-xs hover:bg-gray-100">
                    Lihat Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Progress Chart */}
      <Card title="Perkembangan Literasi Digital/AI">
        <div className="border-2 border-gray-400 border-dashed p-8 bg-gray-50 min-h-[300px] flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="mb-4 text-lg">Grafik Perbandingan Skor</div>
            <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto">
              <div className="border-2 border-gray-800 p-4">
                <div className="text-sm text-gray-600 mb-2">Literasi Digital</div>
                <div className="text-2xl mb-1">75 → 88</div>
                <div className="text-xs text-gray-600">Peningkatan: +13 poin</div>
              </div>
              <div className="border-2 border-gray-800 p-4">
                <div className="text-sm text-gray-600 mb-2">Literasi AI</div>
                <div className="text-2xl mb-1">65 → 85</div>
                <div className="text-xs text-gray-600">Peningkatan: +20 poin</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
