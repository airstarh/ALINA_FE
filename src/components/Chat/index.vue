<template>
  <section
    class="alina-chat"
    :aria-label="$t('Chat')"
  >
    <header
      class="chat-header"
    >
      <div
        class="chat-title"
      >
        <router-link
          to="/chat/rooms"
          class="chat-button chat-rooms-back"
          :title="$t('Chat rooms')"
          :aria-label="$t('Chat rooms')"
        >←</router-link>
        <span
          class="chat-connection-status"
          :class="{'is-connected': connected}"
          role="status"
          :title="statusText"
          :aria-label="statusText"
        >
          <span
            aria-hidden="true"
          >{{ $t(statusIcon) }}</span>
        </span>
        <label
          class="chat-sr-only"
          :for="chatNameId"
        >{{ $t('Chat name') }}</label>
        <input
          :id="chatNameId"
          v-model="chatName"
          class="chat-name-input"
          maxlength="200"
          :disabled="!connected || !canManageChatRoom"
          :aria-label="$t('Chat name')"
          @keydown.enter.prevent="saveChatName"
          @blur="saveChatName"
        />
        <button
          v-if="canManageChatRoom"
          type="button"
          class="chat-button chat-anonymous-control"
          :class="chatState.isAnionAllowed ? 'is-allowed' : 'is-denied'"
          :aria-pressed="chatState.isAnionAllowed"
          :disabled="!connected"
          @click="setAnonymousAllowed(!chatState.isAnionAllowed)"
        >
          ANON
        </button>
        <button
          v-if="canManageChatRoom"
          type="button"
          class="chat-button chat-confirmation-control"
          :class="chatState.isConfirmationRequired ? 'is-closed' : 'is-opened'"
          :aria-pressed="chatState.isConfirmationRequired"
          :disabled="!connected"
          @click="setConfirmationRequired(!chatState.isConfirmationRequired)"
        >
          {{ $t(chatState.isConfirmationRequired ? 'i_lock' : 'i_open') }}
        </button>
      </div>
      <div
        class="chat-header-actions"
      >
        <button
          ref="peopleToggle"
          type="button"
          class="chat-button chat-people-toggle"
          :aria-expanded="peopleOpen"
          :aria-controls="peopleId"
          @click="toggleSidebar('people')"
        >
          {{ $t('i_people') }} ({{ participants.length }})
        </button>
        <input
          v-if="!user.attributes.id"
          class="chat-guest-nickname"
          :value="guestNickname"
          maxlength="25"
          :placeholder="$t('Your nickname')"
          :aria-label="$t('Your nickname')"
          @input="changeGuestNickname"
        />
        <router-link
          v-if="registrationAllowed && !user.attributes.id"
          to="/auth/register"
          class="chat-button chat-register"
        >{{ $t('SignUp') }}</router-link>
        <button
          type="button"
          class="chat-button chat-copy-link"
          :title="$t('Copy chat link')"
          :aria-label="$t('Copy chat link')"
          @click="copyChatLink"
        >
          <span
            aria-hidden="true"
          >{{ $t('i_link') }}</span>
        </button>
        <a
          :href="videoChatHref"
          class="chat-button chat-video-link"
          :title="$t('Open video chat')"
          :aria-label="$t('Open video chat')"
        >
          <span
            aria-hidden="true"
          >{{ $t('i_cam') }}</span>
        </a>
        <button
          type="button"
          class="chat-button"
          :title="$t('Reconnect')"
          :aria-label="$t('Reconnect')"
          @click="reconnect"
        >
          ↻
        </button>
        <button
          v-if="canKick"
          type="button"
          class="chat-button chat-delete-room"
          :title="$t('Delete chat')"
          :aria-label="$t('Delete chat')"
          @click="deleteCurrentChat"
        >
          X
        </button>
        <button
          type="button"
          class="chat-button chat-page-toggle"
          :title="$t(pageSettings.showMainMenu ? 'Hide menu and footer' : 'Show menu and footer')"
          :aria-label="$t(pageSettings.showMainMenu ? 'Hide menu and footer' : 'Show menu and footer')"
          :aria-pressed="!pageSettings.showMainMenu"
          @click="pageSettings.showMainMenu = !pageSettings.showMainMenu"
        >
          <span
            aria-hidden="true"
          >{{ $t(pageSettings.showMainMenu ? 'i_fullscreen' : 'i_fullscreen_exit') }}</span>
        </button>
        <button
          type="button"
          class="chat-button chat-rooms-toggle"
          :title="$t('Chat rooms')"
          :aria-label="$t('Chat rooms')"
          :aria-expanded="roomsOpen"
          :aria-controls="roomsId"
          @click="toggleSidebar('rooms')"
        >
          <span
            aria-hidden="true"
          >{{ $t('i_chat_square_text') }}</span>
        </button>
      </div>
    </header>
    <p
      v-if="feedback"
      class="chat-feedback"
      role="status"
    >
      {{ feedback }}
    </p>
    <p
      v-if="status.state === 'pending'"
      class="chat-pending"
      role="status"
    >
      {{ $t('Waiting for a participant to approve your request.') }}
    </p>
    <div
      class="chat-layout"
      :class="{'chat-people-open': peopleOpen, 'chat-rooms-open': roomsOpen}"
      @pointerdown="startSidebarSwipe"
      @pointermove="sidebarSwipe.pointermove"
      @pointerup="sidebarSwipe.pointerup"
      @pointercancel="sidebarSwipe.pointercancel"
    >
      <ChatParticipants
        :id="peopleId"
        :key="normalizedChannel"
        :participants="participants"
        :self-id="selfId"
        :self-user="chatUser()"
        :base-url="apiBaseUrl"
        :connected="connected"
        :can-kick="canKick"
        :join-requests="joinRequests"
        :search-results="participantSearchResults"
        :search-active="!!participantSearchQuery"
        @approve="approveParticipant"
        @kick="kickParticipant"
        @tag="tagParticipant"
        @search="searchParticipants"
      />
      <div
        class="chat-conversation"
      >
        <div
          v-if="pinnedMessage"
          class="chat-pinned-message"
        >
          <button
            v-if="pinnedMessageLoaded"
            type="button"
            class="chat-pinned-message-text is-linked"
            @click="jumpToPinnedMessage"
          >
            {{ pinnedMessageText }}
          </button>
          <p
            v-else
            class="chat-pinned-message-text"
          >
            {{ pinnedMessageText }}
          </p>
        </div>
        <div
          ref="messageList"
          class="chat-messages"
          role="log"
          :aria-label="$t('Messages')"
          aria-live="polite"
          aria-relevant="additions"
          @scroll="trackScroll"
          @wheel.passive="trackHistoryIntent"
        >
          <button
            v-if="showLoadOlder"
            type="button"
            class="chat-load-older"
            :disabled="loadingOlder"
            @click="loadOlderMessages"
          >
            {{ $t('Load older') }}
          </button>
          <p
            v-if="!messages.length"
            class="chat-empty"
          >
            {{ connected ? $t('No messages yet. Start the conversation.') : $t('Connecting to chat…') }}
          </p>
          <template
            v-for="entry in timelineEntries"
            :key="entry.key"
          >
            <ChatMessage
              v-if="entry.type === 'message'"
              :message="entry.message"
              :first-message="entry.index === 0"
              :discussion-room="!!chatState.discussionOfMessageId"
              :own="isOwn(entry.message)"
              :can-manage="canManageMessage(entry.message)"
              :can-pin="!!user.attributes.id"
              :editing="editingMessageId === entry.message.id"
              :can-tag="canTagMessage(entry.message)"
              :can-forward="!!user.attributes.id"
              :can-add-tale="!!user.attributes.id"
              :private-href="privateMessageHref(entry.message)"
              :can-rename-guest="canRenameGuestAuthor(entry.message)"
              :edited="editedMessageIds.has(entry.message.id)"
              :edited-blinking="blinkingMessageIds.has(entry.message.id)"
              :base-url="apiBaseUrl"
              :replying="replyingMessageId === entry.message.id"
              :forwarding="forwardingMessageId === entry.message.id"
              :reply-disabled="!!editingMessageId"
              @reply="toggleReplyMessage"
              @forward="startForwardingMessage"
              @add-tale="addMessageToTale"
              @discuss="discussMessage"
              @edit="startEditingMessage"
              @delete="deleteMessage"
              @tag="tagMessageAuthor"
              @rename-guest="renameGuestAuthor"
              @open-private="openPrivateMessage"
              @react="reactMessage"
              @reaction-list="showReactionList"
              @pin="toggleMessagePin"
              @media-load="scrollIfFollowing"
              @copy-error="error = $t('Could not copy the URL. Please copy the link manually.')"
            />
            <ChatActivityBlock
              v-else
              :messages="entry.messages"
              :start-index="entry.startIndex"
              :discussion-room="!!chatState.discussionOfMessageId"
              :base-url="apiBaseUrl"
              :can-manage-message="canManageMessage"
              @delete="deleteMessage"
            />
          </template>
        </div>
        <button
          v-if="unread"
          type="button"
          class="chat-new-messages"
          @click="jumpToLatest"
        >
          {{ $t('New messages') }} ({{ unread }}) ↓
        </button>
        <p
          v-if="typingNames"
          class="chat-typing-summary"
          role="status"
        >
          {{ typingNames }} — {{ $t('Typing…') }}
        </p>
        <p
          v-if="error"
          class="chat-error"
          role="alert"
        >
          {{ error }} <button
            type="button"
            :aria-label="$t('Dismiss')"
            @click="error = ''"
          >
            ×
          </button>
        </p>
        <form
          class="chat-composer"
          @submit.prevent="sendMessage"
        >
          <div
            v-if="forwardingMessageId"
            class="chat-mention-selector chat-forward-selector"
            role="listbox"
            :aria-label="$t('Forward destination')"
          >
            <button
              v-for="(candidate, index) in forwardSuggestions"
              :key="`${candidate.targetType}:${candidate.targetId}`"
              type="button"
              class="chat-mention-option"
              :class="{'is-active': index === forwardOptionIndex}"
              role="option"
              @pointerdown.prevent="selectForwardDestination(candidate)"
            >
              {{ candidate.label }}
            </button>
            <p
              v-if="forwardSearchPending || !forwardSuggestions.length"
              class="chat-forward-status"
            >
              {{ $t(forwardSearchPending ? 'Searching…' : 'No destinations found.') }}
            </p>
          </div>
          <div
            v-else-if="mentionSuggestions.length"
            class="chat-mention-selector"
            role="listbox"
            :aria-label="$t('Mention a creature')"
          >
            <button
              v-for="(candidate, index) in mentionSuggestions"
              :key="`${candidate.senderType}:${candidate.senderId}`"
              type="button"
              class="chat-mention-option"
              :class="{'is-active': index === mentionOptionIndex}"
              role="option"
              @pointerdown.prevent="selectMention(candidate)"
            >
              {{ candidate.senderName }}
            </button>
          </div>
          <label
            class="chat-sr-only"
            :for="inputId"
          >{{ $t('Message') }}</label>
          <textarea
            :id="inputId"
            ref="input"
            v-model="composerText"
            class="chat-composer-input"
            :placeholder="$t(forwardingMessageId ? 'Search users and chats…' : 'Type a message…')"
            rows="2"
            :maxlength="forwardingMessageId ? 200 : 16000"
            :disabled="!connected"
            @input="onInput"
            @click="updateMentionQuery"
            @keyup="updateMentionQuery"
            @compositionend="updateMentionQuery"
            @keydown="onKeydown"
            @blur="connection?.typing(false)"
          ></textarea>
          <input
            ref="fileInput"
            type="file"
            multiple
            class="chat-sr-only"
            :aria-label="$t('Attach files')"
            :disabled="uploading || !!forwardingMessageId || !user.attributes.id || !connected"
            @change="uploadFiles"
          />
          <button
            type="button"
            class="chat-button chat-attach"
            :title="$t(user.attributes.id ? 'Attach files' : 'Sign in to upload files')"
            :aria-label="$t('Attach files')"
            :disabled="uploading || !!forwardingMessageId || recordingVoice || processingVoice || !user.attributes.id || !connected"
            @click="fileInput?.click()"
          >
            <span
              aria-hidden="true"
            >{{ $t('i_paperclip') }}</span>
          </button>
          <button
            type="button"
            class="chat-button chat-voice me-1"
            :class="{'is-recording': recordingVoice}"
            :title="$t(recordingVoice ? 'Stop and send voice recording' : 'Start voice recording')"
            :aria-label="$t(recordingVoice ? 'Stop and send voice recording' : 'Start voice recording')"
            :aria-pressed="recordingVoice"
            :disabled="!!forwardingMessageId || processingVoice || (!recordingVoice && (uploading || !user.attributes.id || !connected))"
            @click="toggleVoiceRecording"
          >
            {{ $t(recordingVoice ? 'i_mic_off' : 'i_mic') }}
          </button>
          <button
            v-if="editingMessageId"
            type="button"
            class="chat-button chat-edit-cancel"
            :title="$t('Cancel editing')"
            :aria-label="$t('Cancel editing')"
            @click="cancelEditingMessage"
          >
            {{ $t('i_cancel') }}
          </button>
          <button
            v-if="forwardingMessageId"
            type="button"
            class="chat-button chat-edit-cancel"
            :title="$t('Cancel forwarding')"
            :aria-label="$t('Cancel forwarding')"
            @click="cancelForwardingMessage"
          >
            {{ $t('i_cancel') }}
          </button>
          <small
            v-if="recordingVoice"
            class="chat-composer-hint"
            role="status"
          >{{ $t('Recording voice… Press again to send.') }}</small>
          <small
            v-else-if="uploading"
            class="chat-composer-hint"
            role="status"
          >{{ $t('Uploading files…') }}</small>
          <button
            type="submit"
            class="chat-send"
            :disabled="!!forwardingMessageId || uploading || recordingVoice || processingVoice || !connected || !draft.trim()"
          >
            {{ $t('i_save') }}
          </button>
          <small
            class="chat-composer-hint"
          >{{ $t('Ctrl+Enter to send · Enter for a new line') }}</small>
        </form>
      </div>
      <aside
        :id="roomsId"
        class="chat-rooms-drawer"
      >
        <ChatRoomsDirectory
          :api-base-url="apiBaseUrl"
          :current-channel="normalizedChannel"
          compact
        />
      </aside>
    </div>
    <ChatReactionModal
      v-model="reactionModalOpen"
      :positive="reactionPeople.positive"
      :negative="reactionPeople.negative"
    />
  </section>
</template>
<script setup>
import ConfigFrontend from "@/configs/ConfigFrontend";

import {computed, nextTick, onBeforeUnmount, reactive, ref, useId, watch}                                       from 'vue';
import {useRoute, useRouter}                                                                                    from 'vue-router';
import {useI18n}                                                                                                from 'vue-i18n';
import {guestNickname as storedGuestNickname, saveGuestNickname, guestNicknameStorageKey}                       from '@/services/GuestIdentity';
import CurrentUser                                                                                              from '@/services/CurrentUser';
import ConfigApi                                                                                                from '@/configs/ConfigApi';
import AjaxAlina                                                                                                from '@/services/AjaxAlina';
import PageSettings                                                                                             from '@/services/PageSettings';
import {buildChatTaleDraft, storeChatTaleDraft}                                                                 from '@/services/ChatTaleDraft.js';
import ChatMessage                                                                                              from './ChatMessage.vue';
import ChatActivityBlock                                                                                        from './ChatActivityBlock.vue';
import ChatParticipants                                                                                         from './ChatParticipants.vue';
import ChatRoomsDirectory                                                                                       from './ChatRoomsDirectory.vue';
import ChatReactionModal                                                                                        from './ChatReactionModal.vue';
import {createChatConnection}                                                                                   from './chatConnection.js';
import pointerSwipe                                                                                             from '@/services/PointerSwipe';
import {nextChatSidebar}                                                                                        from './chatSidebar.js';
import {createVoiceRecorder}                                                                                    from './chatVoiceRecorder.js';
import {activeMentionQuery, appendMention, filterMentionCandidates, insertMention, synchronizeSelectedMentions} from './chatMentions.js';
import {canManageChat, canManageMessage as mayManageMessage, canRenameGuest}                                    from './chatPermissions.js';
import {acceptGuestRename, refreshChatIdentity, watchChatIdentity}                                              from './chatIdentity.js';
import {groupChatTimeline}                                                                                      from './chatActivity.js';
import {prependOlderMessages, preservedScrollTop}                                                               from './chatHistory.js';
import {
  canKickParticipants,
  canonicalChatUrl,
  displayName,
  messageHtmlForTale,
  parseReplyMessage,
  privateChat,
  uploadedFileUrl,
  videoChatUrl,
  websocketUrl,
  withoutParticipantMessages,
}                                                                                                               from './chatProtocol.js';
import './chat.css';

const props                     = defineProps({channel: {type: String, default: '1'}, title: {type: String, default: ''}, initialChatName: {type: String, default: ''}, apiBaseUrl: {type: String, default: () => ConfigApi.url_base}});
const {t}                       = useI18n();
const router                    = useRouter();
const route                     = useRoute();
const pageSettings              = reactive(PageSettings);
const registrationAllowed       = String(ConfigFrontend.ALINA_FE_MENU_REGISTRATION || '') === '1';
const previousShowMainMenu      = pageSettings.showMainMenu;
pageSettings.showMainMenu       = false;
const inputId                   = `chat-input-${useId()}`;
const chatNameId                = `chat-name-${useId()}`;
const peopleId                  = `chat-people-${useId()}`;
const roomsId                   = `chat-rooms-${useId()}`;
const normalizedChannel         = computed(() => props.channel.trim() || '1');
const videoChatHref             = computed(() => videoChatUrl(window.location.origin, normalizedChannel.value));
const messages                  = ref([]);
const timelineEntries           = computed(() => groupChatTimeline(messages.value));
const participants              = ref([]);
const selfId                    = ref('');
const draft                     = ref('');
const editingMessageId          = ref('');
const replyingMessageId         = ref('');
const forwardingMessageId       = ref('');
const forwardQuery              = ref('');
const forwardUsers              = ref([]);
const forwardRooms              = ref([]);
const forwardOptionIndex        = ref(0);
const amountMessagePerChat      = Number(ConfigFrontend.ALINA_FE_AMOUNT_MESSAGE_PER_CHAT);
const maxMessagesInMemory       = amountMessagePerChat > 0 ? amountMessagePerChat : 1000;
const forwardSearchPending      = ref(false);
const forwardSuggestions        = computed(() => [
  ...forwardUsers.value.map(person => ({targetType: 'user', targetId: String(person.senderId), label: `👤 ${person.senderName}`})),
  ...forwardRooms.value.map(room => ({targetType: 'chat', targetId: String(room.channel), label: `💬 ${room.chatName}`})),
]);
const composerText              = computed({
  get: () => forwardingMessageId.value ? forwardQuery.value : draft.value,
  set: value => { if (forwardingMessageId.value) forwardQuery.value = value; else draft.value = value; },
});
const editedMessageIds          = reactive(new Set());
const blinkingMessageIds        = reactive(new Set());
const error                     = ref('');
const feedback                  = ref('');
const openSidebar               = ref('');
const peopleOpen                = computed(() => openSidebar.value === 'people');
const roomsOpen                 = computed(() => openSidebar.value === 'rooms');
const status                    = ref({state: 'connecting'});
const admitted                  = ref(false);
const connected                 = computed(() => admitted.value);
const messageList               = ref(null);
const input                     = ref(null);
const fileInput                 = ref(null);
const uploading                 = ref(false);
const recordingVoice            = ref(false);
const processingVoice           = ref(false);
const mentionCandidates         = ref([]);
const participantSearchQuery    = ref('');
const participantSearchResults  = ref([]);
const listTaggedUsers           = ref([]);
const mentionQuery              = ref(null);
const mentionOptionIndex        = ref(0);
const following                 = ref(true);
const unread                    = ref(0);
const reactionModalOpen         = ref(false);
const reactionPeople            = ref({positive: [], negative: []});
const pinnedMessage             = ref(null);
const pinnedMessageText         = computed(() => 
{
  const text       = parseReplyMessage(pinnedMessage.value?.msg).body.trim();
  const characters = [...text];
  return characters.length > 150 ? `${characters.slice(0, 149).join('')}…` : text;
});
const pinnedMessageLoaded       = computed(() => messages.value.some(message => String(message.id) === String(pinnedMessage.value?.id)));
const hasOlder                  = ref(false);
const showLoadOlder             = ref(false);
const loadingOlder              = ref(false);
const user                      = CurrentUser.obj();
const stopIdentityWatch         = watchChatIdentity(user, () => connection?.updateUser());
const canKick                   = computed(() => canKickParticipants(user));
const canManageChatRoom         = computed(() => canManageChat(user));
const chatState                 = ref({name: props.title || normalizedChannel.value, isAnionAllowed: true, isConfirmationRequired: false});
const chatName                  = ref(chatState.value.name);
const joinRequests              = ref([]);
let pendingChatName             = '';
let requestedChatNameApplied    = false;
const pendingDiscussionRequests = new Set();
const guestNickname             = ref(storedGuestNickname());
let nicknameTimer;
let mentionSearchTimer;
let participantSearchTimer;
let forwardSearchTimer;
function toggleSidebar(requested) 
{
  openSidebar.value = nextChatSidebar(openSidebar.value, requested);
}

const peopleToggle = ref(null);
let draggedPanel   = null;

function dragSidebar(dx)
{
  const side  = openSidebar.value || (dx > 0 ? 'people' : 'rooms');
  const panel = dx ? document.getElementById(side === 'people' ? peopleId : roomsId) : null;

  if (draggedPanel && draggedPanel !== panel)
  {
    draggedPanel.style.removeProperty('--chat-drag');
    draggedPanel.removeAttribute('data-dragging');
  }

  draggedPanel = panel;

  if (!panel) return;
  panel.setAttribute('data-dragging', '');
  panel.style.setProperty('--chat-drag', dx + 'px');
}

const sidebarSwipe = pointerSwipe(direction =>
{
  dragSidebar(0);

  if (direction !== 'left' && direction !== 'right') return;

  const panel = direction === 'right' ? 'people' : 'rooms';

  if (openSidebar.value !== panel) toggleSidebar(openSidebar.value || panel);
}, dragSidebar);

function startSidebarSwipe(event)
{
  dragSidebar(0);

  if (!peopleToggle.value?.getClientRects().length || event.target.closest('textarea, video, code, [contenteditable=true]')) return;

  sidebarSwipe.pointerdown(event);
}

function chatUser() 
{
  return user.attributes.id ? user.attributes : {...user.attributes, firstname: '', lastname: '', nickname: guestNickname.value.trim()};
}

function changeGuestNickname(event) 
{
  guestNickname.value = saveGuestNickname(event.target.value);
  event.target.value  = guestNickname.value;
  clearTimeout(nicknameTimer);
  nicknameTimer = setTimeout(() => connection?.updateUser(), 400);
}

function syncGuestNickname(event) 
{
  if (event.key !== guestNicknameStorageKey || user.attributes.id) return;
  guestNickname.value = storedGuestNickname();
  connection?.updateUser();
}

window.addEventListener('storage', syncGuestNickname);
const drafts             = new Map();
let connection           = null;
let generation           = 0;
let identityAbort        = null;
let identityTimeout      = null;
const voiceRecorder      = createVoiceRecorder({
  onState: state => 
  {
    recordingVoice.value  = state === 'recording';
    processingVoice.value = state === 'processing';
  },

  onComplete: file => sendVoiceFile(file),
  onError:    cause => 
  {
    if (cause?.message === 'unsupported') error.value = t('Voice recording is not supported by this browser.');
    else if (cause?.message === 'empty') error.value = t('Voice recording was empty.');
    else if (cause?.name === 'NotAllowedError' || cause?.name === 'SecurityError') error.value = t('Microphone access was denied.');
    else error.value = t('Could not record voice message.');
  },
});
const statusText         = computed(() => 
{
  if (status.value.state === 'connected') return t("i_ok");

  if (status.value.state === 'joining') return t('Joining chat…');

  if (status.value.state === 'pending') return t('Approval required');

  if (status.value.state === 'kicked') return t('Removed from chat');

  if (status.value.state === 'reconnecting') return `${t('i_reconnect')} ${Math.ceil(status.value.delay / 1000)}s`;

  if (status.value.state === 'error') return t('i_fail');
  return t('...');
});
const statusIcon         = computed(() => 
{
  if (status.value.state === 'connected') return 'i_check_circle_fill';

  if (status.value.state === 'pending') return 'i_hourglass_split';

  if (status.value.state === 'reconnecting') return 'i_reconnect';

  if (['error', 'kicked'].includes(status.value.state)) return 'i_exclamation_triangle_fill';
  return 'i_circle';
});
const typingNames        = computed(() => participants.value.filter(person => person.typing && person.id !== selfId.value).map(person => displayName(person.user, person.id)).join(', '));
const mentionSelf        = computed(() => 
{
  const [senderType = '', ...id] = selfId.value.split(':');
  return {senderType, senderId: id.join(':')};
});
const mentionSuggestions = computed(() => mentionQuery.value
  ? filterMentionCandidates(mentionCandidates.value, mentionQuery.value.query, listTaggedUsers.value, mentionSelf.value, 5)
  : []);
function isOwn(message) 
{
  return !!selfId.value && message.participantId === selfId.value;
}

function canManageMessage(message) 
{
  return mayManageMessage(user, message, selfId.value);
}

function canTagMessage(message) 
{
  return !['bot', 'user_service'].includes(message.senderType) && !isOwn(message);
}

function privateMessageHref(message) 
{
  if (['bot', 'user_service'].includes(message.senderType)) return '';
  const target = privateMessageTarget(message);
  return target ? router.resolve({path: '/chat', query: {channel: target.channel}}).href : '';
}

function privateMessageTarget(message) 
{
  return privateChat(selfId.value, displayName(chatUser(), selfId.value), message.participantId, displayName(message.CurrentUser, message.participantId));
}

function openPrivateMessage(message) 
{
  const target = privateMessageTarget(message);

  if (target) router.push({path: '/chat', query: {channel: target.channel}, state: {privateChatChannel: target.channel, privateChatName: target.name}});
}

function canRenameGuestAuthor(message) 
{
  return message.senderType === 'guest' && canRenameGuest(user);
}

function trackScroll() 
{
  const el = messageList.value;

  if (!el) return;
  following.value = el.scrollHeight - el.scrollTop - el.clientHeight < 80;

  if (following.value) unread.value = 0;

  if (hasOlder.value && el.scrollTop <= 8) showLoadOlder.value = true;
}

function trackHistoryIntent(event) 
{
  if (event.deltaY < 0 && hasOlder.value && (messageList.value?.scrollTop ?? 0) <= 8) showLoadOlder.value = true;
}

function loadOlderMessages() 
{
  const firstId = messages.value[0]?.id;
  const el      = messageList.value;

  if (!firstId || !el || loadingOlder.value || !connection?.loadOlder(firstId)) return;
  loadingOlder.value  = true;
  showLoadOlder.value = false;
}

async function scrollIfFollowing() 
{
  await nextTick();

  if (following.value && messageList.value) messageList.value.scrollTop = messageList.value.scrollHeight;
}

function jumpToLatest() 
{
  following.value = true;
  unread.value    = 0;
  scrollIfFollowing();
}

function jumpToPinnedMessage() 
{
  if (!pinnedMessageLoaded.value) return;
  const element = document.getElementById(`chat-message-${pinnedMessage.value.id}`);
  element?.scrollIntoView({behavior: 'smooth', block: 'center'});
  element?.focus({preventScroll: true});
}

function jumpToRouteMessage() 
{
  if (!/^#chat-message-[1-9][0-9]*$/.test(route.hash)) return;
  nextTick(() => 
  {
    const element = document.getElementById(route.hash.slice(1));

    if (!element) return;
    following.value = false;
    element.scrollIntoView({behavior: 'smooth', block: 'center'});
    element.focus({preventScroll: true});
  });
}

function markMessageEdited(messageId) 
{
  editedMessageIds.add(messageId);
  blinkingMessageIds.delete(messageId);
  nextTick(() => blinkingMessageIds.add(messageId));
}

function clearMissingReplySelection() 
{
  if (replyingMessageId.value && !messages.value.some(message => message.id === replyingMessageId.value)) 
  {
    replyingMessageId.value = '';
  }
}

function receive(event) 
{
  if (event.type === 'history' && Array.isArray(event.messages)) 
  {
    messages.value      = event.messages;
    pinnedMessage.value = event.pinnedMessage || null;
    hasOlder.value      = event.hasOlder === true;
    showLoadOlder.value = false;
    loadingOlder.value  = false;
    clearMissingReplySelection();
    unread.value    = 0;
    following.value = true;
    scrollIfFollowing();
    jumpToRouteMessage();
  }
  else if (event.type === 'history_older' && Array.isArray(event.messages)) 
  {
    const el             = messageList.value;
    const previousHeight = el?.scrollHeight ?? 0;
    const previousTop    = el?.scrollTop ?? 0;
    messages.value       = prependOlderMessages(messages.value, event.messages);
    hasOlder.value       = event.hasOlder === true;
    loadingOlder.value   = false;
    nextTick(() => 
    {
      if (el) el.scrollTop = preservedScrollTop(previousTop, previousHeight, el.scrollHeight);
    });
  }
  else if (event.type === 'message' && event.message?.id) 
  {
    if (messages.value.some(message => message.id === event.message.id)) return;
    messages.value.push(event.message);

    // Bound DOM growth during long-lived sessions.
    if (messages.value.length > maxMessagesInMemory)
    {
      messages.value.shift();
      clearMissingReplySelection();
    }

    if (!following.value) unread.value++;
    scrollIfFollowing();
  }
  else if (event.type === 'reaction_changed' && event.messageId && event.reactions) 
  {
    const index = messages.value.findIndex(message => message.id === event.messageId);

    if (index !== -1) messages.value[index] = {...messages.value[index], reactions: event.reactions};

    if (pinnedMessage.value?.id === event.messageId) pinnedMessage.value = {...pinnedMessage.value, reactions: event.reactions};
  }
  else if (event.type === 'message_pin_changed') 
  {
    pinnedMessage.value = event.message || null;
    messages.value      = messages.value.map(message => ({...message, isPinned: event.message?.id === message.id}));
  }
  else if (event.type === 'reaction_list' && Array.isArray(event.positive) && Array.isArray(event.negative)) 
  {
    reactionPeople.value    = {positive: event.positive, negative: event.negative};
    reactionModalOpen.value = true;
  }
  else if (event.type === 'message_edited' && event.message?.id) 
  {
    const index = messages.value.findIndex(message => message.id === event.message.id);

    if (index !== -1) 
    {
      messages.value[index] = event.message;

      if (pinnedMessage.value?.id === event.message.id) pinnedMessage.value = event.message;
      markMessageEdited(event.message.id);
    }
  }
  else if (event.type === 'message_deleted' && event.messageId) 
  {
    messages.value = messages.value.filter(message => message.id !== event.messageId);
    editedMessageIds.delete(event.messageId);
    blinkingMessageIds.delete(event.messageId);

    if (editingMessageId.value === event.messageId) editingMessageId.value = '';

    if (replyingMessageId.value === event.messageId) replyingMessageId.value = '';
  }
  else if (event.type === 'discussion_ready' && event.sourceMessageId && event.discussion) 
  {
    const index = messages.value.findIndex(message => message.id === event.sourceMessageId);

    if (index !== -1) messages.value[index] = {...messages.value[index], discussion: event.discussion};

    if (pendingDiscussionRequests.delete(event.sourceMessageId)) router.push({path: '/chat', query: {channel: event.discussion.channel}});
  }
  else if (event.type === 'chat_deleted') 
  {
    router.push('/chat/rooms');
  }
  else if (event.type === 'discussion_removed' && event.sourceMessageId) 
  {
    const index = messages.value.findIndex(message => message.id === event.sourceMessageId);

    if (index !== -1) messages.value[index] = {...messages.value[index], discussion: null};
  }
  else if (event.type === 'presence' && Array.isArray(event.participants)) 
  {
    selfId.value       = event.selfId;
    participants.value = event.participants;
  }
  else if (event.type === 'participants_search' && Array.isArray(event.participants)
    && event.query === participantSearchQuery.value) 
  {
    participantSearchResults.value = event.participants;
  }
  else if (event.type === 'forward_search' && event.query === forwardQuery.value
    && Array.isArray(event.users) && Array.isArray(event.rooms)) 
  {
    forwardSearchPending.value = false;
    forwardUsers.value         = event.users;
    forwardRooms.value         = event.rooms;
    forwardOptionIndex.value   = 0;
  }
  else if (event.type === 'forward_ready' && event.destination?.channel && event.message?.id) 
  {
    const destination = String(event.destination.channel);
    const messageId   = String(event.message.id);
    cancelForwardingMessage();
    router.push({path: '/chat', query: {channel: destination}, hash: `#chat-message-${messageId}`});
  }
  else if (event.type === 'guest_renamed' && event.participantId && event.guestId) 
  {
    const renamedSelf = acceptGuestRename(event, selfId.value, saveGuestNickname);

    if (renamedSelf !== null) guestNickname.value = renamedSelf;
    messages.value          = messages.value.map(message => message.participantId === event.participantId || (message.senderType === 'user_service' && message.senderId === event.guestId)
      ? {...message, CurrentUser: {...message.CurrentUser, guestId: event.guestId, nickname: event.nickname, name: event.name}}
      : message);
    participants.value      = participants.value.map(person => person.id === event.participantId
      ? {...person, user: {...person.user, guestId: event.guestId, nickname: event.nickname, name: event.name}}
      : person);
    mentionCandidates.value = mentionCandidates.value.map(candidate => candidate.senderType === 'guest' && candidate.senderId === event.guestId
      ? {...candidate, senderName: event.name}
      : candidate);
  }
  else if (event.type === 'chat_state' && event.chat?.name) 
  {
    chatState.value     = event.chat;
    chatName.value      = event.chat.name;
    const requestedName = props.title.trim();

    if (!requestedChatNameApplied && user.attributes.id && requestedName && [...requestedName].length <= 200 && event.chat.name === normalizedChannel.value) 
    {
      requestedChatNameApplied = true;

      if (connection?.renameChat(requestedName)) 
      {
        chatName.value  = requestedName;
        pendingChatName = requestedName;
        feedback.value  = t('Saving chat name…');
      }
    }

    if (pendingChatName === event.chat.name) 
    {
      feedback.value  = t('Chat name saved.');
      pendingChatName = '';
    }
  }
  else if (event.type === 'join_request' && event.participant?.id) 
  {
    const index = joinRequests.value.findIndex(request => request.id === event.participant.id);

    if (index === -1) joinRequests.value.push(event.participant);
    else joinRequests.value[index] = event.participant;
  }
  else if (event.type === 'participant_kicked' && event.participantId) 
  {
    messages.value = withoutParticipantMessages(messages.value, event.participantId);

    if (event.message?.id && !messages.value.some(message => message.id === event.message.id)) messages.value.push(event.message);
    clearMissingReplySelection();
    participants.value = participants.value.filter(person => person.id !== event.participantId);
    joinRequests.value = joinRequests.value.filter(request => request.id !== event.participantId);
    scrollIfFollowing();
  }
  else if (event.type === 'error') 
  {
    pendingDiscussionRequests.clear();
    loadingOlder.value = false;

    if (hasOlder.value) showLoadOlder.value = true;
    error.value = event.error || t('Could not send the message.');
  }
  else if (['mentions_directory', 'mentions_search'].includes(event.type) && Array.isArray(event.candidates)) 
  {
    const merged = new Map(mentionCandidates.value.map(candidate => [`${candidate.senderType}:${candidate.senderId}`, candidate]));
    event.candidates.forEach(candidate => merged.set(`${candidate.senderType}:${candidate.senderId}`, candidate));
    mentionCandidates.value = [...merged.values()].sort((a, b) => b.latestActivityAt - a.latestActivityAt).slice(0, 1000);
  }
}

watch([normalizedChannel, () => props.apiBaseUrl], async ([channel], previous) => 
{
  cancelVoiceRecording();
  const current = ++generation;

  if (previous) drafts.set(previous[0], draft.value);
  connection?.stop();
  connection = null;
  identityAbort?.abort();
  clearTimeout(identityTimeout);
  messages.value          = [];
  pinnedMessage.value     = null;
  hasOlder.value          = false;
  showLoadOlder.value     = false;
  loadingOlder.value      = false;
  editingMessageId.value  = '';
  replyingMessageId.value = '';
  cancelForwardingMessage();
  mentionCandidates.value        = [];
  participantSearchQuery.value   = '';
  participantSearchResults.value = [];
  clearTimeout(participantSearchTimer);
  clearTimeout(forwardSearchTimer);
  listTaggedUsers.value = [];
  mentionQuery.value    = null;
  editedMessageIds.clear();
  blinkingMessageIds.clear();
  participants.value       = [];
  joinRequests.value       = [];
  selfId.value             = '';
  admitted.value           = false;
  unread.value             = 0;
  following.value          = true;
  draft.value              = drafts.get(channel) || '';
  error.value              = '';
  feedback.value           = '';
  openSidebar.value        = '';
  pendingChatName          = '';
  requestedChatNameApplied = false;
  chatState.value          = {name: props.title || channel, isAnionAllowed: true, isConfirmationRequired: false};
  chatName.value           = chatState.value.name;
  status.value             = {state: 'connecting'};
  const controller         = new AbortController();
  identityAbort            = controller;
  identityTimeout          = setTimeout(() => controller.abort(), 8000);
  try { await refreshChatIdentity(user, props.apiBaseUrl, controller.signal); }
  catch { /* Connect using the app's current identity if HTTP is temporarily unavailable. */ }

  if (current !== generation) return;
  clearTimeout(identityTimeout);
  identityAbort = null;
  try 
  {
    connection = createChatConnection({
      url:      websocketUrl(props.apiBaseUrl), channel, chatName: props.initialChatName, getUser:  chatUser,
      onEvent:  receive,
      onStatus: value => 
      {
        status.value = value;

        if (value.state === 'connected') { admitted.value = true; connection?.loadMentionDirectory(); }

        if (['connecting', 'joining', 'pending', 'kicked', 'reconnecting'].includes(value.state)) admitted.value = false;

        if (!admitted.value) { participants.value = []; selfId.value = ''; }
      },
    });
    connection.start();
  }
  catch 
  {
    status.value = {state: 'error'};
    error.value  = t('Could not connect to chat. Check the server address.');
  }
}, {immediate: true});
function reconnect() 
{
  error.value    = '';
  feedback.value = '';
  connection?.reconnect();
}

async function copyChatLink() 
{
  try 
  {
    await navigator.clipboard.writeText(canonicalChatUrl(window.location.origin, normalizedChannel.value));
    feedback.value = t('Chat link copied.');
    error.value    = '';
  }
  catch 
  {
    error.value = t('Could not copy the chat link. Please copy it from the address bar.');
  }
}

function saveChatName() 
{
  const name     = chatName.value.trim();
  chatName.value = name;

  if (!name || [...name].length > 200) 
  {
    error.value = t('Chat name must contain 1–200 characters.');
    return;
  }

  if (name === chatState.value.name) return;

  if (!connected.value || !connection?.renameChat(name)) 
  {
    error.value = t('Could not save the chat name. Reconnect and try again.');
    return;
  }

  pendingChatName = name;
  feedback.value  = t('Saving chat name…');
  error.value     = '';
}

function setAnonymousAllowed(allowed) 
{
  if (!connected.value || !connection?.setAnonymousAllowed(allowed)) 
  {
    error.value = t('Could not save anonymous access. Reconnect and try again.');
    return;
  }

  error.value = '';
}

function setConfirmationRequired(required) 
{
  if (!connected.value || !connection?.setConfirmationRequired(required)) 
  {
    error.value = t('Could not save confirmation policy. Reconnect and try again.');
    return;
  }

  error.value = '';
}

function approveParticipant(participantId) 
{
  if (!connected.value || !connection?.approve(participantId)) 
  {
    error.value = t('Could not approve the participant. Reconnect and try again.');
    return;
  }

  joinRequests.value = joinRequests.value.filter(request => request.id !== participantId);
}

function kickParticipant(participantId) 
{
  const person = participants.value.find(candidate => candidate.id === participantId)
    || participantSearchResults.value.find(candidate => candidate.id === participantId);
  const name   = person ? displayName(person.user, person.id) : participantId;

  if (!window.confirm(`${t('Remove from chat')} “${name}”?`)) return;

  if (!connected.value || !connection?.kick(participantId)) 
  {
    error.value = t('Could not remove the participant. Reconnect and try again.');
  }
}

function deleteCurrentChat() 
{
  if (window.confirm(`${t('Delete chat')} “${chatName.value}”?`)) connection?.deleteChat();
}

function discussMessage(message) 
{
  if (!connected.value || !connection?.discussMessage(message.id)) 
  {
    pendingDiscussionRequests.delete(message.id);
    error.value = t('Could not open discussion. Reconnect and try again.');
    return;
  }

  pendingDiscussionRequests.add(message.id);
}

function addMessageToTale(message) 
{
  if (!user.attributes.id || !message?.id) return;
  storeChatTaleDraft(sessionStorage, buildChatTaleDraft({
    channel:     normalizedChannel.value,
    messageId:   message.id,
    authorName:  displayName(message.CurrentUser, message.participantId),
    messageHtml: messageHtmlForTale(message.msg),
    origin:      window.location.origin,
  }));
  router.push({path: '/tale/upsert'});
}

function reactMessage(message, reaction) 
{
  if (!connected.value || !connection?.reactMessage(message.id, reaction)) error.value = t('Could not save reaction.');
}

function showReactionList(message) 
{
  if (!connected.value || !connection?.loadReactionList(message.id)) error.value = t('Could not load reactions.');
}

function toggleMessagePin(message) 
{
  if (!connected.value || !connection?.toggleMessagePin(message.id)) error.value = t('Could not change message pin.');
}

function onInput() 
{
  error.value = '';

  if (forwardingMessageId.value) 
  {
    forwardUsers.value       = [];
    forwardRooms.value       = [];
    forwardOptionIndex.value = 0;
    clearTimeout(forwardSearchTimer);
    const query                = forwardQuery.value.trim();
    forwardSearchPending.value = true;
    forwardSearchTimer         = setTimeout(() => connection?.searchForwardDestinations(query), 250);
    return;
  }

  listTaggedUsers.value = synchronizeSelectedMentions(draft.value, listTaggedUsers.value);
  updateMentionQuery();

  if (connected.value) connection?.typing(!!draft.value.trim());
}

function onKeydown(event) 
{
  if (forwardingMessageId.value && forwardSuggestions.value.length && ['ArrowDown', 'ArrowUp'].includes(event.key)) 
  {
    event.preventDefault();
    const direction          = event.key === 'ArrowDown' ? 1 : -1;
    forwardOptionIndex.value = (forwardOptionIndex.value + direction + forwardSuggestions.value.length) % forwardSuggestions.value.length;
    return;
  }

  if (forwardingMessageId.value && forwardSuggestions.value.length && event.key === 'Enter' && !event.ctrlKey) 
  {
    event.preventDefault();
    selectForwardDestination(forwardSuggestions.value[forwardOptionIndex.value]);
    return;
  }

  if (forwardingMessageId.value && event.key === 'Escape') 
  {
    event.preventDefault();
    cancelForwardingMessage();
    return;
  }

  if (mentionSuggestions.value.length && ['ArrowDown', 'ArrowUp'].includes(event.key)) 
  {
    event.preventDefault();
    const direction          = event.key === 'ArrowDown' ? 1 : -1;
    mentionOptionIndex.value = (mentionOptionIndex.value + direction + mentionSuggestions.value.length) % mentionSuggestions.value.length;
    return;
  }

  if (mentionSuggestions.value.length && event.key === 'Enter' && !event.ctrlKey) 
  {
    event.preventDefault();
    selectMention(mentionSuggestions.value[mentionOptionIndex.value]);
    return;
  }

  if (event.ctrlKey && event.key === 'Enter' && !event.isComposing) 
  {
    event.preventDefault();
    sendMessage();
  }
}

function updateMentionQuery() 
{
  if (forwardingMessageId.value) return;
  mentionQuery.value       = activeMentionQuery(draft.value, input.value?.selectionStart ?? draft.value.length);
  mentionOptionIndex.value = 0;
  clearTimeout(mentionSearchTimer);

  if (mentionQuery.value && mentionQuery.value.query.length >= 3 && mentionSuggestions.value.length === 0) 
  {
    const query        = mentionQuery.value.query;
    mentionSearchTimer = setTimeout(() => connection?.searchMentions(query), 250);
  }
}

function startForwardingMessage(message) 
{
  if (!user.attributes.id || editingMessageId.value) return;
  replyingMessageId.value    = '';
  forwardingMessageId.value  = String(message.id);
  forwardQuery.value         = '';
  forwardUsers.value         = [];
  forwardRooms.value         = [];
  forwardOptionIndex.value   = 0;
  forwardSearchPending.value = true;
  listTaggedUsers.value      = [];
  mentionQuery.value         = null;
  error.value                = '';

  if (!connection?.searchForwardDestinations('')) 
  {
    forwardSearchPending.value = false;
    error.value                = t('Could not load forwarding destinations. Reconnect and try again.');
  }

  nextTick(() => input.value?.focus());
}

function cancelForwardingMessage() 
{
  clearTimeout(forwardSearchTimer);
  forwardingMessageId.value  = '';
  forwardQuery.value         = '';
  forwardUsers.value         = [];
  forwardRooms.value         = [];
  forwardOptionIndex.value   = 0;
  forwardSearchPending.value = false;
  nextTick(() => input.value?.focus());
}

function selectForwardDestination(candidate) 
{
  if (!forwardingMessageId.value || !candidate) return;
  const sent = connection?.forwardMessage(forwardingMessageId.value, candidate.targetType, candidate.targetId);

  if (!connected.value || !sent) error.value = t('Could not forward the message. Reconnect and try again.');
}

function searchParticipants(value) 
{
  participantSearchQuery.value   = String(value ?? '').trim();
  participantSearchResults.value = [];
  clearTimeout(participantSearchTimer);

  if (!participantSearchQuery.value) return;
  const query            = participantSearchQuery.value;
  participantSearchTimer = setTimeout(() => connection?.searchParticipants(query), 250);
}

function selectMention(candidate) 
{
  if (!candidate || listTaggedUsers.value.length >= 22) 
  {
    if (listTaggedUsers.value.length >= 22) error.value = t('A message may mention at most 22 creatures.');
    return;
  }

  const end             = input.value?.selectionStart ?? draft.value.length;
  const result          = insertMention(draft.value, {start: mentionQuery.value.start, end}, candidate);
  draft.value           = result.text;
  listTaggedUsers.value = [...listTaggedUsers.value, result.mention];
  mentionQuery.value    = null;
  nextTick(() => { input.value?.focus(); input.value?.setSelectionRange(result.caret, result.caret); });
}

function tagMessageAuthor(message) 
{
  if (!canTagMessage(message) || listTaggedUsers.value.length >= 22) 
  {
    if (listTaggedUsers.value.length >= 22) error.value = t('A message may mention at most 22 creatures.');
    return;
  }

  const candidate       = {
    senderType:   message.senderType,
    senderId:     String(message.senderId),
    senderName:   displayName(message.CurrentUser, message.participantId),
    senderEmblem: message.CurrentUser?.emblem || '',
  };
  const caret           = input.value?.selectionStart ?? draft.value.length;
  const result          = appendMention(draft.value, caret, candidate, listTaggedUsers.value);
  draft.value           = result.text;
  listTaggedUsers.value = result.mentions;
  mentionQuery.value    = null;
  nextTick(() => { input.value?.focus(); input.value?.setSelectionRange(result.caret, result.caret); });
}

function tagParticipant(person) 
{
  const [senderType, ...senderId] = person.id.split(':');
  tagMessageAuthor({
    participantId: person.id,
    senderType,
    senderId:      senderId.join(':'),
    CurrentUser:   person.user,
  });
}

function renameGuestAuthor(message, nickname) 
{
  if (!canRenameGuestAuthor(message) || !connection?.renameGuest(message.senderId, nickname)) 
  {
    error.value = t('Could not rename the guest. Reconnect and try again.');
  }
}

async function uploadChatFiles(files) 
{
  const ajax  = await AjaxAlina.newInst({
    method:     'POST', url:        new URL('/FileUpload', props.apiBaseUrl).href,
    enctype:    'multipart/form-data',
    postParams: {
      entity_id:    user.attributes.id, entity_table: 'user', container:    'FILE',
      root_id:      null, parent_id:    null, level:        1, order:        0,
      form_id:      'actionIndex', userfile:     files,
    },
  }).go();
  const data  = ajax?.respBody?.data;
  const links = (Array.isArray(data) ? data : Object.values(data || {}))
    .map(file => uploadedFileUrl(file.url_path, window.location.origin)).filter(Boolean);

  if (!links.length) throw new Error('No uploaded files');
  return links;
}

async function uploadFiles(event) 
{
  const files = event.target.files;

  if (!files?.length || uploading.value || recordingVoice.value || processingVoice.value || !connected.value) return;
  const channel   = normalizedChannel.value;
  const current   = generation;
  uploading.value = true;
  error.value     = '';
  try 
  {
    const links    = await uploadChatFiles(files);
    const existing = current === generation ? draft.value : drafts.get(channel) || '';
    const updated  = [existing.trimEnd(), ...links].filter(Boolean).join('\n');

    if (current === generation) 
    {
      draft.value = updated;
      input.value?.focus();
    }
    else 
    {
      drafts.set(channel, updated);
    }
  }
  catch 
  {
    if (current === generation) error.value = t('Could not upload files. Please try again.');
  }
  finally 
  {
    uploading.value = false;

    if (fileInput.value) fileInput.value.value = '';
  }
}

async function sendVoiceFile(file) 
{
  const current   = generation;
  uploading.value = true;
  error.value     = '';
  try 
  {
    const [url] = await uploadChatFiles([file]);

    if (current !== generation) return;

    if (!connected.value || !connection?.sendMessage(`VOICE:${url}`)) 
    {
      error.value = t('Could not send voice message.');
    }
    else 
    {
      jumpToLatest();
    }
  }
  catch 
  {
    if (current === generation) error.value = t('Could not upload voice message. Please try again.');
  }
  finally 
  {
    if (current === generation) uploading.value = false;
  }
}

async function toggleVoiceRecording() 
{
  error.value = '';

  if (recordingVoice.value) 
  {
    voiceRecorder.stop();
    return;
  }

  if (uploading.value || processingVoice.value || !user.attributes.id || !connected.value) return;
  await voiceRecorder.start();
}

function cancelVoiceRecording() 
{
  voiceRecorder.cancel();
}

function sendMessage() 
{
  if (uploading.value || recordingVoice.value || processingVoice.value) return;
  const text = draft.value.trim();

  if (!text) return;

  if (new TextEncoder().encode(text).length > 16000) 
  {
    error.value = t('Message is too long (maximum 16000 bytes).');
    return;
  }

  listTaggedUsers.value = synchronizeSelectedMentions(draft.value, listTaggedUsers.value).slice(0, 22);
  const sent            = editingMessageId.value
    ? connection?.editMessage(editingMessageId.value, text)
    : replyingMessageId.value
      ? connection?.replyMessage(replyingMessageId.value, text)
      : connection?.sendMessage(text, listTaggedUsers.value.map(({senderType, senderId}) => ({senderType, senderId})));

  if (!connected.value || !sent) 
  {
    error.value = t('No active connection. Your draft is preserved.');
    return;
  }

  error.value             = '';
  draft.value             = '';
  editingMessageId.value  = '';
  replyingMessageId.value = '';
  listTaggedUsers.value   = [];
  mentionQuery.value      = null;
  drafts.delete(normalizedChannel.value);
  jumpToLatest();
  input.value?.focus();
}

function startEditingMessage(message) 
{
  cancelForwardingMessage();
  replyingMessageId.value = '';
  editingMessageId.value  = message.id;
  draft.value             = parseReplyMessage(message.msg).body;
  error.value             = '';
  nextTick(() => input.value?.focus());
}

function toggleReplyMessage(message) 
{
  if (editingMessageId.value) return;
  cancelForwardingMessage();
  replyingMessageId.value = replyingMessageId.value === message.id ? '' : message.id;
  input.value?.focus();
}

function cancelEditingMessage() 
{
  editingMessageId.value = '';
  input.value?.focus();
}

function deleteMessage(message) 
{
  if (!window.confirm(t('Delete this message?'))) return;

  if (!connected.value || !connection?.deleteMessage(message.id)) 
  {
    error.value = t('No active connection. Your draft is preserved.');
  }
}

onBeforeUnmount(() => 
{
  cancelVoiceRecording();
  stopIdentityWatch();
  window.removeEventListener('storage', syncGuestNickname);
  clearTimeout(nicknameTimer);
  clearTimeout(mentionSearchTimer);
  clearTimeout(participantSearchTimer);
  clearTimeout(forwardSearchTimer);
  pageSettings.showMainMenu = previousShowMainMenu;
  generation++;
  identityAbort?.abort();
  clearTimeout(identityTimeout);
  connection?.stop();
});
</script>
