import { useState, KeyboardEvent } from "react";
import { ArrowUp } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input);
      setInput("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-12 items-center gap-2 rounded-xl border border-border bg-card pl-4 pr-1.5 transition-colors duration-150 focus-within:border-ring/60">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about models, data or protein families"
        aria-label="Message"
        disabled={disabled}
        className="h-full flex-1 bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-60"
      />
      <button
        type="button"
        onClick={handleSend}
        disabled={disabled || !input.trim()}
        aria-label="Send"
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-30"
      >
        <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default ChatInput;
