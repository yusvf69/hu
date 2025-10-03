import { NoteCard } from "@/components/NoteCard";
import { RecordButton } from "@/components/RecordButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, FileText, Mic } from "lucide-react";
import { useState } from "react";

export default function Notes() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'text' | 'audio'>('all');

  const allNotes = [
    {
      id: '1',
      title: 'أفكار للمشروع الجديد',
      content: 'يجب التركيز على تجربة المستخدم وجعل التطبيق سهل الاستخدام. أيضاً يجب إضافة ميزة المزامنة التلقائية.',
      type: 'text' as const,
      createdAt: 'اليوم 10:30 ص'
    },
    {
      id: '2',
      title: 'ملاحظة صوتية - اجتماع العمل',
      type: 'audio' as const,
      linkedTask: 'مراجعة التقرير',
      createdAt: 'أمس 2:15 م'
    },
    {
      id: '3',
      title: 'قائمة المشتريات',
      content: 'حليب، خبز، بيض، خضروات، فواكه، زبادي',
      type: 'text' as const,
      createdAt: 'قبل يومين'
    },
    {
      id: '4',
      title: 'ملاحظات من الدورة',
      content: 'النقاط المهمة: useState للحالة، useEffect للتأثيرات الجانبية، useContext للبيانات المشتركة',
      type: 'text' as const,
      linkedTask: 'دراسة React',
      createdAt: 'قبل 3 أيام'
    },
    {
      id: '5',
      title: 'تسجيل صوتي - الأهداف الشهرية',
      type: 'audio' as const,
      createdAt: 'قبل أسبوع'
    }
  ];

  const filteredNotes = allNotes.filter(note => {
    const matchesSearch = !searchQuery || note.title.includes(searchQuery);
    const matchesType = filterType === 'all' || note.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">الملاحظات</h1>
        <Button data-testid="button-add-note">
          <Plus className="h-4 w-4 ml-2" />
          ملاحظة جديدة
        </Button>
      </div>

      <Card className="p-4">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في الملاحظات..."
              className="pr-10"
              data-testid="input-search-notes"
            />
          </div>

          <div className="flex items-center gap-2">
            <Badge
              variant={filterType === 'all' ? "default" : "outline"}
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setFilterType('all')}
              data-testid="badge-filter-all"
            >
              الكل
            </Badge>
            <Badge
              variant={filterType === 'text' ? "default" : "outline"}
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setFilterType('text')}
              data-testid="badge-filter-text"
            >
              <FileText className="h-3 w-3 ml-1" />
              نصية
            </Badge>
            <Badge
              variant={filterType === 'audio' ? "default" : "outline"}
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setFilterType('audio')}
              data-testid="badge-filter-audio"
            >
              <Mic className="h-3 w-3 ml-1" />
              صوتية
            </Badge>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.map(note => (
          <NoteCard key={note.id} {...note} />
        ))}
      </div>

      {filteredNotes.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">لا توجد ملاحظات بعد</p>
          <Button className="mt-4">
            <Plus className="h-4 w-4 ml-2" />
            إضافة أول ملاحظة
          </Button>
        </Card>
      )}

      <RecordButton />
    </div>
  );
}
