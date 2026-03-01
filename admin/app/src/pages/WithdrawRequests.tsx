import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, XCircle, Wallet, AlertCircle, TrendingUp, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { FilterBar } from '@/components/common/FilterBar';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { withdrawRequests as allRequests, getTotalPendingAmount } from '@/data';
import type { WithdrawRequest } from '@/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

export function WithdrawRequests() {
  const { addNotification } = useApp();
  const [requests, setRequests] = useState<WithdrawRequest[]>(allRequests);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [confirmAction, setConfirmAction] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    requestId: string;
    action: 'approve' | 'reject';
  } | null>(null);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        searchQuery === '' ||
        request.vendorName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchQuery, statusFilter]);

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const pendingAmount = getTotalPendingAmount();
  const approvedToday = requests.filter(
    (r) => r.status === 'approved'
  ).length;

  const handleAction = (action: 'approve' | 'reject', request: WithdrawRequest) => {
    setConfirmAction({
      isOpen: true,
      title: action === 'approve' ? 'Approve Withdrawal' : 'Reject Withdrawal',
      description: `Are you sure you want to ${action} the withdrawal request from ${request.vendorName} for ${formatCurrency(request.finalPayable)}?`,
      requestId: request.id,
      action,
    });
  };

  const executeAction = () => {
    if (!confirmAction) return;

    const { requestId, action } = confirmAction;

    setRequests((prev) =>
      prev.map((r) => {
        if (r.id === requestId) {
          return { ...r, status: action === 'approve' ? 'approved' : 'rejected' };
        }
        return r;
      })
    );

    const request = requests.find((r) => r.id === requestId);
    if (request) {
      addNotification({
        title: `Withdrawal ${action === 'approve' ? 'Approved' : 'Rejected'}`,
        message: `${request.vendorName}'s withdrawal for ${formatCurrency(request.finalPayable)} has been ${action === 'approve' ? 'approved' : 'rejected'}.`,
        type: action === 'approve' ? 'success' : 'warning',
      });
    }

    setConfirmAction(null);
  };

  const columns = [
    {
      key: 'vendorName',
      header: 'Vendor',
      width: '20%',
    },
    {
      key: 'requestedAmount',
      header: 'Requested',
      width: '15%',
      render: (request: WithdrawRequest) => (
        <span className="text-white">{formatCurrency(request.requestedAmount)}</span>
      ),
    },
    {
      key: 'commissionDeducted',
      header: 'Commission',
      width: '15%',
      render: (request: WithdrawRequest) => (
        <span className="text-amber-400">{formatCurrency(request.commissionDeducted)}</span>
      ),
    },
    {
      key: 'finalPayable',
      header: 'Final Payable',
      width: '15%',
      render: (request: WithdrawRequest) => (
        <span className="text-emerald-400 font-medium">
          {formatCurrency(request.finalPayable)}
        </span>
      ),
    },
    {
      key: 'paymentMethod',
      header: 'Method',
      width: '12%',
      render: (request: WithdrawRequest) => (
        <span className="text-[#94A3B8] text-sm">{request.paymentMethod}</span>
      ),
    },
    {
      key: 'requestDate',
      header: 'Date',
      width: '12%',
      render: (request: WithdrawRequest) => formatDate(request.requestDate),
    },
    {
      key: 'status',
      header: 'Status',
      width: '10%',
      render: (request: WithdrawRequest) => <StatusBadge status={request.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '15%',
      render: (request: WithdrawRequest) =>
        request.status === 'pending' ? (
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAction('approve', request);
              }}
              className="p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition-colors"
              title="Approve"
            >
              <CheckCircle className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAction('reject', request);
              }}
              className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
              title="Reject"
            >
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <span className="text-[#64748B] text-sm">-</span>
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
          <h2 className="text-xl font-semibold text-white">Withdraw Requests</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            Manage vendor withdrawal requests
          </p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div
          className={cn(
            'p-5 rounded-xl',
            'bg-gradient-to-br from-amber-500/10 to-amber-600/5',
            'border border-amber-500/30'
          )}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-[#94A3B8] text-sm">Pending Requests</p>
              <p className="text-2xl font-bold text-white">{pendingCount}</p>
            </div>
          </div>
          <p className="text-amber-400 text-sm">
            {formatCurrency(pendingAmount)} total pending
          </p>
        </div>

        <div
          className={cn(
            'p-5 rounded-xl',
            'bg-gradient-to-br from-emerald-500/10 to-emerald-600/5',
            'border border-emerald-500/30'
          )}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-[#94A3B8] text-sm">Processed Today</p>
              <p className="text-2xl font-bold text-white">{approvedToday}</p>
            </div>
          </div>
          <p className="text-emerald-400 text-sm">
            {formatCurrency(
              requests
                .filter((r) => r.status === 'approved')
                .reduce((sum, r) => sum + r.finalPayable, 0)
            )} processed
          </p>
        </div>

        <div
          className={cn(
            'p-5 rounded-xl',
            'bg-gradient-to-br from-violet-500/10 to-violet-600/5',
            'border border-violet-500/30'
          )}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <p className="text-[#94A3B8] text-sm">Total Requests</p>
              <p className="text-2xl font-bold text-white">{requests.length}</p>
            </div>
          </div>
          <p className="text-violet-400 text-sm">
            {formatCurrency(
              requests.reduce((sum, r) => sum + r.finalPayable, 0)
            )} lifetime
          </p>
        </div>
      </motion.div>

      {/* Pending Alert */}
      {pendingCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            'p-4 rounded-xl flex items-center gap-3',
            'bg-amber-500/10 border border-amber-500/30'
          )}
        >
          <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <p className="text-amber-400 text-sm">
            You have <strong>{pendingCount}</strong> pending withdrawal requests totaling{' '}
            <strong>{formatCurrency(pendingAmount)}</strong> that require your attention.
          </p>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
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
        transition={{ delay: 0.3 }}
      >
        {filteredRequests.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No requests found"
            description="Try adjusting your search or filter criteria"
          />
        ) : (
          <DataTable
            columns={columns}
            data={filteredRequests}
            keyExtractor={(request) => request.id}
          />
        )}
      </motion.div>

      {/* Confirm Dialog */}
      {confirmAction && (
        <ConfirmDialog
          isOpen={confirmAction.isOpen}
          onClose={() => setConfirmAction(null)}
          onConfirm={executeAction}
          title={confirmAction.title}
          description={confirmAction.description}
          confirmText={confirmAction.action === 'approve' ? 'Approve' : 'Reject'}
          confirmVariant={confirmAction.action === 'approve' ? 'default' : 'destructive'}
        />
      )}
    </div>
  );
}
