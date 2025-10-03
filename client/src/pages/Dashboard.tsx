import { StatCard } from "@/components/StatCard";
import { TaskCard } from "@/components/TaskCard";
import { NoteCard } from "@/components/NoteCard";
import { BudgetAlert } from "@/components/BudgetAlert";
import { PointsDisplay } from "@/components/PointsDisplay";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, FileText, Wallet, Trophy, Plus, MessageSquare } from "lucide-react";
import { useState } from "react";
import { AddTaskDialog } from "@/components/AddTaskDialog";

export default function Dashboard() {
  const [addTaskOpen, setAddTaskOpen] = useState(false);

  const upcomingTasks = [
    {
      id: '1',
      title: 'مراجعة التقرير الشهري',
      description: 'إنهاء مراجعة التقرير المالي',
      category: 'عمل',
      completed: false,
      dueDate: 'اليوم 3:00 م',
      recurrence: 'شهري'
    },
    {
      id: '2',
      title: 'تمارين الصباح',
      category: 'رياضة',
      completed: false,
      recurrence: 'يومي'
    },
    {
      id: '3',
      title: 'اجتماع الفريق',
      category: 'عمل',
      completed: false,
      dueDate: 'غداً 10:00 ص'
    }
  ];

  const recentNotes = [
    {
      id: '1',
      title: 'أفكار للمشروع',
      content: 'التركيز على تجربة المستخدم وسهولة الاستخدام',
      type: 'text' as const,
      createdAt: 'اليوم'
    },
    {
      id: '2',
      title: 'ملاحظة صوتية',
      type: 'audio' as const,
      createdAt: 'أمس'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">مرحباً بك!</h1>
          <p className="text-muted-foreground mt-1">
            {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Button size="icon" variant="outline" data-testid="button-chat">
          <MessageSquare className="h-5 w-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="المهام اليوم"
          value={8}
          icon={CheckCircle2}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="الملاحظات"
          value={24}
          icon={FileText}
        />
        <StatCard
          title="الرصيد الحالي"
          value="13,340 ج.م"
          icon={Wallet}
          trend={{ value: 8, isPositive: false }}
        />
        <StatCard
          title="النقاط"
          value={1850}
          icon={Trophy}
          trend={{ value: 25, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">المهام القادمة</h2>
              <Button size="sm" onClick={() => setAddTaskOpen(true)} data-testid="button-add-task">
                <Plus className="h-4 w-4 ml-2" />
                إضافة
              </Button>
            </div>
            <div className="space-y-3">
              {upcomingTasks.map(task => (
                <TaskCard key={task.id} {...task} />
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h2 className="text-lg font-semibold mb-4">الملاحظات الأخيرة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recentNotes.map(note => (
                <NoteCard key={note.id} {...note} />
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <PointsDisplay
            totalPoints={1850}
            level={5}
            nextLevelPoints={2000}
            badges={['محترف المهام', 'مدير مالي']}
          />

          <div className="space-y-3">
            <h2 className="text-lg font-semibold">تنبيهات الميزانية</h2>
            <BudgetAlert
              category="مصاريف منزلية"
              spent={2850}
              limit={3000}
              severity="warning"
              message="اقتربت من حد الميزانية"
            />
          </div>
        </div>
      </div>

      <AddTaskDialog open={addTaskOpen} onOpenChange={setAddTaskOpen} />
    </div>
  );
}
