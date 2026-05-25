import { requireUser } from "@/lib/auth/guard";
import { ChatRoom } from "@/components/app/chat-room";

export default async function ChatPage() {
  const user = await requireUser();
  return <ChatRoom user={user} />;
}
