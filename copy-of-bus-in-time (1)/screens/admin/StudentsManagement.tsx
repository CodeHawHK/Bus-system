import React, { useState } from 'react';
import { Plus, Edit2, Trash2, GraduationCap, MapPin, Bus, Upload, FileSpreadsheet } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import BulkUploadModal from '../../components/BulkUploadModal';
import { MOCK_CHILDREN } from '../../constants';
import { Child } from '../../types';

const StudentsManagement: React.FC = () => {
  const [students, setStudents] = useState<Child[]>(MOCK_CHILDREN);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Child | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<Partial<Child>>({});

  const handleOpenModal = (student?: Child) => {
    if (student) {
      setEditingStudent(student);
      setFormData(student);
    } else {
      setEditingStudent(null);
      // Default to "Boy" image (Felix)
      setFormData({ 
          status: 'waiting', 
          grade: '',
          school: 'St. Aloysius High School',
          avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black' 
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...s, ...formData } as Child : s));
    } else {
      const newStudent: Child = {
        id: `s${Date.now()}`,
        name: formData.name || 'New Student',
        grade: formData.grade || '1-A',
        school: formData.school || '',
        busNumber: formData.busNumber || '',
        routeNumber: formData.routeNumber || '',
        status: 'waiting',
        nextPickupTime: '07:30 AM',
        pickupPoint: formData.pickupPoint || 'School',
        avatarUrl: formData.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black',
      };
      setStudents([...students, newStudent]);
    }
    setIsModalOpen(false);
  };

  const handleBulkUpload = (file: File) => {
    // Mock processing of file
    const newStudents: Child[] = [
        {
            id: `bulk1_${Date.now()}`,
            name: 'Rahul Dravid',
            grade: '4-B',
            school: 'St. Aloysius High School',
            busNumber: 'KA-19-B-101',
            routeNumber: 'R1',
            status: 'waiting',
            nextPickupTime: '07:40 AM',
            pickupPoint: 'M.G. Road',
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black'
        },
        {
            id: `bulk2_${Date.now()}`,
            name: 'Suresh Raina',
            grade: '6-A',
            school: 'St. Aloysius High School',
            busNumber: 'KA-19-C-205',
            routeNumber: 'R2',
            status: 'waiting',
            nextPickupTime: '07:15 AM',
            pickupPoint: 'Surathkal',
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black'
        }
    ];
    setStudents([...students, ...newStudents]);
    alert(`Successfully imported 2 students from ${file.name}`);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this student record?')) {
        setStudents(students.filter(s => s.id !== id));
    }
  };

  const handleGenderSelect = (gender: 'male' | 'female') => {
      const seed = gender === 'male' ? 'Felix' : 'Aneka';
      setFormData({ ...formData, avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black` });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const url = URL.createObjectURL(file);
        setFormData({ ...formData, avatarUrl: url });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-xl font-black text-black uppercase tracking-tight">Students Management</h2>
            <p className="text-sm text-slate-500 font-medium">Manage student records and profiles</p>
        </div>
        <div className="flex gap-3">
             <Button variant="outline" icon={<FileSpreadsheet size={18}/>} onClick={() => setIsBulkModalOpen(true)}>
                Bulk Upload
             </Button>
            <Button variant="secondary" icon={<Plus size={18} />} onClick={() => handleOpenModal()}>
                Add Student
            </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {students.map(student => (
          <Card key={student.id} className="relative group">
             <div className="flex items-start gap-4">
                <img src={student.avatarUrl} alt={student.name} className="w-16 h-16 rounded-xl bg-slate-100 border-2 border-slate-200 object-cover" />
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-slate-900 truncate">{student.name}</h3>
                    <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                        <GraduationCap size={14} />
                        <span>{student.grade}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 text-sm mt-0.5">
                        <MapPin size={14} />
                        <span className="truncate">{student.pickupPoint}</span>
                    </div>
                </div>
             </div>
             
             <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-2 py-1 rounded">
                    <Bus size={12} />
                    {student.busNumber || 'No Bus'}
                </div>
                <div className="flex gap-2">
                    <button onClick={() => handleOpenModal(student)} className="p-2 text-slate-400 hover:text-black hover:bg-slate-100 rounded-lg transition-colors">
                        <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(student.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                <div className="bg-yellow-400 px-6 py-4 flex justify-between items-center border-b-2 border-black sticky top-0 z-10">
                    <h3 className="font-black text-black uppercase">{editingStudent ? 'Edit Student' : 'Add New Student'}</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-black hover:bg-white/20 p-1 rounded">✕</button>
                </div>
                <div className="p-6 space-y-4">
                    {/* Photo Selection */}
                    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border-2 border-dashed border-slate-200 mb-4">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Profile Photo</p>
                        <div className="flex items-center gap-6">
                            <img src={formData.avatarUrl} className="w-20 h-20 rounded-full border-4 border-white shadow-md bg-white object-cover" alt="Preview"/>
                            <div className="flex flex-col gap-2">
                                <div className="flex gap-2">
                                  <button 
                                      onClick={() => handleGenderSelect('male')}
                                      className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
                                  >
                                      Boy
                                  </button>
                                  <button 
                                      onClick={() => handleGenderSelect('female')}
                                      className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200 transition-colors"
                                  >
                                      Girl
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
                        <label className="block text-sm font-bold text-slate-700 mb-1">Student Name</label>
                        <input 
                            className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                            value={formData.name || ''} 
                            onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Grade</label>
                            <input 
                                className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                                value={formData.grade || ''} 
                                onChange={e => setFormData({...formData, grade: e.target.value})}
                                placeholder="e.g. 5-A"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Pickup Point</label>
                            <input 
                                className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                                value={formData.pickupPoint || ''} 
                                onChange={e => setFormData({...formData, pickupPoint: e.target.value})}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-sm font-bold text-slate-700 mb-1">Bus Number</label>
                             <input 
                                className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                                value={formData.busNumber || ''} 
                                onChange={e => setFormData({...formData, busNumber: e.target.value})}
                                placeholder="KA-19..."
                            />
                        </div>
                         <div>
                             <label className="block text-sm font-bold text-slate-700 mb-1">Route ID</label>
                             <input 
                                className="w-full border-2 border-slate-200 rounded-lg p-2 focus:border-black outline-none bg-white" 
                                value={formData.routeNumber || ''} 
                                onChange={e => setFormData({...formData, routeNumber: e.target.value})}
                            />
                        </div>
                    </div>
                </div>
                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-white sticky bottom-0 z-10">
                    <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSave}>Save Student</Button>
                </div>
            </div>
        </div>
      )}

      {/* Bulk Upload Modal */}
      <BulkUploadModal 
        isOpen={isBulkModalOpen} 
        onClose={() => setIsBulkModalOpen(false)}
        onUpload={handleBulkUpload}
        entityName="Students"
      />
    </div>
  );
};

export default StudentsManagement;