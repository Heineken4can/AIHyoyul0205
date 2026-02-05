import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Layers, LogOut, Edit2, Save, X, Plus, Home, Trash2, Upload, Image, MessageSquare, Mail, Eye, CheckCircle } from 'lucide-react';
import { useData, ServiceItem, PortfolioItem, ContactItem } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { uploadImage, isValidImageFile, isValidFileSize, UploadProgress } from '../../lib/imageUpload';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, logout } = useAuth();
  const { services, portfolioItems, contacts, loading: dataLoading, updateService, updatePortfolio, updateContact, addService, addPortfolio, deleteService, deletePortfolio, deleteContact } = useData();
  const [activeTab, setActiveTab] = useState<'services' | 'portfolio' | 'contacts'>('services');

  // Edit State
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);

  // Add State
  const [isAddingService, setIsAddingService] = useState(false);
  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);

  // Delete confirmation
  const [deletingServiceId, setDeletingServiceId] = useState<string | null>(null);
  const [deletingPortfolioId, setDeletingPortfolioId] = useState<string | null>(null);
  const [deletingContactId, setDeletingContactId] = useState<string | null>(null);
  const [viewingContact, setViewingContact] = useState<ContactItem | null>(null);

  // Temporary state for new items
  const [newService, setNewService] = useState<Partial<ServiceItem>>({ iconType: 'PenTool', title: '', desc: '' });
  const [newPortfolio, setNewPortfolio] = useState<Partial<PortfolioItem>>({ category: 'Design', title: '', image: '', description: '' });

  // Loading state for operations
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Image upload state
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin');
    }
  }, [user, authLoading, navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingService) {
      setIsSubmitting(true);
      try {
        await updateService(editingService.id, editingService);
        setEditingService(null);
      } catch (error) {
        console.error('Error updating service:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleSavePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPortfolio) {
      setIsSubmitting(true);
      try {
        await updatePortfolio(editingPortfolio.id, editingPortfolio);
        setEditingPortfolio(null);
      } catch (error) {
        console.error('Error updating portfolio:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newService.title && newService.desc) {
      setIsSubmitting(true);
      try {
        await addService({
          title: newService.title,
          desc: newService.desc,
          iconType: newService.iconType as any || 'PenTool'
        });
        setIsAddingService(false);
        setNewService({ iconType: 'PenTool', title: '', desc: '' });
      } catch (error) {
        console.error('Error adding service:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPortfolio.title && newPortfolio.image) {
      setIsSubmitting(true);
      try {
        await addPortfolio({
          title: newPortfolio.title!,
          category: newPortfolio.category!,
          image: newPortfolio.image!,
          description: newPortfolio.description || ''
        });
        setIsAddingPortfolio(false);
        setNewPortfolio({ category: 'Design', title: '', image: '', description: '' });
        setImagePreview(null);
        setUploadProgress(null);
      } catch (error) {
        console.error('Error adding portfolio:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Image upload handler
  const handleImageUpload = async (file: File, isEdit: boolean = false) => {
    if (!isValidImageFile(file)) {
      alert('이미지 파일만 업로드 가능합니다. (JPEG, PNG, GIF, WebP)');
      return;
    }
    if (!isValidFileSize(file, 5)) {
      alert('파일 크기는 5MB 이하로 업로드해주세요.');
      return;
    }

    try {
      const url = await uploadImage(file, 'portfolios', (progress) => {
        setUploadProgress(progress);
      });

      if (isEdit && editingPortfolio) {
        setEditingPortfolio({ ...editingPortfolio, image: url });
      } else {
        setNewPortfolio({ ...newPortfolio, image: url });
        setImagePreview(url);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('이미지 업로드에 실패했습니다.');
      setUploadProgress(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file, isEdit);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, isEdit: boolean = false) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageUpload(file, isEdit);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDeleteService = async (id: string) => {
    setIsSubmitting(true);
    try {
      await deleteService(id);
      setDeletingServiceId(null);
    } catch (error) {
      console.error('Error deleting service:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    setIsSubmitting(true);
    try {
      await deletePortfolio(id);
      setDeletingPortfolioId(null);
    } catch (error) {
      console.error('Error deleting portfolio:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteContact = async (id: string) => {
    setIsSubmitting(true);
    try {
      await deleteContact(id);
      setDeletingContactId(null);
    } catch (error) {
      console.error('Error deleting contact:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewContact = async (contact: ContactItem) => {
    setViewingContact(contact);
    if (contact.status === 'new') {
      await updateContact(contact.id, { status: 'read' });
    }
  };

  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#00FFD1] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400">로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-zinc-900 border-b md:border-b-0 md:border-r border-zinc-800 p-6 flex flex-col shrink-0">
        <div className="flex justify-between items-center md:block mb-6 md:mb-10">
          <h1 className="text-2xl font-bold text-[#00FFD1] tracking-wider">RALPH.ADMIN</h1>
          <button onClick={handleLogout} className="md:hidden text-zinc-400 hover:text-white">
            <LogOut size={20} />
          </button>
        </div>

        <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'services' ? 'bg-[#00FFD1]/10 text-[#00FFD1]' : 'text-zinc-400 hover:bg-zinc-800'
              }`}
          >
            <Layers size={20} />
            Services
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'portfolio' ? 'bg-[#00FFD1]/10 text-[#00FFD1]' : 'text-zinc-400 hover:bg-zinc-800'
              }`}
          >
            <Briefcase size={20} />
            Portfolio
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'contacts' ? 'bg-[#00FFD1]/10 text-[#00FFD1]' : 'text-zinc-400 hover:bg-zinc-800'
              }`}
          >
            <MessageSquare size={20} />
            Contacts
            {contacts.filter(c => c.status === 'new').length > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {contacts.filter(c => c.status === 'new').length}
              </span>
            )}
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-zinc-800 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <Home size={20} />
            Go to Home
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8 overflow-y-auto md:h-screen">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">
              {activeTab === 'services' ? 'Manage Services' : activeTab === 'portfolio' ? 'Manage Portfolio' : 'Manage Contacts'}
            </h2>
            {activeTab !== 'contacts' && (
              <button
                onClick={() => activeTab === 'services' ? setIsAddingService(true) : setIsAddingPortfolio(true)}
                className="flex items-center gap-2 bg-[#00FFD1] text-black px-4 py-2 rounded-lg font-bold hover:bg-[#00cca7] transition-colors"
              >
                <Plus size={20} />
                Add New
              </button>
            )}
          </div>

          {/* Services List */}
          {activeTab === 'services' && (
            <div className="grid gap-6">
              {services.map((service) => (
                <div key={service.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-zinc-400 max-w-2xl">{service.desc}</p>
                    <span className="inline-block mt-4 text-xs font-mono text-[#00FFD1] bg-[#00FFD1]/10 px-2 py-1 rounded">
                      Icon: {service.iconType}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingService(service)}
                      className="p-2 bg-zinc-800 hover:bg-[#00FFD1] hover:text-black rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => setDeletingServiceId(service.id)}
                      className="p-2 bg-zinc-800 hover:bg-red-500 hover:text-white rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Portfolio List */}
          {activeTab === 'portfolio' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolioItems.map((item) => (
                <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden group">
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <button
                        onClick={() => setEditingPortfolio(item)}
                        className="p-2 bg-black/50 hover:bg-[#00FFD1] hover:text-black rounded-full text-white backdrop-blur transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => setDeletingPortfolioId(item.id)}
                        className="p-2 bg-black/50 hover:bg-red-500 hover:text-white rounded-full text-white backdrop-blur transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <span className="text-xs text-[#00FFD1] border border-[#00FFD1]/30 px-2 py-0.5 rounded-full">{item.category}</span>
                    </div>
                    <p className="text-zinc-400 text-sm line-clamp-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Contacts List */}
          {activeTab === 'contacts' && (
            <div className="space-y-4">
              {contacts.length === 0 ? (
                <div className="text-center py-16 text-zinc-500">
                  <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
                  <p>아직 문의가 없습니다.</p>
                </div>
              ) : (
                contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className={`bg-zinc-900 border rounded-xl p-5 cursor-pointer hover:border-[#00FFD1]/50 transition-colors ${contact.status === 'new' ? 'border-[#00FFD1]' : 'border-zinc-800'
                      }`}
                    onClick={() => handleViewContact(contact)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-white">{contact.name}</h3>
                          {contact.status === 'new' && (
                            <span className="text-xs bg-[#00FFD1] text-black px-2 py-0.5 rounded-full font-bold">NEW</span>
                          )}
                          {contact.status === 'replied' && (
                            <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">답변 완료</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-zinc-400 text-sm mb-2">
                          <Mail size={14} />
                          {contact.email}
                        </div>
                        <p className="text-zinc-300 text-sm line-clamp-2">{contact.message}</p>
                        {contact.createdAt && (
                          <p className="text-zinc-500 text-xs mt-3">
                            {new Date(contact.createdAt instanceof Date ? contact.createdAt : (contact.createdAt as any).toDate()).toLocaleString('ko-KR')}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeletingContactId(contact.id);
                        }}
                        className="p-2 bg-zinc-800 hover:bg-red-500 hover:text-white rounded-lg transition-colors ml-4"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Service Modal */}
      {editingService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Edit Service</h3>
              <button onClick={() => setEditingService(null)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleSaveService} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Description</label>
                <textarea
                  value={editingService.desc}
                  onChange={(e) => setEditingService({ ...editingService, desc: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none h-32 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Icon Type</label>
                <select
                  value={editingService.iconType}
                  onChange={(e) => setEditingService({ ...editingService, iconType: e.target.value as any })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                >
                  <option value="PenTool">PenTool</option>
                  <option value="Code">Code</option>
                  <option value="Zap">Zap</option>
                  <option value="Layers">Layers</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-[#00FFD1] text-black font-bold rounded-lg hover:bg-[#00cca7] disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Service Modal */}
      {isAddingService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Add New Service</h3>
              <button onClick={() => setIsAddingService(false)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleAddService} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newService.title}
                  onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                  placeholder="Service Title"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Description</label>
                <textarea
                  required
                  value={newService.desc}
                  onChange={(e) => setNewService({ ...newService, desc: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none h-32 resize-none"
                  placeholder="Service Description"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Icon Type</label>
                <select
                  value={newService.iconType}
                  onChange={(e) => setNewService({ ...newService, iconType: e.target.value as any })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                >
                  <option value="PenTool">PenTool</option>
                  <option value="Code">Code</option>
                  <option value="Zap">Zap</option>
                  <option value="Layers">Layers</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsAddingService(false)}
                  className="px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-[#00FFD1] text-black font-bold rounded-lg hover:bg-[#00cca7] disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating...' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Portfolio Modal */}
      {editingPortfolio && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Edit Project</h3>
              <button onClick={() => setEditingPortfolio(null)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleSavePortfolio} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  value={editingPortfolio.title}
                  onChange={(e) => setEditingPortfolio({ ...editingPortfolio, title: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Category</label>
                <select
                  value={editingPortfolio.category}
                  onChange={(e) => setEditingPortfolio({ ...editingPortfolio, category: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                >
                  <option value="Design">Design</option>
                  <option value="Coding">Coding</option>
                  <option value="Automation">Automation</option>
                  <option value="Contents">Contents</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">이미지</label>
                <input
                  type="file"
                  ref={editFileInputRef}
                  onChange={(e) => handleFileChange(e, true)}
                  accept="image/*"
                  className="hidden"
                />
                <div
                  onClick={() => editFileInputRef.current?.click()}
                  onDrop={(e) => handleDrop(e, true)}
                  onDragOver={handleDragOver}
                  className="border-2 border-dashed border-zinc-700 rounded-lg p-4 text-center cursor-pointer hover:border-[#00FFD1] transition-colors"
                >
                  {uploadProgress?.status === 'uploading' ? (
                    <div className="space-y-2">
                      <div className="w-8 h-8 border-4 border-[#00FFD1] border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-zinc-400 text-sm">업로드 중... {Math.round(uploadProgress.progress)}%</p>
                    </div>
                  ) : editingPortfolio.image ? (
                    <div className="space-y-2">
                      <img src={editingPortfolio.image} alt="Current" className="max-h-24 mx-auto rounded-lg" />
                      <p className="text-[#00FFD1] text-xs">클릭하여 이미지 변경</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload size={24} className="mx-auto text-zinc-500" />
                      <p className="text-zinc-400 text-sm">이미지 업로드</p>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Description</label>
                <textarea
                  value={editingPortfolio.description}
                  onChange={(e) => setEditingPortfolio({ ...editingPortfolio, description: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none h-32 resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingPortfolio(null)}
                  className="px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-[#00FFD1] text-black font-bold rounded-lg hover:bg-[#00cca7] disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Portfolio Modal */}
      {isAddingPortfolio && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Add New Project</h3>
              <button onClick={() => setIsAddingPortfolio(false)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleAddPortfolio} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newPortfolio.title}
                  onChange={(e) => setNewPortfolio({ ...newPortfolio, title: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                  placeholder="Project Title"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Category</label>
                <select
                  value={newPortfolio.category}
                  onChange={(e) => setNewPortfolio({ ...newPortfolio, category: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none"
                >
                  <option value="Design">Design</option>
                  <option value="Coding">Coding</option>
                  <option value="Automation">Automation</option>
                  <option value="Contents">Contents</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">이미지 업로드</label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => handleFileChange(e, false)}
                  accept="image/*"
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDrop={(e) => handleDrop(e, false)}
                  onDragOver={handleDragOver}
                  className="border-2 border-dashed border-zinc-700 rounded-lg p-6 text-center cursor-pointer hover:border-[#00FFD1] transition-colors"
                >
                  {uploadProgress?.status === 'uploading' ? (
                    <div className="space-y-2">
                      <div className="w-8 h-8 border-4 border-[#00FFD1] border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-zinc-400 text-sm">업로드 중... {Math.round(uploadProgress.progress)}%</p>
                      <div className="w-full bg-zinc-800 rounded-full h-2">
                        <div
                          className="bg-[#00FFD1] h-2 rounded-full transition-all"
                          style={{ width: `${uploadProgress.progress}%` }}
                        />
                      </div>
                    </div>
                  ) : imagePreview ? (
                    <div className="space-y-2">
                      <img src={imagePreview} alt="Preview" className="max-h-32 mx-auto rounded-lg" />
                      <p className="text-[#00FFD1] text-sm">클릭하여 다른 이미지 선택</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload size={32} className="mx-auto text-zinc-500" />
                      <p className="text-zinc-400">클릭하거나 이미지를 드래그하세요</p>
                      <p className="text-zinc-500 text-xs">JPEG, PNG, GIF, WebP (최대 5MB)</p>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Description</label>
                <textarea
                  value={newPortfolio.description}
                  onChange={(e) => setNewPortfolio({ ...newPortfolio, description: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-[#00FFD1] outline-none h-32 resize-none"
                  placeholder="Project Description"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsAddingPortfolio(false)}
                  className="px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-[#00FFD1] text-black font-bold rounded-lg hover:bg-[#00cca7] disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating...' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Service Confirmation */}
      {deletingServiceId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-md rounded-2xl p-6 shadow-2xl text-center">
            <div className="text-red-400 mb-4">
              <Trash2 size={48} className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">서비스를 삭제하시겠습니까?</h3>
            <p className="text-zinc-400 mb-6">이 작업은 되돌릴 수 없습니다.</p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeletingServiceId(null)}
                className="px-6 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
              >
                취소
              </button>
              <button
                onClick={() => handleDeleteService(deletingServiceId)}
                disabled={isSubmitting}
                className="px-6 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 disabled:opacity-50"
              >
                {isSubmitting ? '삭제 중...' : '삭제'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Portfolio Confirmation */}
      {deletingPortfolioId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-md rounded-2xl p-6 shadow-2xl text-center">
            <div className="text-red-400 mb-4">
              <Trash2 size={48} className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">프로젝트를 삭제하시겠습니까?</h3>
            <p className="text-zinc-400 mb-6">이 작업은 되돌릴 수 없습니다.</p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeletingPortfolioId(null)}
                className="px-6 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
              >
                취소
              </button>
              <button
                onClick={() => handleDeletePortfolio(deletingPortfolioId)}
                disabled={isSubmitting}
                className="px-6 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 disabled:opacity-50"
              >
                {isSubmitting ? '삭제 중...' : '삭제'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Contact Modal */}
      {viewingContact && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">문의 상세</h3>
              <button onClick={() => setViewingContact(null)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">이름</label>
                <p className="text-white font-medium">{viewingContact.name}</p>
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">이메일</label>
                <a href={`mailto:${viewingContact.email}`} className="text-[#00FFD1] hover:underline flex items-center gap-2">
                  <Mail size={16} />
                  {viewingContact.email}
                </a>
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">문의 내용</label>
                <p className="text-white whitespace-pre-wrap bg-black/50 p-4 rounded-lg">{viewingContact.message}</p>
              </div>
              {viewingContact.createdAt && (
                <p className="text-zinc-500 text-sm">
                  접수일: {new Date(viewingContact.createdAt instanceof Date ? viewingContact.createdAt : (viewingContact.createdAt as any).toDate()).toLocaleString('ko-KR')}
                </p>
              )}
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={async () => {
                  await updateContact(viewingContact.id, { status: 'replied' });
                  setViewingContact(null);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <CheckCircle size={18} />
                답변 완료 처리
              </button>
              <button
                onClick={() => setViewingContact(null)}
                className="px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Contact Confirmation */}
      {deletingContactId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-md rounded-2xl p-6 shadow-2xl text-center">
            <div className="text-red-400 mb-4">
              <Trash2 size={48} className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">문의를 삭제하시겠습니까?</h3>
            <p className="text-zinc-400 mb-6">이 작업은 되돌릴 수 없습니다.</p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeletingContactId(null)}
                className="px-6 py-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
              >
                취소
              </button>
              <button
                onClick={() => handleDeleteContact(deletingContactId)}
                disabled={isSubmitting}
                className="px-6 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 disabled:opacity-50"
              >
                {isSubmitting ? '삭제 중...' : '삭제'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
