import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Flag, CheckCircle, XCircle, Eye, AlertTriangle, User, Building2, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { FilterBar } from '@/components/common/FilterBar';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { reports as allReports } from '@/data';
import type { Report } from '@/types';
import { cn, formatDate, truncateText } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'open', label: 'Open' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'dismissed', label: 'Dismissed' },
];

export function Reports() {
  const { addNotification } = useApp();
  const [reports, setReports] = useState<Report[]>(allReports);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    reportId: string;
    action: 'resolve' | 'dismiss';
  } | null>(null);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        searchQuery === '' ||
        report.reportedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.reporterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.reason.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || report.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reports, searchQuery, statusFilter]);

  const vendorReports = filteredReports.filter((r) => r.type === 'vendor');
  const userReports = filteredReports.filter((r) => r.type === 'user');
  const bookingReports = filteredReports.filter((r) => r.type === 'booking');

  const openCount = reports.filter((r) => r.status === 'open').length;

  const handleAction = (action: 'resolve' | 'dismiss', report: Report) => {
    setConfirmAction({
      isOpen: true,
      title: action === 'resolve' ? 'Resolve Report' : 'Dismiss Report',
      description: `Are you sure you want to ${action} this report?`,
      reportId: report.id,
      action,
    });
  };

  const executeAction = () => {
    if (!confirmAction) return;

    const { reportId, action } = confirmAction;

    setReports((prev) =>
      prev.map((r) => {
        if (r.id === reportId) {
          return { ...r, status: action === 'resolve' ? 'resolved' : 'dismissed' };
        }
        return r;
      })
    );

    const report = reports.find((r) => r.id === reportId);
    if (report) {
      addNotification({
        title: `Report ${action === 'resolve' ? 'Resolved' : 'Dismissed'}`,
        message: `The report regarding ${report.reportedName} has been ${action === 'resolve' ? 'resolved' : 'dismissed'}.`,
        type: action === 'resolve' ? 'success' : 'info',
      });
    }

    setConfirmAction(null);
    setShowDetailModal(false);
  };

  const getTypeIcon = (type: Report['type']) => {
    switch (type) {
      case 'vendor':
        return <Building2 className="w-4 h-4 text-violet-400" />;
      case 'user':
        return <User className="w-4 h-4 text-blue-400" />;
      case 'booking':
        return <Calendar className="w-4 h-4 text-emerald-400" />;
    }
  };

  const columns = [
    {
      key: 'type',
      header: 'Type',
      width: '10%',
      render: (report: Report) => getTypeIcon(report.type),
    },
    {
      key: 'reportedName',
      header: 'Reported',
      width: '20%',
      render: (report: Report) => (
        <div>
          <p className="text-white font-medium">{report.reportedName}</p>
          <p className="text-[#94A3B8] text-xs capitalize">{report.type}</p>
        </div>
      ),
    },
    {
      key: 'reporterName',
      header: 'Reported By',
      width: '15%',
      render: (report: Report) => (
        <span className="text-[#94A3B8] text-sm">{report.reporterName}</span>
      ),
    },
    {
      key: 'reason',
      header: 'Reason',
      width: '20%',
      render: (report: Report) => (
        <span className="text-white text-sm">{report.reason}</span>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      width: '20%',
      render: (report: Report) => (
        <span className="text-[#94A3B8] text-sm">
          {truncateText(report.description, 40)}
        </span>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      width: '10%',
      render: (report: Report) => formatDate(report.date),
    },
    {
      key: 'status',
      header: 'Status',
      width: '10%',
      render: (report: Report) => <StatusBadge status={report.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '10%',
      render: (report: Report) =>
        report.status === 'open' ? (
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedReport(report);
                setShowDetailModal(true);
              }}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-violet-400 hover:bg-violet-500/10 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedReport(report);
              setShowDetailModal(true);
            }}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-violet-400 hover:bg-violet-500/10 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        ),
    },
  ];

  const renderTable = (data: Report[]) => (
    <DataTable
      columns={columns}
      data={data}
      keyExtractor={(report) => report.id}
      onRowClick={(report) => {
        setSelectedReport(report);
        setShowDetailModal(true);
      }}
    />
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-semibold text-white">Reports & Disputes</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            Manage user reports and booking disputes
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-white font-medium">{reports.length}</p>
            <p className="text-[#94A3B8] text-xs">Total Reports</p>
          </div>
        </div>
      </motion.div>

      {/* Open Reports Alert */}
      {openCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            'p-4 rounded-xl flex items-center gap-3',
            'bg-red-500/10 border border-red-500/30'
          )}
        >
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-red-400 text-sm">
            You have <strong>{openCount}</strong> open reports that require attention.
          </p>
        </motion.div>
      )}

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
            placeholder="Search reports..."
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

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-[#1A1D26] border border-[#374151] mb-4">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              All ({filteredReports.length})
            </TabsTrigger>
            <TabsTrigger
              value="vendors"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              Vendors ({vendorReports.length})
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              Users ({userReports.length})
            </TabsTrigger>
            <TabsTrigger
              value="bookings"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              Bookings ({bookingReports.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {filteredReports.length === 0 ? (
              <EmptyState
                icon={Flag}
                title="No reports found"
                description="Try adjusting your search or filter criteria"
              />
            ) : (
              renderTable(filteredReports)
            )}
          </TabsContent>

          <TabsContent value="vendors">
            {vendorReports.length === 0 ? (
              <EmptyState
                icon={Building2}
                title="No vendor reports"
                description="No vendor reports match your criteria"
              />
            ) : (
              renderTable(vendorReports)
            )}
          </TabsContent>

          <TabsContent value="users">
            {userReports.length === 0 ? (
              <EmptyState
                icon={User}
                title="No user reports"
                description="No user reports match your criteria"
              />
            ) : (
              renderTable(userReports)
            )}
          </TabsContent>

          <TabsContent value="bookings">
            {bookingReports.length === 0 ? (
              <EmptyState
                icon={Calendar}
                title="No booking disputes"
                description="No booking disputes match your criteria"
              />
            ) : (
              renderTable(bookingReports)
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Detail Modal */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent
          className={cn(
            'bg-[#1A1D26] border-[#374151] text-white max-w-lg'
          )}
        >
          {selectedReport && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold flex items-center gap-2">
                  {getTypeIcon(selectedReport.type)}
                  Report Details
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8] text-sm">Status</span>
                  <StatusBadge status={selectedReport.status} />
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#252A3A]/50">
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Reported</p>
                    <p className="text-white font-medium">
                      {selectedReport.reportedName}
                    </p>
                    <p className="text-[#64748B] text-xs capitalize">
                      {selectedReport.type}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Reported By</p>
                    <p className="text-white font-medium">
                      {selectedReport.reporterName}
                    </p>
                  </div>
                </div>

                {/* Reason */}
                <div>
                  <p className="text-[#94A3B8] text-xs mb-2">Reason</p>
                  <p className="text-white font-medium">{selectedReport.reason}</p>
                </div>

                {/* Description */}
                <div>
                  <p className="text-[#94A3B8] text-xs mb-2">Description</p>
                  <p className="text-white leading-relaxed">
                    {selectedReport.description}
                  </p>
                </div>

                {/* Date */}
                <div className="pt-4 border-t border-[#374151]">
                  <p className="text-[#64748B] text-sm">
                    Reported on {formatDate(selectedReport.date)}
                  </p>
                </div>

                {/* Actions */}
                {selectedReport.status === 'open' && (
                  <DialogFooter className="gap-3">
                    <Button
                      onClick={() =>
                        handleAction('dismiss', selectedReport)
                      }
                      variant="outline"
                      className="bg-transparent border-[#374151] text-white hover:bg-[#252A3A]"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Dismiss
                    </Button>
                    <Button
                      onClick={() =>
                        handleAction('resolve', selectedReport)
                      }
                      className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Resolve
                    </Button>
                  </DialogFooter>
                )}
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
          confirmText={confirmAction.action === 'resolve' ? 'Resolve' : 'Dismiss'}
          confirmVariant={confirmAction.action === 'resolve' ? 'default' : 'outline'}
        />
      )}
    </div>
  );
}
