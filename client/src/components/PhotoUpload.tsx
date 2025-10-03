import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Upload, X } from "lucide-react";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface PhotoUploadProps {
  onUpload?: (file: File, caption: string) => void;
}

export function PhotoUpload({ onUpload }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = () => {
    if (file) {
      onUpload?.(file, caption);
      console.log('Photo uploaded:', { file: file.name, caption });
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setFile(null);
    setCaption("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {!preview ? (
          <div
            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center hover-elevate transition-all cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            data-testid="dropzone-photo"
          >
            <Camera className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">أضف صورة اليوم</p>
            <p className="text-sm text-muted-foreground mb-4">
              اضغط هنا لاختيار صورة أو اسحبها هنا
            </p>
            <Button variant="outline" data-testid="button-select-photo">
              <Upload className="h-4 w-4 ml-2" />
              اختر صورة
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-64 object-cover"
                data-testid="img-preview"
              />
              <Button
                size="icon"
                variant="destructive"
                className="absolute top-2 left-2"
                onClick={handleRemove}
                data-testid="button-remove-photo"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="caption">وصف الصورة (اختياري)</Label>
              <Textarea
                id="caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="اكتب وصف للحظة..."
                rows={3}
                data-testid="input-photo-caption"
              />
            </div>

            <Button
              className="w-full"
              onClick={handleUpload}
              data-testid="button-upload-photo"
            >
              حفظ الصورة
            </Button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          data-testid="input-file"
        />
      </div>
    </Card>
  );
}
