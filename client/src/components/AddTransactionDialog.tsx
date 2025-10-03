import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

interface AddTransactionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const expenseCategories = ['مستلزمات', 'منزلية', 'مواصلات', 'طعام', 'ترفيه', 'أخرى'];
const incomeCategories = ['راتب', 'مشروع جانبي', 'استثمار', 'أخرى'];
const walletTypes = ['نقدي', 'بطاقة', 'بنك'];

export function AddTransactionDialog({ open, onOpenChange }: AddTransactionDialogProps) {
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');

  const handleSubmit = () => {
    console.log('Transaction created:', { type, amount });
    onOpenChange(false);
    setAmount('');
  };

  const categories = type === 'income' ? incomeCategories : expenseCategories;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" data-testid="dialog-add-transaction">
        <DialogHeader>
          <DialogTitle>إضافة عملية جديدة</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>نوع العملية</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={type === 'expense' ? 'default' : 'outline'}
                className="justify-start"
                onClick={() => setType('expense')}
                data-testid="button-type-expense"
              >
                <TrendingDown className="h-4 w-4 ml-2" />
                مصروف
              </Button>
              <Button
                variant={type === 'income' ? 'default' : 'outline'}
                className="justify-start"
                onClick={() => setType('income')}
                data-testid="button-type-income"
              >
                <TrendingUp className="h-4 w-4 ml-2" />
                دخل
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">المبلغ (ج.م)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              data-testid="input-amount"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">التصنيف</Label>
            <Select>
              <SelectTrigger data-testid="select-category">
                <SelectValue placeholder="اختر التصنيف" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="wallet">المحفظة</Label>
            <Select>
              <SelectTrigger data-testid="select-wallet">
                <SelectValue placeholder="اختر المحفظة" />
              </SelectTrigger>
              <SelectContent>
                {walletTypes.map((wallet) => (
                  <SelectItem key={wallet} value={wallet}>
                    {wallet}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">الوصف (اختياري)</Label>
            <Textarea
              id="description"
              placeholder="تفاصيل العملية..."
              rows={2}
              data-testid="input-transaction-description"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel"
            >
              إلغاء
            </Button>
            <Button
              className="flex-1"
              onClick={handleSubmit}
              data-testid="button-save-transaction"
            >
              حفظ العملية
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
