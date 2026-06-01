import { Home, FileText, BookOpen, ClipboardList, Lightbulb, FolderKanban, FileCheck, Beaker, MessageCircle, Clock, CheckSquare, BarChart, Settings } from 'lucide-react';

const menuItems = [
  { icon: Home, label: 'Dashboard', path: '/' },
  { icon: FileText, label: 'Generator RPP', path: '/rpp' },
  { icon: BookOpen, label: 'Generator Materi Ajar', path: '/materi' },
  { icon: ClipboardList, label: 'Generator Job Sheet Praktik', path: '/jobsheet' },
  { icon: Lightbulb, label: 'Generator Problem Solving', path: '/problem-solving' },
  { icon: FolderKanban, label: 'Generator Proyek Kompetensi', path: '/proyek' },
  { icon: FileCheck, label: 'Generator Soal Evaluasi', path: '/soal' },
  { icon: Beaker, label: 'Generator Skenario Praktik', path: '/skenario' },
  { icon: MessageCircle, label: 'Asisten Tanya Jawab AI', path: '/tanya-jawab' },
  { icon: Clock, label: 'Riwayat', path: '/riwayat' },
  { icon: CheckSquare, label: 'Validasi Hasil AI', path: '/validasi' },
  { icon: BarChart, label: 'Pretest-Posttest Literasi Digital', path: '/pretest-posttest' },
  { icon: Settings, label: 'Pengaturan', path: '/pengaturan' },
];

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Sidebar({ currentPath, onNavigate }: SidebarProps) {
  return (
    <div className="w-64 h-screen border-r-2 border-gray-800 bg-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b-2 border-gray-800">
        <h1 className="text-xl tracking-tight">VOKATRO AI</h1>
        <p className="text-xs text-gray-600 mt-1">AI Teaching Assistant</p>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;

          return (
            <button
              key={item.path}
              onClick={() => onNavigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 mb-1 text-left text-sm border-2 transition-colors ${
                isActive
                  ? 'border-gray-800 bg-gray-100'
                  : 'border-transparent hover:border-gray-400'
              }`}
            >
              <Icon size={18} strokeWidth={2} />
              <span className="flex-1">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t-2 border-gray-800">
        <div className="text-xs text-gray-600">Logged in as:</div>
        <div className="text-sm mt-1">Guru SMK</div>
      </div>
    </div>
  );
}
