import {
  Channel,
  ChannelHeader,
  ChannelList,
  Chat,
  MessageComposer,
  MessageList,
  ReactionSelector,
  Thread,
  useCreateChatClient,
  Window,
  WithComponents,
} from 'stream-chat-react'
import { EmojiPicker } from 'stream-chat-react/emojis'
import { useMemo } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useStableStreamConnectArgs } from '../hooks/useStableStreamConnectArgs'
import { STREAM_API_KEY } from '../config/stream'

type ChatLocationState = { userId?: string }

const channelListOptions = { presence: true, state: true }
const channelListSort = { last_message_at: -1 as const }

/** Emoji composer picker + extended reaction list (MessageReactionsDetail “add reaction”). */
const channelUiOverrides = {
  EmojiPicker,
  ReactionSelectorExtendedList: ReactionSelector.ExtendedList,
}

function ChatShell({ userId }: { userId: string }) {
  const filters = useMemo(
    () => ({ members: { $in: [userId] }, type: 'messaging' as const }),
    [userId],
  )
  const { tokenOrProvider, userData } = useStableStreamConnectArgs(userId)

  const client = useCreateChatClient({
    apiKey: STREAM_API_KEY,
    tokenOrProvider,
    userData,
  })

  if (!client) {
    return (
      <div className="chat-loading">
        <p>Connecting…</p>
      </div>
    )
  }

  return (
    <Chat client={client}>
      <div className="chat-stream-layout">
        <ChannelList sort={channelListSort} filters={filters} options={channelListOptions} />
        <WithComponents overrides={channelUiOverrides}>
          <Channel>
            <Window>
              <ChannelHeader />
              <MessageList />
              <MessageComposer />
            </Window>
            <Thread />
          </Channel>
        </WithComponents>
      </div>
    </Chat>
  )
}

export function ChatScreen() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const userId = (state as ChatLocationState | null)?.userId?.trim()

  if (!userId) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="chat-root">
      <button
        type="button"
        className="chat-logout"
        onClick={() => navigate('/', { replace: true })}
      >
        Sign out
      </button>
      <ChatShell key={userId} userId={userId} />
    </div>
  )
}
