import { WalletCard } from "@/components/WalletCard";
import { TransactionItem } from "@/components/TransactionItem";
import { BudgetAlert } from "@/components/BudgetAlert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Plus, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useState } from "react";
import { AddTransactionDialog } from "@/components/AddTransactionDialog";

export default function Finance() {
  const [addTransactionOpen, setAddTransactionOpen] = useState(false);

  const transactions = [
    {
      id: '1',
      type: 'income' as const,
      amount: 5000,
      category: 'راتب',
      description: 'راتب شهر يناير',
      date: 'اليوم',
      walletType: 'بنك'
    },
    {
      id: '2',
      type: 'expense' as const,
      amount: 350,
      category: 'مستلزمات',
      description: 'تسوق من السوبر ماركت',
      date: 'أمس',
      walletType: 'نقدي'
    },
    {
      id: '3',
      type: 'expense' as const,
      amount: 150,
      category: 'مواصلات',
      description: 'بنزين السيارة',
      date: 'قبل يومين',
      walletType: 'بطاقة'
    },
    {
      id: '4',
      type: 'expense' as const,
      amount: 200,
      category: 'طعام',
      description: 'عشاء في مطعم',
      date: 'قبل 3 أيام',
      walletType: 'نقدي'
    }
  ];

  const totalBalance = 13340;
  const monthlyIncome = 5000;
  const monthlyExpenses = 2840;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">الماليات</h1>
        <Button onClick={() => setAddTransactionOpen(true)} data-testid="button-add-transaction">
          <Plus className="h-4 w-4 ml-2" />
          عملية جديدة
        </Button>
      </div>

      <Card className="p-6 bg-gradient-to-br from-primary/5 to-background">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10">
              <Wallet className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">إجمالي الرصيد</p>
              <p className="text-4xl font-bold" data-testid="text-total-balance">
                {totalBalance.toLocaleString('ar-EG')} ج.م
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-chart-2" />
              <div>
                <p className="text-xs text-muted-foreground">الدخل هذا الشهر</p>
                <p className="text-lg font-semibold text-chart-2">
                  +{monthlyIncome.toLocaleString('ar-EG')} ج.م
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-destructive" />
              <div>
                <p className="text-xs text-muted-foreground">المصروفات هذا الشهر</p>
                <p className="text-lg font-semibold text-destructive">
                  -{monthlyExpenses.toLocaleString('ar-EG')} ج.م
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="text-lg font-semibold mb-3">المحافظ</h2>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-4">
            <WalletCard type="نقدي" balance={1500} />
            <WalletCard type="بطاقة" balance={3240} />
            <WalletCard type="بنك" balance={8600} />
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-4">
            <h2 className="text-lg font-semibold mb-4">آخر العمليات</h2>
            <div className="space-y-2">
              {transactions.map(transaction => (
                <TransactionItem key={transaction.id} {...transaction} />
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">الميزانيات</h2>
          <BudgetAlert
            category="مصاريف منزلية"
            spent={2850}
            limit={3000}
            severity="warning"
            message="اقتربت من حد الميزانية"
          />
          <BudgetAlert
            category="ترفيه"
            spent={450}
            limit={800}
            severity="success"
            message="إنفاق معتدل"
          />
        </div>
      </div>

      <AddTransactionDialog open={addTransactionOpen} onOpenChange={setAddTransactionOpen} />
    </div>
  );
}
