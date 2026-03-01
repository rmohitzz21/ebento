import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Edit2,
  Trash2,
  MoreVertical,
  CalendarHeart,
  Camera,
  UtensilsCrossed,
  Music,
  Building2,
  Flower2,
  Sparkles,
  Car,
  Cake,
  Shirt,
  Speaker,
  Package,
  Search,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { categories as allCategories } from '@/data';
import type { Category } from '@/types';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const iconMap: Record<string, React.ElementType> = {
  CalendarHeart,
  Camera,
  UtensilsCrossed,
  Music,
  Building2,
  Flower2,
  Sparkles,
  Car,
  Cake,
  Shirt,
  Speaker,
  Package,
};

export function ServiceCategories() {
  const { addNotification } = useApp();
  const [categories, setCategories] = useState<Category[]>(allCategories);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{
    isOpen: boolean;
    categoryId: string;
    categoryName: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: 'Package',
  });

  const filteredCategories = categories.filter(
    (cat) =>
      searchQuery === '' ||
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    const newCategory: Category = {
      id: `cat${Date.now()}`,
      name: formData.name,
      description: formData.description,
      icon: formData.icon,
      serviceCount: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
    };

    setCategories([...categories, newCategory]);
    setShowAddModal(false);
    setFormData({ name: '', description: '', icon: 'Package' });

    addNotification({
      title: 'Category Added',
      message: `${newCategory.name} has been added successfully.`,
      type: 'success',
    });
  };

  const handleEdit = () => {
    if (!selectedCategory) return;

    setCategories(
      categories.map((cat) =>
        cat.id === selectedCategory.id
          ? { ...cat, name: formData.name, description: formData.description, icon: formData.icon }
          : cat
      )
    );
    setShowEditModal(false);

    addNotification({
      title: 'Category Updated',
      message: `${formData.name} has been updated successfully.`,
      type: 'success',
    });
  };

  const handleDelete = () => {
    if (!confirmDelete) return;

    setCategories(categories.filter((cat) => cat.id !== confirmDelete.categoryId));
    setConfirmDelete(null);

    addNotification({
      title: 'Category Deleted',
      message: `${confirmDelete.categoryName} has been deleted.`,
      type: 'warning',
    });
  };

  const toggleStatus = (category: Category) => {
    setCategories(
      categories.map((cat) =>
        cat.id === category.id
          ? { ...cat, status: cat.status === 'active' ? 'inactive' : 'active' }
          : cat
      )
    );

    addNotification({
      title: 'Status Updated',
      message: `${category.name} is now ${category.status === 'active' ? 'inactive' : 'active'}.`,
      type: 'success',
    });
  };

  const openEditModal = (category: Category) => {
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      icon: category.icon,
    });
    setShowEditModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-semibold text-white">Service Categories</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            Manage service categories for vendors
          </p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-violet-500 hover:bg-violet-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative max-w-sm"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
        <Input
          type="text"
          placeholder="Search categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={cn(
            'pl-10 pr-4 py-2',
            'bg-[#1A1D26] border-[#374151]',
            'text-white placeholder:text-[#64748B]',
            'focus:border-violet-500 focus:ring-violet-500/20',
            'rounded-xl'
          )}
        />
      </motion.div>

      {/* Categories Grid */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 },
          },
        }}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {filteredCategories.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              icon={Search}
              title="No categories found"
              description="Try adjusting your search criteria"
              action={{
                label: 'Add Category',
                onClick: () => setShowAddModal(true),
              }}
            />
          </div>
        ) : (
          filteredCategories.map((category) => {
            const Icon = iconMap[category.icon] || Package;
            return (
              <motion.div
                key={category.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className={cn(
                  'group relative p-5 rounded-xl',
                  'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
                  'border border-[#374151]/50',
                  'hover:border-violet-500/30 transition-all duration-200'
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center',
                      'bg-violet-500/20 text-violet-400'
                    )}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#252A3A] transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="bg-[#1A1D26] border-[#374151]"
                    >
                      <DropdownMenuItem
                        onClick={() => openEditModal(category)}
                        className="text-white hover:bg-[#252A3A] cursor-pointer"
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          setConfirmDelete({
                            isOpen: true,
                            categoryId: category.id,
                            categoryName: category.name,
                          })
                        }
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <h3 className="text-white font-semibold mb-1">{category.name}</h3>
                <p className="text-[#94A3B8] text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-violet-400 font-medium">
                      {category.serviceCount}
                    </span>
                    <span className="text-[#64748B] text-sm">services</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={category.status} />
                    <Switch
                      checked={category.status === 'active'}
                      onCheckedChange={() => toggleStatus(category)}
                      className="data-[state=checked]:bg-violet-500"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* Add Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="bg-[#1A1D26] border-[#374151] text-white">
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="name">Category Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter category name"
                className="bg-[#252A3A] border-[#374151] text-white mt-1"
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Enter description"
                className="bg-[#252A3A] border-[#374151] text-white mt-1"
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button
              variant="outline"
              onClick={() => setShowAddModal(false)}
              className="bg-transparent border-[#374151] text-white hover:bg-[#252A3A]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAdd}
              disabled={!formData.name || !formData.description}
              className="bg-violet-500 hover:bg-violet-600 text-white"
            >
              Add Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="bg-[#1A1D26] border-[#374151] text-white">
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="edit-name">Category Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter category name"
                className="bg-[#252A3A] border-[#374151] text-white mt-1"
              />
            </div>
            <div>
              <Label htmlFor="edit-description">Description</Label>
              <Input
                id="edit-description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Enter description"
                className="bg-[#252A3A] border-[#374151] text-white mt-1"
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button
              variant="outline"
              onClick={() => setShowEditModal(false)}
              className="bg-transparent border-[#374151] text-white hover:bg-[#252A3A]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleEdit}
              disabled={!formData.name || !formData.description}
              className="bg-violet-500 hover:bg-violet-600 text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirm Delete */}
      {confirmDelete && (
        <ConfirmDialog
          isOpen={confirmDelete.isOpen}
          onClose={() => setConfirmDelete(null)}
          onConfirm={handleDelete}
          title="Delete Category"
          description={`Are you sure you want to delete "${confirmDelete.categoryName}"? This action cannot be undone.`}
          confirmText="Delete"
          confirmVariant="destructive"
        />
      )}
    </div>
  );
}
