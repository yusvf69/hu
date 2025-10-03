import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Bell, Shield, Award, Download, Trash2 } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [taskPoints, setTaskPoints] = useState('10');
  const [goalPoints, setGoalPoints] = useState('50');

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold">الإعدادات</h1>

      <Card className="p-6">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Bell className="h-5 w-5" />
              الإشعارات
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifications">تفعيل الإشعارات</Label>
                  <p className="text-sm text-muted-foreground">
                    استقبال تنبيهات للمهام والتذكيرات
                  </p>
                </div>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                  data-testid="switch-notifications"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="sound">الصوت</Label>
                  <p className="text-sm text-muted-foreground">
                    تشغيل الأصوات عند الإشعارات
                  </p>
                </div>
                <Switch
                  id="sound"
                  checked={soundEnabled}
                  onCheckedChange={setSoundEnabled}
                  data-testid="switch-sound"
                />
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              المظهر
            </h2>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>الوضع المظلم</Label>
                <p className="text-sm text-muted-foreground">
                  التبديل بين الوضع الفاتح والمظلم
                </p>
              </div>
              <ThemeToggle />
            </div>
          </div>

          <Separator />

          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Award className="h-5 w-5" />
              نظام النقاط
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="task-points">نقاط إكمال المهمة</Label>
                <Input
                  id="task-points"
                  type="number"
                  value={taskPoints}
                  onChange={(e) => setTaskPoints(e.target.value)}
                  data-testid="input-task-points"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-points">نقاط الوصول لهدف</Label>
                <Input
                  id="goal-points"
                  type="number"
                  value={goalPoints}
                  onChange={(e) => setGoalPoints(e.target.value)}
                  data-testid="input-goal-points"
                />
              </div>

              <Button variant="outline" className="w-full">
                حفظ التغييرات
              </Button>
            </div>
          </div>

          <Separator />

          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5" />
              البيانات والخصوصية
            </h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start" data-testid="button-export">
                <Download className="h-4 w-4 ml-2" />
                تصدير البيانات
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start text-destructive hover:text-destructive"
                data-testid="button-delete-data"
              >
                <Trash2 className="h-4 w-4 ml-2" />
                حذف جميع البيانات
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-muted/50">
        <p className="text-sm text-muted-foreground text-center">
          إدارتي - الإصدار 1.0.0
        </p>
      </Card>
    </div>
  );
}
