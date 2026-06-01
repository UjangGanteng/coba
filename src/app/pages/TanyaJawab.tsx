import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { Send } from 'lucide-react';

export function TanyaJawab() {
  const chatHistory = [
    { role: 'user', text: 'Bagaimana cara menghitung daya pada rangkaian 3 fasa?' },
    { role: 'ai', text: 'Daya pada rangkaian 3 fasa dapat dihitung dengan rumus: P = √3 × V × I × cos φ. Dimana V adalah tegangan line, I adalah arus line, dan cos φ adalah faktor daya. Untuk pembelajaran siswa SMK kelas XI, sebaiknya dimulai dengan penjelasan konsep daya pada rangkaian 1 fasa terlebih dahulu sebelum ke 3 fasa.' },
    { role: 'user', text: 'Apa contoh praktik yang cocok untuk topik ini?' },
    { role: 'ai', text: 'Beberapa praktik yang cocok: 1) Pengukuran daya pada motor 3 fasa dengan wattmeter, 2) Pengukuran arus dan tegangan pada instalasi 3 fasa, 3) Simulasi perhitungan tagihan listrik industri. Pastikan siswa sudah memahami keselamatan kerja pada instalasi bertegangan tinggi.' },
  ];

  return (
    <div>
      <PageHeader
        title="Asisten Tanya Jawab AI"
        subtitle="Konsultasikan pertanyaan pembelajaran teknik elektro dengan AI"
      />

      <div className="grid grid-cols-3 gap-6">
        {/* Chat Panel */}
        <div className="col-span-2">
          <Card title="Percakapan dengan AI">
            {/* Chat History */}
            <div className="border-2 border-gray-800 p-4 h-[500px] overflow-y-auto bg-gray-50 mb-4">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block max-w-[80%] p-3 border-2 border-gray-800 text-sm ${
                    msg.role === 'user' ? 'bg-gray-200' : 'bg-white'
                  }`}>
                    <div className="mb-1 text-xs text-gray-600">
                      {msg.role === 'user' ? 'Guru' : 'AI Assistant'}
                    </div>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 border-2 border-gray-800 p-2"
                placeholder="Ketik pertanyaan Anda..."
              />
              <Button variant="primary" className="flex items-center gap-2">
                <Send size={16} />
                Kirim
              </Button>
            </div>

            <div className="mt-4 p-3 border-2 border-gray-800 bg-yellow-50 text-sm">
              ⚠️ Hasil AI perlu divalidasi oleh guru sebelum digunakan dalam pembelajaran
            </div>
          </Card>
        </div>

        {/* Context Panel */}
        <div>
          <Card title="Konteks Pembelajaran">
            <FormInput
              label="Mata Pelajaran"
              type="select"
              options={['Dasar Listrik dan Elektronika', 'Instalasi Tenaga Listrik', 'Instalasi Motor Listrik', 'Instalasi Penerangan', 'PLC', 'Sistem Kontrol']}
            />
            <FormInput
              label="Kelas"
              type="select"
              options={['Kelas X', 'Kelas XI', 'Kelas XII']}
            />
            <FormInput
              label="Topik"
              placeholder="Contoh: Rangkaian 3 Fasa"
            />
            <FormInput
              label="Mode Jawaban"
              type="select"
              options={['Singkat', 'Detail', 'Berbasis Praktik']}
            />

            <div className="mt-6 p-3 border-2 border-gray-800 bg-gray-50 text-sm">
              <div className="mb-2">Tips Pertanyaan:</div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-gray-600">
                <li>Tanyakan konsep teknik elektro</li>
                <li>Minta saran metode pembelajaran</li>
                <li>Konsultasi rancangan praktik</li>
                <li>Tanyakan troubleshooting kasus</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
