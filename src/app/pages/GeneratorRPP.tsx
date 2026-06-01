import { PageHeader } from '../components/PageHeader';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function GeneratorRPP() {
  return (
    <div>
      <PageHeader
        title="Generator Rencana Pelaksanaan Pembelajaran (RPP)"
        subtitle="Generate RPP otomatis dengan AI untuk mata pelajaran teknik elektro"
      />

      <div className="grid grid-cols-2 gap-6">
        {/* Form Input */}
        <div>
          <Card title="Input Data RPP">
            <FormInput label="Nama Mata Pelajaran" placeholder="Contoh: Instalasi Tenaga Listrik" />
            <FormInput
              label="Kelas/Fase"
              type="select"
              options={['Kelas X', 'Kelas XI', 'Kelas XII', 'Fase E', 'Fase F']}
            />
            <FormInput label="Konsentrasi Keahlian" placeholder="Contoh: Teknik Instalasi Tenaga Listrik" />
            <FormInput label="Materi Pokok" placeholder="Contoh: Rangkaian Seri dan Paralel" />
            <FormInput
              label="Capaian Pembelajaran"
              type="textarea"
              placeholder="Tuliskan capaian pembelajaran yang ingin dicapai..."
            />
            <FormInput
              label="Tujuan Pembelajaran"
              type="textarea"
              placeholder="Tuliskan tujuan pembelajaran..."
            />
            <FormInput label="Alokasi Waktu" placeholder="Contoh: 4 x 45 menit" />
            <FormInput
              label="Model Pembelajaran"
              type="select"
              options={['Problem Based Learning', 'Project Based Learning', 'Discovery Learning', 'Inquiry Learning']}
            />
            <FormInput label="Media Pembelajaran" placeholder="Contoh: Multimeter, Kabel, Resistor" />
            <FormInput
              label="Bentuk Asesmen"
              type="select"
              options={['Tertulis', 'Praktik', 'Proyek', 'Portofolio', 'Kombinasi']}
            />

            <Button className="w-full mt-4">Generate RPP</Button>
          </Card>
        </div>

        {/* Result Area */}
        <div>
          <Card title="Hasil RPP dari AI">
            <div className="border-2 border-gray-400 border-dashed p-6 min-h-[500px] bg-gray-50">
              <div className="text-center text-gray-500 mt-20">
                <div className="text-lg mb-2">Hasil AI akan muncul di sini</div>
                <div className="text-sm">Isi form dan klik "Generate RPP" untuk memulai</div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-4">
              <Button variant="primary">Simpan</Button>
              <Button variant="outline">Edit</Button>
              <Button variant="outline">Generate Ulang</Button>
              <Button variant="secondary">Ekspor PDF</Button>
            </div>
          </Card>

          <div className="mt-4 p-3 border-2 border-gray-800 bg-yellow-50">
            <div className="text-sm">
              ⚠️ <strong>Catatan:</strong> Hasil AI perlu divalidasi oleh guru sebelum digunakan dalam pembelajaran.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
