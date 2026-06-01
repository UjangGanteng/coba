import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { FileText, ClipboardList, FileCheck, Lightbulb, MessageCircle } from 'lucide-react';

export function Dashboard() {
  const features = [
    { icon: FileText, title: 'Generator RPP', desc: 'Generate Rencana Pelaksanaan Pembelajaran' },
    { icon: ClipboardList, title: 'Generator Job Sheet Praktik', desc: 'Buat panduan praktikum teknik elektro' },
    { icon: FileCheck, title: 'Generator Soal Evaluasi', desc: 'Buat soal evaluasi otomatis' },
    { icon: Lightbulb, title: 'Generator Problem Solving', desc: 'Kasus pembelajaran elektro' },
    { icon: MessageCircle, title: 'Asisten AI', desc: 'Tanya jawab dengan AI' }
  ];

  const recentHistory = [
    { name: 'RPP Rangkaian Seri Paralel', type: 'RPP', date: '2026-05-28' },
    { name: 'Job Sheet Instalasi Listrik', type: 'Job Sheet', date: '2026-05-27' },
    { name: 'Soal UTS Semester Genap', type: 'Soal Evaluasi', date: '2026-05-25' },
    { name: 'Problem Solving Motor Listrik', type: 'Problem Solving', date: '2026-05-24' }
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard Vokatro AI"
        subtitle="Selamat datang di aplikasi AI Teaching Assistant untuk Guru Teknik Elektro SMK"
      />

      {/* Profile Summary */}
      <Card title="Profil Guru" className="mb-6">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-gray-600">Nama:</div>
            <div>Budi Santoso, S.Pd</div>
          </div>
          <div>
            <div className="text-gray-600">Sekolah:</div>
            <div>SMK Negeri 1 Jakarta</div>
          </div>
          <div>
            <div className="text-gray-600">Konsentrasi Keahlian:</div>
            <div>Teknik Instalasi Tenaga Listrik</div>
          </div>
        </div>
      </Card>

      {/* Feature Cards */}
      <div className="mb-6">
        <h3 className="text-lg mb-4">Fitur Utama</h3>
        <div className="grid grid-cols-3 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="border-2 border-gray-800 p-4 hover:bg-gray-50 cursor-pointer transition-colors">
                <Icon size={32} strokeWidth={2} className="mb-3" />
                <div className="mb-1">{feature.title}</div>
                <div className="text-xs text-gray-600">{feature.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent History */}
      <Card title="Riwayat Terbaru">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-800">
              <th className="text-left py-2 pr-4">Nama Dokumen</th>
              <th className="text-left py-2 pr-4">Jenis Generator</th>
              <th className="text-left py-2 pr-4">Tanggal</th>
              <th className="text-left py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {recentHistory.map((item, i) => (
              <tr key={i} className="border-b border-gray-400">
                <td className="py-2 pr-4">{item.name}</td>
                <td className="py-2 pr-4">{item.type}</td>
                <td className="py-2 pr-4">{item.date}</td>
                <td className="py-2">
                  <button className="border-2 border-gray-800 px-2 py-1 text-xs hover:bg-gray-100">
                    Lihat
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
