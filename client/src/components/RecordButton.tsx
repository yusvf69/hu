import { Button } from "@/components/ui/button";
import { Mic, Square } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface RecordButtonProps {
  onRecordStart?: () => void;
  onRecordStop?: (audioBlob: Blob) => void;
}

export function RecordButton({ onRecordStart, onRecordStop }: RecordButtonProps) {
  const [isRecording, setIsRecording] = useState(false);

  const handleToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
      onRecordStart?.();
      console.log('Recording started');
    } else {
      setIsRecording(false);
      onRecordStop?.(new Blob());
      console.log('Recording stopped');
    }
  };

  return (
    <Button
      size="icon"
      onClick={handleToggle}
      data-testid="button-record"
      className={cn(
        "fixed bottom-6 left-6 h-14 w-14 rounded-full shadow-lg z-50 transition-all",
        isRecording 
          ? "bg-destructive hover:bg-destructive/90 animate-pulse" 
          : "bg-chart-5 hover:bg-chart-5/90"
      )}
    >
      {isRecording ? (
        <Square className="h-6 w-6 text-white" />
      ) : (
        <Mic className="h-6 w-6 text-white" />
      )}
    </Button>
  );
}
