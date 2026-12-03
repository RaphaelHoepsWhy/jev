import type { Metadata } from "next"
import MessageStack from "@/components/MessageStack"
import message1 from "@/public/messages/1.png"
import message2 from "@/public/messages/2.png"
import message3 from "@/public/messages/3.png"
import message4 from "@/public/messages/4.png"
import message5 from "@/public/messages/5.png"

export const metadata: Metadata = {
  title: "messages",
}

const messages = [message1, message2, message3, message4, message5]

export default function MessagesPage() {
  return <MessageStack messages={messages} />
}
