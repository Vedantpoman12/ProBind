import { cn } from "@/lib/utils";

interface ChatMessageProps {
  content: string;
  role: "user" | "assistant";
  isTyping?: boolean;
  imageUrl?: string;
  imageAlt?: string;
}

const ChatMessage = ({ content, role, isTyping, imageUrl, imageAlt }: ChatMessageProps) => {
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end animate-in fade-in slide-in-from-bottom-1 duration-300">
        <p className="max-w-[80%] whitespace-pre-wrap rounded-xl bg-raised px-4 py-2.5 text-[15px] leading-6 text-foreground">
          {content}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-1 duration-300">
      <span className="font-mono text-xs text-muted-foreground">ProBind</span>
      {isTyping ? (
        <div className="flex h-6 items-center gap-1" aria-label="Writing an answer">
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground typing-dot" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground typing-dot" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground typing-dot" />
        </div>
      ) : (
        <div className="flex max-w-full flex-col gap-3">
          {imageUrl && (
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border border-border bg-white transition-colors duration-150 hover:border-ring/60"
            >
              <img src={imageUrl} alt={imageAlt || "Chart"} className="h-auto max-w-full" />
            </a>
          )}
          <p className={cn("whitespace-pre-wrap text-[15px] leading-6 text-secondary-foreground")}>{content}</p>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
