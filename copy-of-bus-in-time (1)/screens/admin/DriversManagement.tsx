import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Phone, FileText, Upload, FileSpreadsheet } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import BulkUploadModal from '../../components/BulkUploadModal';
import { MOCK_DRIVERS } from '../../constants';
import { Driver } from '../../types';

const DriversManagement: React.FC = () => {
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Driver>>({});

  const handleOpenModal = (driver?: Driver) => {
    if (driver) {
      setEditingDriver(driver);
      setFormData(driver);
    } else {
      setEditingDriver(null);
      // Default male image with good style
      setFormData({ 
          status: 'active', 
          photoUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black` 
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingDriver) {
      setDrivers(drivers.map(d => d.id === editingDriver.id ? { ...d, ...formData } as Driver : d));
    } else {
      const newDriver: Driver = {
        id: `d${Date.now()}`,
        name: formData.name || 'New Driver',
        phone: formData.phone || '',
        licenseNumber: formData.licenseNumber || '',
        status: formData.status as Driver['status'],
        photoUrl: formData.photoUrl || '',
      };
      setDrivers([...drivers, newDriver]);
    }
    setIsModalOpen(false);
  };

  const handleBulkUpload = (file: File) => {
    // Mock processing
    const newDrivers: Driver[] = [
        {
            id: `bulk_d1_${Date.now()}`,
            name: 'Kishore Kumar',
            phone: '+91 99887 76655',
            licenseNumber: 'KA19202100999',
            status: 'active',
            photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kishore&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black'
        },
        {
            id: `bulk_d2_${Date.now()}`,
            name: 'Rajesh Khanna',
            phone: '+91 99887 11223',
            licenseNumber: 'KA19202100888',
            status: 'active',
            photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black'
        }
    ];
    setDrivers([...drivers, ...newDrivers]);
    alert(`Successfully imported 2 drivers from ${file.name}`);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this driver?')) {
        setDrivers(drivers.filter(d => d.id !== id));
    }
  };

  const handleGenderSelect = (gender: 'male' | 'female') => {
      const seed = gender === 'male' ? 'Felix' : 'Aneka'; 
      setFormData({ ...formData, photoUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black` });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const url = URL.createObjectURL(file);
        setFormData({ ...formData, photoUrl: url });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-xl font-black text-black uppercase tracking-tight">Drivers Management</h2>
            <p className="text-sm text-slate-500 font-medium">Manage school bus drivers</p>
        </div>
        <div className="flex gap-3">
             <Button variant="outline" icon={<FileSpreadsheet size={18}/>} onClick={() => setIsBulkModalOpen(true)}>
                Bulk Upload
             </Button>
            <Button variant="secondary" icon={<Plus size={18} />} onClick={() => handleOpenModal()}>
              Add Driver
            </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {drivers.map(driver => (
          <Card key={driver.id} className="relative group">
             <div className="flex items-start gap-4">
                <img src={driver.photoUrl} alt={driver.name} className="w-16 h-16 rounded-xl bg-slate-100 border-2 border-slate-200 object-cover" />
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-slate-900 truncate">{driver.name}</h3>
                    <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                        <Phone size={14} />
                        <span>{driver.phone}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 text-sm mt-0.5">
                        <FileText size={14} />
                        <span className="truncate">{driver.licenseNumber}</span>
                    </div>
                </div>
             </div>
             
             <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className={`px-2 py-1 text-xs font-bold uppercase rounded ${driver.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {driver.status}
                </span>
                <div className="flex gap-2">
                    <button onClick={() => handleOpenModal(driver)} className="p-2 text-slate-400 hover:text-black hover:bg-slate-100 rounded-lg transition-colors">
                        <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(driver.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                    </button>
                </div>
             </div>
          </Card>
        ))}
      </div>

      {/* Manual Entry Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-yellow-400 px-6 py-4 flex justify-between items-center border-b-2 border-black">
                    <h3 className="font-black text-black uppercase">{editingDriver ? 'Edit Driver' : 'Add New Driver'}</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-black hover:bg-white/20 p-1 rounded">✕</button>
                </div>
                <div className="p-6 space-y-4">
                    {/* Photo Selection */}
                    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border-2 border-dashed border-slate-200 mb-4">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Profile Photo</p>
                        <div className="flex items-center gap-6">
                            <img src={formData.photoUrl} className="w-20 h-20 rounded-full border-4 border-white shadow-md bg-white object-cover" alt="Preview"/>
                            <div className="flex flex-col gap-2">
                                <div className="flex gap-2">
                                  <button 
                                      onClick={() => handleGenderSelect('male')}
                                      className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
                                  >
                                      Male
                                  </button>
                                  <button 
                                      onClick={() => handleGenderSelect('female')}
                                      className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200 transition-colors"
                                  >
                                      Female
                                  </button>
                                </div>
                                <label className="cursor-pointer px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-yellow-50 hover:text-yellow-600 hover:border-yellow-200 transition-colors flex items-center justify-center gap-1">
                                    <Upload size={12}/> Upload
                                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                                </label>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Driver Name</label>
                        <input 
                            className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                            value={formData.name || ''} 
                            onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                        <input 
                            className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                            value={formData.phone || ''} 
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">License Number</label>
                        <input 
                            className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                            value={formData.licenseNumber || ''} 
                            onChange={e => setFormData({...formData, licenseNumber: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
                        <select 
                            className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white"
                            value={formData.status || 'active'}
                            onChange={e => setFormData({...formData, status: e.target.value as any})}
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>
                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-white">
                    <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSave}>Save Driver</Button>
                </div>
            </div>
        </div>
      )}

       {/* Bulk Upload Modal */}
       <BulkUploadModal 
        isOpen={isBulkModalOpen} 
        onClose={() => setIsBulkModalOpen(false)}
        onUpload={handleBulkUpload}
        entityName="Drivers"
      />
    </div>
  );
};

export default DriversManagement;