import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';

export function Pengaturan() {
  return (
    <div>
      <PageHeader
        title="Pengaturan Profil Guru"
        subtitle="Kelola profil dan preferensi penggunaan aplikasi"
      />

      <div className="grid grid-cols-2 gap-6">
        {/* Profile Settings */}
        <div>
          <Card title="Data Profil">
            <FormInput label="Nama Guru" placeholder="Contoh: Budi Santoso, S.Pd" />
            <FormInput label="Email" placeholder="Contoh: budi@smknegeri1.sch.id" />
            <FormInput label="Sekolah" placeholder="Contoh: SMK Negeri 1 Jakarta" />
            <FormInput
              label="Program Keahlian"
              type="select"
              options={['Teknik Ketenagalistrikan', 'Teknik Elektronika', 'Teknik Telekomunikasi']}
            />
            <FormInput
              label="Konsentrasi Keahlian"
              type="select"
              options={['Teknik Instalasi Tenaga Listrik', 'Teknik Otomasi Industri', 'Teknik Pendingin dan Tata Udara']}
            />
            <FormInput
              label="Mata Pelajaran yang Diampu"
              type="textarea"
              placeholder="Contoh: Instalasi Tenaga Listrik, Dasar Listrik dan Elektronika"
            />

            <Button className="w-full mt-4">Simpan Perubahan</Button>
          </Card>
        </div>

        {/* App Preferences */}
        <div className="space-y-6">
          <Card title="Preferensi Output AI">
            <FormInput
              label="Format Keluaran Default"
              type="select"
              options={['PDF', 'Word Document', 'Text Dokumen']}
            />
            <FormInput
              label="Panjang Jawaban Default"
              type="select"
              options={['Singkat', 'Sedang', 'Detail']}
            />
            <FormInput
              label="Bahasa Keluaran"
              type="select"
              options={['Bahasa Indonesia', 'Bahasa Indonesia - Formal', 'Bahasa Indonesia - Semi-Formal']}
            />
            <FormInput
              label="Level Detail Praktik"
              type="select"
              options={['Ringkas', 'Standar', 'Sangat Detail']}
            />
          </Card>

          <Card title="Keamanan">
            <FormInput label="Password Lama" type="text" placeholder="Masukkan password lama" />
            <FormInput label="Password Baru" type="text" placeholder="Masukkan password baru" />
            <FormInput label="Konfirmasi Password Baru" type="text" placeholder="Konfirmasi password baru" />

            <Button className="w-full mt-4">Ubah Password</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
