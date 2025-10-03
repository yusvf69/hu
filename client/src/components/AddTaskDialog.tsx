import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Repeat, X } from "lucide-react";
import { useState } from "react";

interface AddTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categories = ['عمل', 'دراسة', 'رياضة', 'مواعيد', 'شخصي'];
const recurrenceOptions = ['يومي', 'أسبوعي', 'شهري', 'سنوي'];

export function AddTaskDialog({ open, onOpenChange }: AddTaskDialogProps) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    console.log('Task created:', { title, category: selectedCategory });
    onOpenChange(false);
    setTitle('');
    setSelectedCategory('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" data-testid="dialog-add-task">
        <DialogHeader>
          <DialogTitle>إضافة مهمة جديدة</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">العنوان</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: مراجعة التقرير"
              data-testid="input-task-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">الوصف (اختياري)</Label>
            <Textarea
              id="description"
              placeholder="تفاصيل المهمة..."
              rows={3}
              data-testid="input-task-description"
            />
          </div>

          <div className="space-y-2">
            <Label>التصنيف</Label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Badge
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => setSelectedCategory(cat)}
                  data-testid={`badge-category-${cat}`}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>التاريخ</Label>
              <Button variant="outline" className="w-full justify-start" data-testid="button-select-date">
                <Calendar className="h-4 w-4 ml-2" />
                اختر التاريخ
              </Button>
            </div>

            <div className="space-y-2">
              <Label>الوقت</Label>
              <Button variant="outline" className="w-full justify-start" data-testid="button-select-time">
                <Clock className="h-4 w-4 ml-2" />
                اختر الوقت
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="recurrence">التكرار</Label>
            <Select>
              <SelectTrigger data-testid="select-recurrence">
                <SelectValue placeholder="اختر نمط التكرار" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">بدون تكرار</SelectItem>
                {recurrenceOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
              data-testid="button-save-task"
            >
              حفظ المهمة
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
