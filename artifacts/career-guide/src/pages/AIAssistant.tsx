import { useState, useRef, useEffect } from "react";
import { useAiChat } from "@workspace/api-client-react";
import { getSessionId } from "@/lib/session";
import { Sparkles, Send, User, Bot, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AIAssistant() {
  const sessionId = getSessionId();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm CareerBot. I can help you find jobs, scholarships, or navigate immigration pathways. What are you looking for today?"
    }
  ]);
  const [input, setInput] = useState("");
  
  const chatMutation = useAiChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage = input.trim();
    setInput("");
    
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    
    // Simple context building: just pass the last few messages
    const contextStr = messages.slice(-4).map(m => `${m.role}: ${m.content}`).join("\n");

    chatMutation.mutate(
      {
        data: {
          message: userMessage,
          sessionId,
          context: contextStr
        }
      },
      {
        onSuccess: (data) => {
          setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
        },
        onError: () => {
          setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
        }
      }
    );
  };

  const handleSuggestion = (text: string) => {
    setInput(text);
  };

  const suggestions = [
    "How do I get a job in Germany?",
    "What scholarships are available for engineering?",
    "Tell me about Canada Express Entry.",
    "Do you have jobs with visa sponsorship?"
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl h-[calc(100vh-4rem)] flex flex-col">
      <div className="text-center space-y-2 mb-6">
        <h1 className="text-3xl font-bold font-serif flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" /> CareerBot AI
        </h1>
        <p className="text-muted-foreground">Your personal guide for global opportunities.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden shadow-sm border-primary/20">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-accent/20 text-accent-foreground"
                }`}>
                  {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm md:text-base ${
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-sm" 
                    : "bg-muted rounded-tl-sm prose prose-sm max-w-none dark:prose-invert"
                }`}>
                  {msg.role === "assistant" ? (
                     <div dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br/>') }} />
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}
            {chatMutation.isPending && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 text-accent-foreground flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 bg-card border-t">
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 mb-4 justify-center">
              {suggestions.map((s, i) => (
                <Badge 
                  key={i} 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground py-1.5 px-3 transition-colors"
                  onClick={() => handleSuggestion(s)}
                >
                  {s}
                </Badge>
              ))}
            </div>
          )}
          
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              placeholder="Ask about jobs, visas, or scholarships..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={chatMutation.isPending}
              className="h-12 text-base rounded-full px-6 bg-muted/50 border-primary/20 focus-visible:ring-primary focus-visible:border-primary"
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || chatMutation.isPending}
              className="h-12 w-12 rounded-full shrink-0 bg-primary hover:bg-primary/90"
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}