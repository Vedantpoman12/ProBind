import Header from "@/components/Header";
import ChatContainer from "@/components/ChatContainer";

const Index = () => {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background">
      <Header />
      <main className="flex flex-1 flex-col overflow-hidden">
        <ChatContainer />
      </main>
    </div>
  );
};

export default Index;
