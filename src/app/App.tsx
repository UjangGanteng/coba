import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { GeneratorRPP } from './pages/GeneratorRPP';
import { GeneratorJobSheet } from './pages/GeneratorJobSheet';
import { GeneratorSoal } from './pages/GeneratorSoal';
import { Validasi } from './pages/Validasi';
import { Riwayat } from './pages/Riwayat';
import { TanyaJawab } from './pages/TanyaJawab';
import { PretestPosttest } from './pages/PretestPosttest';
import { Pengaturan } from './pages/Pengaturan';

export default function App() {
  const [currentPath, setCurrentPath] = useState('/');

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Dashboard />;
      case '/rpp':
        return <GeneratorRPP />;
      case '/jobsheet':
        return <GeneratorJobSheet />;
      case '/soal':
        return <GeneratorSoal />;
      case '/validasi':
        return <Validasi />;
      case '/riwayat':
        return <Riwayat />;
      case '/tanya-jawab':
        return <TanyaJawab />;
      case '/pretest-posttest':
        return <PretestPosttest />;
      case '/pengaturan':
        return <Pengaturan />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center border-2 border-gray-800 p-8">
              <h2 className="text-xl mb-2">Halaman Dalam Pengembangan</h2>
              <p className="text-sm text-gray-600">Fitur "{currentPath}" akan segera hadir</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="size-full flex bg-white">
      <Sidebar currentPath={currentPath} onNavigate={setCurrentPath} />
      <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
        {renderPage()}
      </main>
    </div>
  );
}
