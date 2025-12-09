import { useEffect, useRef, useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Send, Plus } from "lucide-react";
import { Streamdown } from "streamdown";

export default function ChatPage() {
  const { user } = useAuth();
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const createConversationMutation = trpc.chat.createConversation.useMutation();
  const sendMessageMutation = trpc.chat.sendMessage.useMutation();
  const getMessageQuery = trpc.chat.getMessages.useQuery(
    { conversationId: conversationId! },
    { enabled: !!conversationId }
  );

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load messages when conversation changes
  useEffect(() => {
    if (getMessageQuery.data) {
      setMessages(getMessageQuery.data);
    }
  }, [getMessageQuery.data]);

  const handleNewConversation = async () => {
    try {
      const result = await createConversationMutation.mutateAsync({
        title: `Conversa de ${new Date().toLocaleDateString("pt-BR")}`,
      });
      const convId = (result as any)?.insertId || (result as any)?.[0]?.id;
      if (convId) {
        setConversationId(convId);
        setMessages([]);
      }
    } catch (error) {
      console.error("Erro ao criar conversa:", error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !conversationId || isLoading) return;

    const userMessage = input;
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessageMutation.mutateAsync({
        conversationId,
        message: userMessage,
      });

      setMessages((prev) => [
        ...prev,
        { role: "user", content: userMessage },
        { role: "assistant", content: response.aiResponse },
      ]);

      if (response.hasAlert) {
        // Show alert notification
      }
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!conversationId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center card-memphis">
          <div className="mb-6">
            <div className="w-20 h-20 bg-primary rounded-full mx-auto mb-4 memphis-shadow flex items-center justify-center">
              <span className="text-4xl">👩‍⚕️</span>
            </div>
            <h1 className="text-3xl mb-2">Olá, {user?.name || "Rosane"}!</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Eu sou a Conceição, sua nutricionista exclusiva. Estou aqui para te acompanhar nesta jornada de recuperação e te auxiliar a passar por ela da melhor forma.
            </p>
          </div>

          <Button
            onClick={handleNewConversation}
            className="btn-memphis btn-memphis-primary w-full"
            size="lg"
          >
            <Plus className="mr-2 h-5 w-5" />
            Iniciar Conversa
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      {/* Header */}
      <div className="bg-white border-b-2 border-black/10 p-4 memphis-shadow">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-2xl">👩‍⚕️</span>
            </div>
            <div>
              <h2 className="font-bold text-lg">Conceição</h2>
              <p className="text-sm text-muted-foreground">Nutricionista da Rosane</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleNewConversation}
            className="btn-memphis"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <Card className="max-w-md p-6 text-center card-memphis">
              <p className="text-lg mb-4">
                Como posso te ajudar hoje? Fique à vontade para fazer perguntas sobre alimentação, receitas ou qualquer dúvida sobre sua recuperação.
              </p>
            </Card>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`chat-bubble ${
                  msg.role === "user"
                    ? "chat-bubble-user"
                    : "chat-bubble-assistant"
                }`}
              >
                {msg.role === "assistant" ? (
                  <Streamdown>{msg.content}</Streamdown>
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="chat-bubble chat-bubble-assistant">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t-2 border-black/10 p-4 memphis-shadow">
        <form onSubmit={handleSendMessage} className="container flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escreva sua pergunta..."
            disabled={isLoading}
            className="input-memphis flex-1"
          />
          <Button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="btn-memphis btn-memphis-primary"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
