import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, X, Download, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import Button from './Button';

interface BulkUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File) => void;
  entityName: string;
}

const BulkUploadModal: React.FC<BulkUploadModalProps> = ({ isOpen, onClose, onUpload, entityName }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    // Simple validation for Excel/CSV types
    if (
      file.type.includes('sheet') || 
      file.type.includes('excel') || 
      file.type.includes('csv') ||
      file.name.endsWith('.xlsx') ||
      file.name.endsWith('.csv')
    ) {
      setFile(file);
    } else {
      alert('Please upload a valid Excel (.xlsx) or CSV file.');
    }
  };

  const handleDownloadTemplate = () => {
    let headers = '';
    
    // Define headers based on entity type
    if (entityName === 'Students') {
        // Specific headers requested by user
        headers = 'Student ID,Student Name,Class,Section,Roll No,Parent Name,Parent Mobile,Alt Mobile,Parent Email (optional),Home Address, Bus Number,Stop Name,Driver Name,Driver Mobile no.,Bus ID,Bus Capacity,Route';
    } else if (entityName === 'Drivers') {
        headers = 'Driver ID,Name,Phone,License Number,Status';
    } else if (entityName === 'Parents') {
        headers = 'Parent ID,Name,Email,Phone,Children IDs (comma separated)';
    } else {
        headers = 'ID,Name,Description';
    }

    // Create a blob and download as CSV
    const blob = new Blob([headers], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) { 
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      // Naming it .csv ensures Excel opens it correctly with comma delimiters
      link.setAttribute('download', `${entityName}_Template.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleUploadClick = () => {
    if (!file) return;
    setIsUploading(true);
    
    // Simulate upload delay
    setTimeout(() => {
        onUpload(file);
        setIsUploading(false);
        setFile(null);
        onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-yellow-400 px-6 py-4 flex justify-between items-center border-b-2 border-black">
          <div className="flex items-center gap-2">
             <FileSpreadsheet size={24} className="text-black" />
             <h3 className="font-black text-black uppercase">Bulk Import {entityName}</h3>
          </div>
          <button onClick={onClose} className="text-black hover:bg-white/20 p-1 rounded">
             <X size={20} />
          </button>
        </div>

        <div className="p-6">
           {/* Template Download Link */}
           <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
               <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                   <Download size={20} />
               </div>
               <div>
                   <h4 className="font-bold text-blue-900 text-sm">Download Template</h4>
                   <p className="text-xs text-blue-700 mb-2">Use our standard template to format your data correctly before uploading.</p>
                   <button 
                       onClick={handleDownloadTemplate}
                       className="text-xs font-bold text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
                   >
                       Download {entityName}_Template.csv
                   </button>
               </div>
           </div>

           {/* Drop Zone */}
           <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                 relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl cursor-pointer transition-all bg-white
                 ${isDragOver ? 'border-yellow-500 bg-yellow-50' : 'border-slate-300 hover:border-black hover:bg-slate-50'}
                 ${file ? 'border-green-500 bg-green-50' : ''}
              `}
           >
              <input 
                 type="file" 
                 className="hidden" 
                 ref={fileInputRef} 
                 onChange={handleFileSelect}
                 accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
              />
              
              {file ? (
                  <div className="text-center animate-in fade-in zoom-in">
                      <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <CheckCircle size={24} />
                      </div>
                      <p className="font-bold text-slate-900">{file.name}</p>
                      <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                      <p className="text-xs text-green-600 font-bold mt-2">Ready to upload</p>
                  </div>
              ) : (
                  <div className="text-center">
                      <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Upload size={24} />
                      </div>
                      <p className="font-bold text-slate-700">Click to upload or drag and drop</p>
                      <p className="text-xs text-slate-400 mt-1">Excel (.xlsx) or CSV files only</p>
                  </div>
              )}
           </div>

           {/* Info Note */}
           <div className="mt-4 flex items-start gap-2 text-xs text-slate-500">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <p>Please ensure all mandatory fields are filled in the spreadsheet to avoid import errors.</p>
           </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-white">
            <Button variant="ghost" onClick={onClose} disabled={isUploading}>Cancel</Button>
            <Button 
                variant="primary" 
                onClick={handleUploadClick} 
                disabled={!file || isUploading}
                className="min-w-[140px]"
            >
                {isUploading ? 'Importing...' : 'Start Import'}
            </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkUploadModal;