import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Ban, CheckCircle, MoreVertical, Calendar, ShoppingBag } from 'lucide-react';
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
import { users as allUsers } from '@/data';
import type { User } from '@/types';
import { cn, formatDate } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
];

export function UserManagement() {
  const { addNotification } = useApp();
  const [users, setUsers] = useState<User[]>(allUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    userId: string;
    action: 'suspend' | 'activate';
  } | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        searchQuery === '' ||
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || user.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [users, searchQuery, statusFilter]);

  const handleAction = (action: 'suspend' | 'activate', user: User) => {
    setConfirmAction({
      isOpen: true,
      title: action === 'suspend' ? 'Suspend User' : 'Activate User',
      description: `Are you sure you want to ${action} ${user.name}?`,
      userId: user.id,
      action,
    });
  };

  const executeAction = () => {
    if (!confirmAction) return;

    const { userId, action } = confirmAction;

    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          return {
            ...u,
            status: action === 'activate' ? 'active' : 'suspended',
          };
        }
        return u;
      })
    );

    const user = users.find((u) => u.id === userId);
    if (user) {
      addNotification({
        title: `User ${action === 'activate' ? 'Activated' : 'Suspended'}`,
        message: `${user.name} has been ${action === 'activate' ? 'activated' : 'suspended'}.`,
        type: action === 'activate' ? 'success' : 'warning',
      });
    }

    setConfirmAction(null);
  };

  const columns = [
    {
      key: 'name',
      header: 'User',
      width: '35%',
      render: (user: User) => (
        <div className="flex items-center gap-3">
          <Avatar name={user.name} size="sm" />
          <div>
            <p className="text-white font-medium">{user.name}</p>
            <p className="text-[#94A3B8] text-xs">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'totalBookings',
      header: 'Bookings',
      width: '15%',
      render: (user: User) => (
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-[#64748B]" />
          <span className="text-white">{user.totalBookings}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: (user: User) => <StatusBadge status={user.status} />,
    },
    {
      key: 'joinDate',
      header: 'Joined',
      width: '20%',
      render: (user: User) => formatDate(user.joinDate),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '15%',
      render: (user: User) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedUser(user);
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
              {user.status === 'active' ? (
                <DropdownMenuItem
                  onClick={() => handleAction('suspend', user)}
                  className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
                >
                  <Ban className="w-4 h-4 mr-2" />
                  Suspend
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  onClick={() => handleAction('activate', user)}
                  className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Activate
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
          <h2 className="text-xl font-semibold text-white">User Management</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            Manage platform users and their accounts
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-white font-medium">{users.length}</p>
            <p className="text-[#94A3B8] text-xs">Total Users</p>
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
            placeholder="Search users..."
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
          ]}
          onFilterChange={(filters) => {
            setStatusFilter(filters.status || 'all');
          }}
        />
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {filteredUsers.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No users found"
            description="Try adjusting your search or filter criteria"
          />
        ) : (
          <DataTable
            columns={columns}
            data={filteredUsers}
            keyExtractor={(user) => user.id}
            onRowClick={(user) => {
              setSelectedUser(user);
              setShowProfileModal(true);
            }}
          />
        )}
      </motion.div>

      {/* Profile Modal */}
      <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
        <DialogContent
          className={cn(
            'bg-[#1A1D26] border-[#374151] text-white max-w-lg'
          )}
        >
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold">
                  User Profile
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Header Info */}
                <div className="flex items-start gap-4">
                  <Avatar name={selectedUser.name} size="lg" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      {selectedUser.name}
                    </h3>
                    <p className="text-[#94A3B8]">{selectedUser.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <StatusBadge status={selectedUser.status} />
                      <span className="text-[#64748B] text-sm">
                        Joined {formatDate(selectedUser.joinDate)}
                      </span>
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
                      <ShoppingBag className="w-4 h-4 text-violet-400" />
                      <span className="text-[#94A3B8] text-sm">Total Bookings</span>
                    </div>
                    <p className="text-2xl font-bold text-white">
                      {selectedUser.totalBookings}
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
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span className="text-[#94A3B8] text-sm">Member Since</span>
                    </div>
                    <p className="text-lg font-bold text-white">
                      {formatDate(selectedUser.joinDate)}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#374151]">
                  {selectedUser.status === 'active' ? (
                    <Button
                      onClick={() => {
                        setShowProfileModal(false);
                        handleAction('suspend', selectedUser);
                      }}
                      variant="outline"
                      className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
                    >
                      <Ban className="w-4 h-4 mr-2" />
                      Suspend Account
                    </Button>
                  ) : (
                    <Button
                      onClick={() => {
                        setShowProfileModal(false);
                        handleAction('activate', selectedUser);
                      }}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Activate Account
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
          confirmText={confirmAction.action === 'activate' ? 'Activate' : 'Suspend'}
          confirmVariant={confirmAction.action === 'activate' ? 'default' : 'destructive'}
        />
      )}
    </div>
  );
}
