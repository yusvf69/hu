import { PhotoUpload } from "@/components/PhotoUpload";
import { MoodSelector } from "@/components/MoodSelector";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Camera, Heart } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/language-provider";

export default function Journal() {
  const { t } = useLanguage();
  const [todayMood, setTodayMood] = useState<number | undefined>();
  const [hasPhoto, setHasPhoto] = useState(false);

  const recentPhotos = [
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      caption: 'يوم جميل في الطبيعة',
      date: 'أمس',
      mood: 5
    },
    {
      id: '2',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      caption: 'وقت القهوة الصباحية',
      date: 'قبل يومين',
      mood: 4
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{t('dailyJournal')}</h1>
        <p className="text-muted-foreground mt-1">
          {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {!hasPhoto && (
        <Card className="p-4 bg-chart-4/10 border-chart-4/30">
          <div className="flex items-center gap-3">
            <Camera className="h-5 w-5 text-chart-4" />
            <p className="text-sm font-medium text-chart-4">
              {t('photoReminder')}
            </p>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Camera className="h-5 w-5" />
              {t('uploadPhoto')}
            </h2>
            <PhotoUpload onUpload={() => setHasPhoto(true)} />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5" />
              {t('todayMood')}
            </h2>
            <Card className="p-4">
              <MoodSelector value={todayMood} onChange={setTodayMood} />
            </Card>
          </div>

          <Card className="p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              ملخص هذا الأسبوع
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">الصور المضافة</span>
                <Badge variant="outline">5 صور</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">متوسط المزاج</span>
                <Badge variant="outline">4.2 / 5 😊</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">الأيام المتتالية</span>
                <Badge variant="outline" className="bg-chart-2/10 text-chart-2">
                  7 أيام 🔥
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">الذكريات الأخيرة</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentPhotos.map((photo) => (
            <Card
              key={photo.id}
              className="overflow-hidden hover-elevate transition-all cursor-pointer"
              data-testid={`card-photo-${photo.id}`}
            >
              <div className="aspect-square relative">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-2 right-2 text-lg">
                  {photo.mood === 5 ? '😄' : photo.mood === 4 ? '🙂' : '😐'}
                </Badge>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium line-clamp-1">{photo.caption}</p>
                <p className="text-xs text-muted-foreground mt-1">{photo.date}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
