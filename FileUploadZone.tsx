
import React from 'react';
import { FileData } from '../types';

interface FileUploadZoneProps {
  label: string;
  description: string;
  icon: React.ReactNode;
  onFileSelect: (file: FileData) => void;
  currentFile: FileData | null;
  accept?: string;
}

const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  label,
  description,
  icon,
  onFileSelect,
  currentFile,
  accept = ".pdf,image/*"
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const base64Data = base64String.split(',')[1];
        onFileSelect({
          name: file.name,
          type: file.type,
          data: base64Data
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-full group">
      <label className="block text-[11px] font-black text-[#a67c52] uppercase tracking-[0.3em] mb-4 ml-2 accent-font italic">{label}</label>
      <div className={`
        flex-1 relative border-4 border-double rounded-[2.5rem] p-10 transition-all duration-700 
        ${currentFile 
          ? 'border-[#bc6c25] bg-[#fefae0]/80 shadow-2xl shadow-[#bc6c25]/10' 
          : 'border-[#d4a373]/20 bg-white/40 hover:border-[#bc6c25]/50 hover:bg-white/80 hover:shadow-2xl hover:shadow-[#bc6c25]/5'}
      `}>
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex flex-col items-center justify-center h-full text-center space-y-5 pointer-events-none">
          <div className={`transition-all duration-700 ${currentFile ? 'text-[#bc6c25] scale-110 drop-shadow-md' : 'text-[#d4a373]/30 group-hover:text-[#bc6c25] group-hover:rotate-6'}`}>
            {icon}
          </div>
          <div className="space-y-2">
            <p className={`text-lg font-black accent-font transition-colors ${currentFile ? 'text-[#5c3d2e]' : 'text-[#5c3d2e]/40'}`}>
              {currentFile ? currentFile.name : 'Vincular Manuscrito'}
            </p>
            <p className="text-[10px] font-bold text-[#a67c52] uppercase tracking-widest opacity-60">{description}</p>
          </div>
          {currentFile && (
            <div className="px-5 py-1.5 bg-[#bc6c25] text-[#fefae0] text-[10px] font-black rounded-full shadow-lg shadow-[#bc6c25]/20 animate-in zoom-in duration-500 uppercase tracking-widest border border-white/10">
              Registrado con éxito
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUploadZone;
