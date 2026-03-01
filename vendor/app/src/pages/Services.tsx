import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Grid3X3,
  List,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  DollarSign,
  MoreVertical,
  Search,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui-custom/Badge';
import { Switch } from '@/components/ui/switch';
import { EmptyState } from '@/components/ui-custom/EmptyState';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { services as initialServices, categories } from '@/data/services';
import type { Service } from '@/types';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export function Services() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deletingService, setDeletingService] = useState<Service | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleServiceStatus = (serviceId: string) => {
    setServices(prev => prev.map(service =>
      service.id === serviceId
        ? { ...service, status: service.status === 'active' ? 'inactive' : 'active' }
        : service
    ));
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setIsEditModalOpen(true);
  };

  const handleDelete = (service: Service) => {
    setDeletingService(service);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deletingService) {
      setServices(prev => prev.filter(s => s.id !== deletingService.id));
      setDeletingService(null);
      setIsDeleteModalOpen(false);
    }
  };

  const saveEdit = () => {
    if (editingService) {
      setServices(prev => prev.map(s =>
        s.id === editingService.id ? editingService : s
      ));
      setEditingService(null);
      setIsEditModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-semibold text-[#1B1B2F]">My Services</h1>
          <p className="text-[#6B6B82] mt-1">Manage your service offerings</p>
        </div>
        <Link to="/services/add">
          <Button className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl gap-2">
            <Plus className="w-4 h-4" />
            Add Service
          </Button>
        </Link>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6B82]" />
          <Input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 h-11 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#F8F8FC]"
            >
              <X className="w-4 h-4 text-[#6B6B82]" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-11 px-4 rounded-xl border border-[#E7E7EF] bg-white text-sm text-[#1B1B2F] focus:border-[#6E56F8] focus:outline-none focus:ring-2 focus:ring-[#6E56F8]/20"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <div className="flex items-center bg-white rounded-xl border border-[#E7E7EF] p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === 'grid' ? "bg-[#F3F0FF] text-[#6E56F8]" : "text-[#6B6B82] hover:bg-[#F8F8FC]"
              )}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === 'list' ? "bg-[#F3F0FF] text-[#6E56F8]" : "text-[#6B6B82] hover:bg-[#F8F8FC]"
              )}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Services Grid/List */}
      {filteredServices.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No services found"
          description="Try adjusting your search or filter criteria"
          actionLabel="Clear filters"
          onAction={() => { setSearchQuery(''); setSelectedCategory('all'); }}
        />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={viewMode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              viewMode === 'grid'
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            )}
          >
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className={cn(
                  "bg-white rounded-[28px] shadow-[0_18px_40px_rgba(27,27,47,0.10)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(27,27,47,0.14)]",
                  viewMode === 'list' && "flex flex-col sm:flex-row"
                )}
              >
                {/* Image */}
                <div className={cn(
                  "relative overflow-hidden",
                  viewMode === 'grid' ? "aspect-[16/10]" : "sm:w-48 aspect-[16/10] sm:aspect-auto"
                )}>
                  <img
                    src={service.images[0]}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="purple">{service.category}</Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[#1B1B2F] line-clamp-1">{service.title}</h3>
                      <div className="flex items-center gap-1 mt-1 text-[#6B6B82]">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="text-xs">{service.location}</span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors">
                          <MoreVertical className="w-4 h-4 text-[#6B6B82]" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem onClick={() => handleEdit(service)} className="gap-2">
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(service)}
                          className="gap-2 text-red-500 focus:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-[#6E56F8]" />
                      <span className="font-semibold text-[#1B1B2F]">{service.price.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-xs font-medium",
                        service.status === 'active' ? "text-green-600" : "text-[#6B6B82]"
                      )}>
                        {service.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                      <Switch
                        checked={service.status === 'active'}
                        onCheckedChange={() => toggleServiceStatus(service.id)}
                      />
                    </div>
                  </div>

                  {viewMode === 'list' && (
                    <p className="text-sm text-[#6B6B82] mt-3 line-clamp-2">{service.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="rounded-3xl max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Service</DialogTitle>
            <DialogDescription>Make changes to your service below.</DialogDescription>
          </DialogHeader>
          {editingService && (
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium text-[#1B1B2F]">Title</label>
                <Input
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="mt-1 rounded-xl"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1B1B2F]">Price</label>
                <Input
                  type="number"
                  value={editingService.price}
                  onChange={(e) => setEditingService({ ...editingService, price: Number(e.target.value) })}
                  className="mt-1 rounded-xl"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1B1B2F]">Description</label>
                <textarea
                  value={editingService.description}
                  onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                  className="mt-1 w-full px-4 py-3 rounded-xl border border-[#E7E7EF] focus:border-[#6E56F8] focus:outline-none focus:ring-2 focus:ring-[#6E56F8]/20 resize-none"
                  rows={3}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button onClick={saveEdit} className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Service</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{deletingService?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button onClick={confirmDelete} variant="destructive" className="rounded-xl">
              Delete Service
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
