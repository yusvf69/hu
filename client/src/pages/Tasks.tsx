import { TaskCard } from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Plus, Search, Filter } from "lucide-react";
import { useState } from "react";
import { AddTaskDialog } from "@/components/AddTaskDialog";
import { cn } from "@/lib/utils";

export default function Tasks() {
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ['الكل', 'عمل', 'دراسة', 'رياضة', 'مواعيد', 'شخصي'];

  const allTasks = [
    {
      id: '1',
      title: 'مراجعة التقرير الشهري',
      description: 'إنهاء مراجعة التقرير المالي وإرساله للمدير',
      category: 'عمل',
      completed: false,
      dueDate: 'اليوم 3:00 م',
      recurrence: 'شهري'
    },
    {
      id: '2',
      title: 'تمارين الصباح',
      category: 'رياضة',
      completed: true,
      recurrence: 'يومي'
    },
    {
      id: '3',
      title: 'دراسة React Advanced',
      description: 'قراءة الفصل الثالث عن Custom Hooks',
      category: 'دراسة',
      completed: false,
      dueDate: 'غداً'
    },
    {
      id: '4',
      title: 'موعد الطبيب',
      category: 'مواعيد',
      completed: false,
      dueDate: 'بعد غد 4:00 م'
    },
    {
      id: '5',
      title: 'كتابة المقال',
      description: 'إنهاء مقال عن البرمجة الحديثة',
      category: 'عمل',
      completed: false,
      dueDate: 'الأسبوع القادم'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">المهام</h1>
        <Button onClick={() => setAddTaskOpen(true)} data-testid="button-add-task">
          <Plus className="h-4 w-4 ml-2" />
          مهمة جديدة
        </Button>
      </div>

      <Card className="p-4">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مهمة..."
              className="pr-10"
              data-testid="input-search-tasks"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            {categories.map((cat) => (
              <Badge
                key={cat}
                variant={selectedCategory === cat || (selectedCategory === null && cat === 'الكل') ? "default" : "outline"}
                className="cursor-pointer hover-elevate active-elevate-2 whitespace-nowrap"
                onClick={() => setSelectedCategory(cat === 'الكل' ? null : cat)}
                data-testid={`badge-filter-${cat}`}
              >
                {cat}
              </Badge>
            ))}
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {allTasks
          .filter(task => !selectedCategory || task.category === selectedCategory)
          .filter(task => !searchQuery || task.title.includes(searchQuery))
          .map(task => (
            <TaskCard key={task.id} {...task} />
          ))}
      </div>

      {allTasks.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">لا توجد مهام بعد</p>
          <Button className="mt-4" onClick={() => setAddTaskOpen(true)}>
            <Plus className="h-4 w-4 ml-2" />
            إضافة أول مهمة
          </Button>
        </Card>
      )}

      <AddTaskDialog open={addTaskOpen} onOpenChange={setAddTaskOpen} />
    </div>
  );
}
