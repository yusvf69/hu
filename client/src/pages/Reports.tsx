import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingUp, Target, Award, Download, Heart, Camera } from "lucide-react";
import { useLanguage } from "@/lib/language-provider";

export default function Reports() {
  const { t } = useLanguage();

  const currentMonth = new Date().toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' });

  const monthlyData = {
    tasksCompleted: 42,
    notesCreated: 28,
    photosAdded: 25,
    averageMood: 4.3,
    totalExpenses: 8500,
    totalIncome: 12000,
    pointsEarned: 650,
  };

  const suggestions = [
    "استمر في المحافظة على نمط الإنفاق المعتدل",
    "حاول زيادة عدد المهام المنجزة يومياً",
    "نشاطك في التصوير اليومي ممتاز - استمر!",
    "مزاجك العام جيد، حاول ممارسة الرياضة أكثر لتحسينه",
  ];

  const moodTrend = [
    { date: '1', mood: 4 },
    { date: '5', mood: 5 },
    { date: '10', mood: 3 },
    { date: '15', mood: 4 },
    { date: '20', mood: 5 },
    { date: '25', mood: 4 },
    { date: '30', mood: 5 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t('reports')}</h1>
          <p className="text-muted-foreground mt-1">ملخص شهر {currentMonth}</p>
        </div>
        <Button data-testid="button-download-report">
          <Download className="h-4 w-4 ml-2" />
          تحميل التقرير
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-br from-chart-1/10 to-background">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-1/20">
              <Target className="h-5 w-5 text-chart-1" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">المهام المنجزة</p>
              <p className="text-2xl font-bold">{monthlyData.tasksCompleted}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-chart-2/10 to-background">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-2/20">
              <Heart className="h-5 w-5 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">متوسط المزاج</p>
              <p className="text-2xl font-bold">{monthlyData.averageMood} / 5</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-chart-3/10 to-background">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-3/20">
              <Camera className="h-5 w-5 text-chart-3" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">الصور المضافة</p>
              <p className="text-2xl font-bold">{monthlyData.photosAdded}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-chart-5/10 to-background">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-5/20">
              <Award className="h-5 w-5 text-chart-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">النقاط المكتسبة</p>
              <p className="text-2xl font-bold">{monthlyData.pointsEarned}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5" />
              تطور المزاج خلال الشهر
            </h2>
            <div className="h-48 flex items-end justify-between gap-2">
              {moodTrend.map((item) => (
                <div key={item.date} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-chart-2 rounded-t-md transition-all hover-elevate"
                    style={{ height: `${item.mood * 20}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              الملخص المالي
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">إجمالي الدخل</span>
                <span className="text-lg font-bold text-chart-2">
                  +{monthlyData.totalIncome.toLocaleString('ar-EG')} ج.م
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">إجمالي المصروفات</span>
                <span className="text-lg font-bold text-destructive">
                  -{monthlyData.totalExpenses.toLocaleString('ar-EG')} ج.م
                </span>
              </div>
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">الفرق</span>
                  <span className="text-xl font-bold text-chart-2">
                    +{(monthlyData.totalIncome - monthlyData.totalExpenses).toLocaleString('ar-EG')} ج.م
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target className="h-5 w-5" />
              اقتراحات للتحسين
            </h2>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 p-3 rounded-lg bg-muted/50"
                >
                  <Badge variant="outline" className="mt-0.5 flex-shrink-0">
                    {index + 1}
                  </Badge>
                  <p className="text-sm">{suggestion}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="h-5 w-5" />
              الإنجازات هذا الشهر
            </h2>
            <div className="space-y-2">
              <Badge className="w-full justify-start bg-chart-2/10 text-chart-2 border-chart-2/30">
                🏆 30 يوم متتالي
              </Badge>
              <Badge className="w-full justify-start bg-chart-3/10 text-chart-3 border-chart-3/30">
                📸 25 صورة يومية
              </Badge>
              <Badge className="w-full justify-start bg-chart-1/10 text-chart-1 border-chart-1/30">
                ✅ 40+ مهمة منجزة
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
