import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Banknote,
  ArrowDownLeft,
  ArrowUpRight,
  Loader2,
  Building2,
  CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { earningsSummary, withdrawals as initialWithdrawals } from '@/data/transactions';
import { bankDetails } from '@/data/user';
import type { Withdrawal } from '@/types';
import { cn } from '@/lib/utils';
import { ToastContainer, type ToastType } from '@/components/ui-custom/Toast';

export function Withdraw() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(initialWithdrawals);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: string; type: ToastType; title: string; message?: string }>>([]);

  const availableBalance = 3640;

  const addToast = (type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();

    const withdrawAmount = Number(amount);
    if (!withdrawAmount || withdrawAmount <= 0) {
      addToast('error', 'Please enter a valid amount');
      return;
    }
    if (withdrawAmount > availableBalance) {
      addToast('error', 'Insufficient balance');
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newWithdrawal: Withdrawal = {
      id: `WDR-${129 + withdrawals.length}`,
      date: new Date().toISOString().split('T')[0],
      amount: withdrawAmount,
      method: `Bank Transfer (${bankDetails.accountNumber})`,
      status: 'pending',
      note: note || undefined
    };

    setWithdrawals(prev => [newWithdrawal, ...prev]);
    setAmount('');
    setNote('');
    setIsSubmitting(false);
    addToast('success', 'Withdrawal request submitted', 'Your request is being processed');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-semibold text-[#1B1B2F]">Withdraw</h1>
        <p className="text-[#6B6B82] mt-1">Secure transfers to your linked account.</p>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-[#6E56F8] to-[#8B5CF6] rounded-[28px] p-8 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-white/70 text-sm">Available Balance</p>
            <p className="text-4xl font-bold mt-1">{formatCurrency(availableBalance)}</p>
            <p className="text-white/70 text-sm mt-2">
              Next payout: {earningsSummary.nextPayoutDate}
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="font-medium">{bankDetails.bankName}</p>
              <p className="text-sm text-white/70">{bankDetails.accountNumber}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Withdraw Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <h3 className="font-semibold text-[#1B1B2F] mb-6">Request Withdrawal</h3>
          <form onSubmit={handleWithdraw} className="space-y-4">
            <div>
              <Label htmlFor="amount" className="text-[#1B1B2F]">Amount</Label>
              <div className="relative mt-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B6B82]">$</span>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="pl-8 h-12 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-[#6B6B82]">
                  Available: {formatCurrency(availableBalance)}
                </span>
                <button
                  type="button"
                  onClick={() => setAmount(availableBalance.toString())}
                  className="text-xs text-[#6E56F8] hover:underline"
                >
                  Withdraw all
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="method" className="text-[#1B1B2F]">Withdrawal Method</Label>
              <div className="mt-1 p-4 rounded-xl bg-[#F8F8FC] flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F3F0FF] flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-[#6E56F8]" />
                </div>
                <div>
                  <p className="font-medium text-[#1B1B2F]">{bankDetails.bankName}</p>
                  <p className="text-sm text-[#6B6B82]">{bankDetails.accountNumber}</p>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="note" className="text-[#1B1B2F]">Note (Optional)</Label>
              <Input
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note..."
                className="mt-1 h-12 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !amount}
              className="w-full h-12 bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Banknote className="w-4 h-4 mr-2" />
                  Request Withdrawal
                </>
              )}
            </Button>
          </form>
        </motion.div>

        {/* Withdrawal History */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <h3 className="font-semibold text-[#1B1B2F] mb-6">Withdrawal History</h3>
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {withdrawals.map((withdrawal, index) => (
              <motion.div
                key={withdrawal.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                className="flex items-center justify-between p-4 rounded-xl bg-[#F8F8FC]"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    withdrawal.status === 'completed' ? "bg-green-50" :
                    withdrawal.status === 'pending' ? "bg-amber-50" : "bg-[#F3F0FF]"
                  )}>
                    {withdrawal.status === 'completed' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : withdrawal.status === 'pending' ? (
                      <Loader2 className="w-5 h-5 text-amber-600 animate-spin" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-[#6E56F8]" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-[#1B1B2F]">{withdrawal.id}</p>
                    <p className="text-sm text-[#6B6B82]">{withdrawal.method}</p>
                    {withdrawal.note && (
                      <p className="text-xs text-[#6B6B82] mt-0.5">{withdrawal.note}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#1B1B2F]">{formatCurrency(withdrawal.amount)}</p>
                  <p className="text-sm text-[#6B6B82]">
                    {new Date(withdrawal.date).toLocaleDateString()}
                  </p>
                  <span className={cn(
                    "inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium",
                    withdrawal.status === 'completed' ? "bg-green-50 text-green-600" :
                    withdrawal.status === 'pending' ? "bg-amber-50 text-amber-600" :
                    "bg-[#F3F0FF] text-[#6E56F8]"
                  )}>
                    {withdrawal.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
