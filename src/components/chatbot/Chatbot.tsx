
import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Olá! Sou o assistente virtual do Grupo Caldeira. Como posso ajudar você hoje?',
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const webhookUrl = "https://agentia-projeto-01-n8n.v5iv8g.easypanel.host/webhook-test/3f53e58a-655c-4893-8f31-5616e5bb946c";

  useEffect(() => {
    // Auto-scroll to the bottom when new messages arrive
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);
    
    try {
      // Call the n8n webhook
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          timestamp: userMessage.timestamp.toISOString(),
        }),
      });
      
      // Since this is a webhook, we might not get a proper response
      // So let's simulate a response from the assistant
      setTimeout(() => {
        // Generate a relevant response based on common questions
        let responseText = "";
        const lowerMessage = userMessage.content.toLowerCase();
        
        if (lowerMessage.includes("terceirização") || lowerMessage.includes("terceirizacao")) {
          responseText = "O Grupo Caldeira, através da Brasilian Dubai, oferece serviços completos de terceirização para cosméticos capilares, dermocosméticos e perfumaria. Podemos cuidar de todo o processo, desde a formulação até a entrega do produto final. Gostaria de mais informações sobre o processo ou de solicitar um orçamento?";
        } else if (lowerMessage.includes("preço") || lowerMessage.includes("preco") || lowerMessage.includes("valor") || lowerMessage.includes("custo")) {
          responseText = "Os preços dos nossos serviços variam de acordo com o tipo de produto, volume, embalagem e outras especificações. Para receber um orçamento personalizado, recomendo preencher o formulário na página de Terceirização ou entrar em contato pelo telefone (11) 9999-9999.";
        } else if (lowerMessage.includes("anvisa") || lowerMessage.includes("registro")) {
          responseText = "Sim, cuidamos de todo o processo de notificação e regularização dos produtos junto à ANVISA. Este é um dos nossos serviços inclusos no processo de terceirização, para que você não precise se preocupar com a burocracia.";
        } else if (lowerMessage.includes("revendedor") || lowerMessage.includes("revenda")) {
          responseText = "Temos um programa de revendedores diretos para nossos produtos. Você pode se cadastrar na seção 'Revendedores' do nosso site e, após aprovação, terá acesso ao seu dashboard de vendas personalizado.";
        } else {
          responseText = "Obrigado pelo seu contato! Para melhor atendê-lo, poderia especificar mais sobre sua dúvida ou interesse? Estou aqui para ajudar com informações sobre terceirização, nossas empresas, ou como se tornar um revendedor.";
        }
        
        const assistantMessage: Message = {
          role: 'assistant',
          content: responseText,
          timestamp: new Date(),
        };
        
        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);
      }, 1500);
      
    } catch (error) {
      console.error('Error sending message to webhook:', error);
      toast({
        title: "Erro na comunicação",
        description: "Não foi possível conectar ao serviço de chat. Por favor, tente novamente mais tarde.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Chat button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 p-4 bg-gold-500 text-black rounded-full shadow-lg hover:bg-gold-600 transition-all z-50"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div 
          className={`fixed bottom-6 right-6 bg-caldeira-900 rounded-lg shadow-xl border border-gold-500/20 z-50 transition-all duration-300 ease-in-out ${
            isMinimized 
              ? 'w-72 h-16' 
              : 'w-72 sm:w-96 h-[500px]'
          }`}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between p-4 border-b border-gold-500/20 bg-caldeira-800 rounded-t-lg">
            <div className="flex items-center">
              <MessageCircle size={20} className="text-gold-500 mr-2" />
              <h3 className="text-white font-medium">Assistente Caldeira</h3>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={handleMinimize} 
                className="text-gray-400 hover:text-white"
              >
                <ChevronDown size={18} className={`transform transition-transform ${isMinimized ? 'rotate-180' : ''}`} />
              </button>
              <button 
                onClick={handleClose} 
                className="text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Chat messages */}
              <div 
                ref={chatContainerRef}
                className="p-4 h-[380px] overflow-y-auto flex flex-col space-y-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
              >
                {messages.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.role === 'user' 
                          ? 'bg-gold-500/10 text-white' 
                          : 'bg-caldeira-800 text-gray-200'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-caldeira-800 rounded-lg p-3 max-w-[80%]">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 rounded-full bg-gold-500/50 animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-gold-500/50 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 rounded-full bg-gold-500/50 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-gold-500/20 bg-caldeira-800 rounded-b-lg">
                <div className="flex items-center space-x-2">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    className="flex-1 bg-caldeira-700 border-gold-500/20 focus-visible:ring-gold-500/50 text-white"
                    disabled={isLoading}
                  />
                  <Button 
                    type="submit" 
                    size="icon" 
                    className="bg-gold-500 text-black hover:bg-gold-600"
                    disabled={isLoading || !message.trim()}
                  >
                    <Send size={18} />
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Chatbot;
