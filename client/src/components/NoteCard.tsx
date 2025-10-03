import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Mic, Play, Pause, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface NoteCardProps {
  id: string;
  title: string;
  content?: string;
  type: "text" | "audio";
  linkedTask?: string;
  createdAt: string;
  onPlay?: (id: string) => void;
}

export function NoteCard({
  id,
  title,
  content,
  type,
  linkedTask,
  createdAt,
  onPlay
}: NoteCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    onPlay?.(id);
    console.log(`Note ${id} ${isPlaying ? 'paused' : 'playing'}`);
  };

  return (
    <Card
      className="p-4 hover-elevate transition-all"
      data-testid={`card-note-${id}`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={cn(
              "p-1.5 rounded-md",
              type === "audio" ? "bg-chart-5/10" : "bg-primary/10"
            )}>
              {type === "audio" ? (
                <Mic className="h-4 w-4 text-chart-5" />
              ) : (
                <FileText className="h-4 w-4 text-primary" />
              )}
            </div>
            <h3 className="font-medium text-sm">{title}</h3>
          </div>
          <span className="text-xs text-muted-foreground">{createdAt}</span>
        </div>
        
        {content && type === "text" && (
          <p className="text-sm text-muted-foreground line-clamp-3">{content}</p>
        )}

        {type === "audio" && (
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={handlePlayPause}
              data-testid={`button-play-${id}`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
              <div className={cn(
                "h-full bg-chart-5 transition-all",
                isPlaying && "animate-pulse"
              )} style={{ width: '35%' }} />
            </div>
            <span className="text-xs text-muted-foreground">2:14</span>
          </div>
        )}

        {linkedTask && (
          <Badge variant="outline" className="text-xs gap-1">
            <LinkIcon className="h-3 w-3" />
            {linkedTask}
          </Badge>
        )}
      </div>
    </Card>
  );
}
