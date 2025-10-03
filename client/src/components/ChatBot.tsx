import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, Send, User, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-provider";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { ChatMessage } from "@shared/schema";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export function ChatBot() {
  const { language, t } = useLanguage();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: chatHistory = [] } = useQuery<ChatMessage[]>({
    queryKey: ['/api/chat/history'],
  });

  const messages: Message[] = chatHistory.map(msg => ({
    id: msg.id,
    role: msg.role as "user" | "model",
    content: msg.content,
    timestamp: new Date(msg.timestamp),
  }));

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest<{ response: string; timestamp: string }>('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language }),
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/chat/history'] });
    },
  });

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;

    chatMutation.mutate(input);
    setInput('');
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatMutation.isPending]);

  const initialMessage = language === "ar" 
    ? "مرحباً! أنا مريم، صديقتك وساعدتك الشخصية. كيف يمكنني مساعدتك اليوم؟ 💙"
    : "Hello! I'm Mariam, your friend and personal assistant. How can I help you today? 💙";

  const displayMessages = messages.length === 0 
    ? [{ id: 'initial', role: 'model' as const, content: initialMessage, timestamp: new Date() }]
    : messages;

  return (
    <Card className="flex flex-col h-[600px]">
      <div className="p-4 border-b flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Bot className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">{t('aiAssistant')}</h3>
          <p className="text-xs text-muted-foreground">{t('alwaysAvailable')}</p>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {displayMessages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className={cn(
                  message.role === 'model' ? "bg-primary/10 text-primary" : "bg-muted"
                )}>
                  {message.role === 'model' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>
              
              <div className={cn(
                "flex-1 space-y-1",
                message.role === 'user' ? "items-end" : "items-start"
              )}>
                <div className={cn(
                  "inline-block max-w-[80%] p-3 rounded-lg whitespace-pre-wrap",
                  message.role === 'user' 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted"
                )}>
                  <p className="text-sm">{message.content}</p>
                </div>
                <p className="text-xs text-muted-foreground px-1">
                  {message.timestamp.toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}
          
          {chatMutation.isPending && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="inline-block p-3 rounded-lg bg-muted">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder={t('typeMessage')}
            data-testid="input-chat"
            className="flex-1"
            disabled={chatMutation.isPending}
          />
          <Button
            onClick={handleSend}
            size="icon"
            data-testid="button-send-message"
            disabled={chatMutation.isPending || !input.trim()}
          >
            {chatMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
