import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  CheckCircle,
  XCircle,
  Ban,
  Search,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Avatar } from '@/components/common/Avatar';
import { FilterBar } from '@/components/common/FilterBar';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { vendors as allVendors, categories } from '@/data';
import type { Vendor } from '@/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'suspended', label: 'Suspended' },
];

const categoryOptions = [
  { value: 'all', label: 'All Categories' },
  ...categories.map((c) => ({ value: c.name, label: c.name })),
];

export function VendorManagement() {
  const { addNotification } = useApp();
  const [vendors, setVendors] = useState<Vendor[]>(allVendors);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    vendorId: string;
    action: 'approve' | 'reject' | 'suspend';
  } | null>(null);

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const matchesSearch =
        searchQuery === '' ||
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || vendor.status === statusFilter;

      const matchesCategory =
        categoryFilter === 'all' || vendor.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [vendors, searchQuery, statusFilter, categoryFilter]);

  const handleAction = (action: 'approve' | 'reject' | 'suspend', vendor: Vendor) => {
    setConfirmAction({
      isOpen: true,
      title:
        action === 'approve'
          ? 'Approve Vendor'
          : action === 'reject'
          ? 'Reject Vendor'
          : 'Suspend Vendor',
      description: `Are you sure you want to ${action} ${vendor.name}?`,
      vendorId: vendor.id,
      action,
    });
  };

  const executeAction = () => {
    if (!confirmAction) return;

    const { vendorId, action } = confirmAction;

    setVendors((prev) =>
      prev.map((v) => {
        if (v.id === vendorId) {
          return {
            ...v,
            status: action === 'approve' ? 'approved' : action === 'reject' ? 'suspended' : 'suspended',
          };
        }
        return v;
      })
    );

    const vendor = vendors.find((v) => v.id === vendorId);
    if (vendor) {
      addNotification({
        title: `Vendor ${action === 'approve' ? 'Approved' : action === 'reject' ? 'Rejected' : 'Suspended'}`,
        message: `${vendor.name} has been ${action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'suspended'}.`,
        type: action === 'approve' ? 'success' : 'warning',
      });
    }

    setConfirmAction(null);
  };

  const columns = [
    {
      key: 'name',
      header: 'Vendor',
      width: '25%',
      render: (vendor: Vendor) => (
        <div className="flex items-center gap-3">
          <Avatar name={vendor.name} size="sm" />
          <div>
            <p className="text-white font-medium">{vendor.name}</p>
            <p className="text-[#94A3B8] text-xs">{vendor.businessName}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      header: 'Contact',
      width: '20%',
      render: (vendor: Vendor) => (
        <div>
          <p className="text-white text-sm">{vendor.email}</p>
          <p className="text-[#94A3B8] text-xs">{vendor.phone}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      width: '15%',
    },
    {
      key: 'status',
      header: 'Status',
      width: '12%',
      render: (vendor: Vendor) => <StatusBadge status={vendor.status} />,
    },
    {
      key: 'totalEarnings',
      header: 'Earnings',
      width: '13%',
      render: (vendor: Vendor) => (
        <span className="text-white font-medium">
          {formatCurrency(vendor.totalEarnings)}
        </span>
      ),
    },
    {
      key: 'joinDate',
      header: 'Joined',
      width: '10%',
      render: (vendor: Vendor) => formatDate(vendor.joinDate),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '5%',
      render: (vendor: Vendor) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedVendor(vendor);
              setShowProfileModal(true);
            }}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-violet-400 hover:bg-violet-500/10 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#252A3A] transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-[#1A1D26] border-[#374151]"
            >
              {vendor.status === 'pending' && (
                <>
                  <DropdownMenuItem
                    onClick={() => handleAction('approve', vendor)}
                    className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleAction('reject', vendor)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </DropdownMenuItem>
                </>
              )}
              {vendor.status === 'approved' && (
                <DropdownMenuItem
                  onClick={() => handleAction('suspend', vendor)}
                  className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
                >
                  <Ban className="w-4 h-4 mr-2" />
                  Suspend
                </DropdownMenuItem>
              )}
              {vendor.status === 'suspended' && (
                <DropdownMenuItem
                  onClick={() => handleAction('approve', vendor)}
                  className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Reactivate
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-semibold text-white">Vendor Management</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            Manage and monitor all platform vendors
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-white font-medium">{vendors.length}</p>
            <p className="text-[#94A3B8] text-xs">Total Vendors</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center gap-3"
      >
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <Input
            type="text"
            placeholder="Search vendors..."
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
        </div>
        <FilterBar
          filters={[
            {
              key: 'status',
              label: 'Status',
              type: 'select',
              options: statusOptions,
            },
            {
              key: 'category',
              label: 'Category',
              type: 'select',
              options: categoryOptions,
            },
          ]}
          onFilterChange={(filters) => {
            setStatusFilter(filters.status || 'all');
            setCategoryFilter(filters.category || 'all');
          }}
        />
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {filteredVendors.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No vendors found"
            description="Try adjusting your search or filter criteria"
          />
        ) : (
          <DataTable
            columns={columns}
            data={filteredVendors}
            keyExtractor={(vendor) => vendor.id}
            onRowClick={(vendor) => {
              setSelectedVendor(vendor);
              setShowProfileModal(true);
            }}
          />
        )}
      </motion.div>

      {/* Profile Modal */}
      <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
        <DialogContent
          className={cn(
            'bg-[#1A1D26] border-[#374151] text-white max-w-2xl max-h-[90vh] overflow-y-auto'
          )}
        >
          {selectedVendor && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold">
                  Vendor Profile
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Header Info */}
                <div className="flex items-start gap-4">
                  <Avatar name={selectedVendor.name} size="lg" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      {selectedVendor.name}
                    </h3>
                    <p className="text-[#94A3B8]">{selectedVendor.businessName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <StatusBadge status={selectedVendor.status} />
                      <span className="text-[#64748B] text-sm">
                        Joined {formatDate(selectedVendor.joinDate)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div
                  className={cn(
                    'grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl',
                    'bg-[#252A3A]/50'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center">
                      <Mail className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs">Email</p>
                      <p className="text-white text-sm">{selectedVendor.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Phone className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs">Phone</p>
                      <p className="text-white text-sm">{selectedVendor.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs">Address</p>
                      <p className="text-white text-sm">{selectedVendor.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/20 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs">Category</p>
                      <p className="text-white text-sm">{selectedVendor.category}</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div
                    className={cn(
                      'p-4 rounded-xl',
                      'bg-gradient-to-br from-violet-500/10 to-violet-600/5',
                      'border border-violet-500/20'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-violet-400" />
                      <span className="text-[#94A3B8] text-sm">Total Earnings</span>
                    </div>
                    <p className="text-2xl font-bold text-white">
                      {formatCurrency(selectedVendor.totalEarnings)}
                    </p>
                  </div>
                  <div
                    className={cn(
                      'p-4 rounded-xl',
                      'bg-gradient-to-br from-blue-500/10 to-blue-600/5',
                      'border border-blue-500/20'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-blue-400" />
                      <span className="text-[#94A3B8] text-sm">Bookings</span>
                    </div>
                    <p className="text-2xl font-bold text-white">24</p>
                  </div>
                </div>

                {/* Description */}
                {selectedVendor.description && (
                  <div>
                    <h4 className="text-white font-medium mb-2">About</h4>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">
                      {selectedVendor.description}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#374151]">
                  {selectedVendor.status === 'pending' && (
                    <>
                      <Button
                        onClick={() => {
                          setShowProfileModal(false);
                          handleAction('approve', selectedVendor);
                        }}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        onClick={() => {
                          setShowProfileModal(false);
                          handleAction('reject', selectedVendor);
                        }}
                        variant="outline"
                        className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </>
                  )}
                  {selectedVendor.status === 'approved' && (
                    <Button
                      onClick={() => {
                        setShowProfileModal(false);
                        handleAction('suspend', selectedVendor);
                      }}
                      variant="outline"
                      className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
                    >
                      <Ban className="w-4 h-4 mr-2" />
                      Suspend
                    </Button>
                  )}
                  {selectedVendor.status === 'suspended' && (
                    <Button
                      onClick={() => {
                        setShowProfileModal(false);
                        handleAction('approve', selectedVendor);
                      }}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Reactivate
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog */}
      {confirmAction && (
        <ConfirmDialog
          isOpen={confirmAction.isOpen}
          onClose={() => setConfirmAction(null)}
          onConfirm={executeAction}
          title={confirmAction.title}
          description={confirmAction.description}
          confirmText={confirmAction.action === 'approve' ? 'Approve' : confirmAction.action === 'reject' ? 'Reject' : 'Suspend'}
          confirmVariant={confirmAction.action === 'approve' ? 'default' : 'destructive'}
        />
      )}
    </div>
  );
}
