import { useState } from 'react'
import {
  CometChatConversations,
  CometChatMessageComposer,
  CometChatMessageHeader,
  CometChatMessageList,
  CometChatUsers,
} from '@cometchat/chat-uikit-react'
import { CometChat } from '@cometchat/chat-sdk-javascript'
import { useCometChat } from '../cometchat/CometChatProvider'

type SidebarTab = 'chats' | 'users'

interface ChatScreenProps {
  onLogout: () => void
}

export function ChatScreen({ onLogout }: ChatScreenProps) {
  const { uid } = useCometChat()
  const [activeTab, setActiveTab] = useState<SidebarTab>('users')
  const [activeConversation, setActiveConversation] = useState<
    CometChat.Conversation | undefined
  >()
  const [selectedUser, setSelectedUser] = useState<CometChat.User | undefined>()
  const [selectedGroup, setSelectedGroup] = useState<CometChat.Group | undefined>()

  function selectUser(user: CometChat.User) {
    setSelectedUser(user)
    setSelectedGroup(undefined)
    setActiveConversation(undefined)
  }

  function handleConversationClick(conversation: CometChat.Conversation) {
    setActiveConversation(conversation)
    const entity = conversation.getConversationWith()

    if (entity instanceof CometChat.User) {
      setSelectedUser(entity)
      setSelectedGroup(undefined)
    } else if (entity instanceof CometChat.Group) {
      setSelectedUser(undefined)
      setSelectedGroup(entity)
    }
  }

  return (
    <div className="chat-app">
      <header className="chat-header">
        <div>
          <h1>CometChat</h1>
          <p>Signed in as <strong>{uid}</strong></p>
        </div>
        <button type="button" className="logout-button" onClick={onLogout}>
          Switch user
        </button>
      </header>

      <div className="conversations-with-messages">
        <div className="conversations-wrapper">
          <div className="sidebar-tabs">
            <button
              type="button"
              className={activeTab === 'chats' ? 'active' : ''}
              onClick={() => setActiveTab('chats')}
            >
              Chats
            </button>
            <button
              type="button"
              className={activeTab === 'users' ? 'active' : ''}
              onClick={() => setActiveTab('users')}
            >
              Users
            </button>
          </div>

          <div className="sidebar-panel">
            {activeTab === 'chats' ? (
              <CometChatConversations
                activeConversation={activeConversation}
                onItemClick={handleConversationClick}
              />
            ) : (
              <CometChatUsers
                activeUser={selectedUser}
                onItemClick={selectUser}
              />
            )}
          </div>
        </div>

        {selectedUser || selectedGroup ? (
          <div className="messages-wrapper">
            {selectedUser && <CometChatMessageHeader user={selectedUser} />}
            {selectedGroup && <CometChatMessageHeader group={selectedGroup} />}
            {selectedUser && (
              <CometChatMessageList user={selectedUser} hideReplyInThreadOption />
            )}
            {selectedGroup && (
              <CometChatMessageList group={selectedGroup} hideReplyInThreadOption />
            )}
            {selectedUser && <CometChatMessageComposer user={selectedUser} />}
            {selectedGroup && <CometChatMessageComposer group={selectedGroup} />}
          </div>
        ) : (
          <div className="empty-conversation">
            Select a user or conversation to start chatting
          </div>
        )}
      </div>
    </div>
  )
}
