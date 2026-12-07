// Professional Student-Employer Messenger View
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderMessagesView() {
  const container = document.createElement('div');
  container.className = 'messages-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  let activeConvId = appState.getState().messages[0]?.id || '';
  let mobileShowChat = false;

  function renderMessenger() {
    const messagesData = appState.getState().messages;
    const activeConv = messagesData.find(c => c.id === activeConvId) || messagesData[0];

    container.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span class="badge badge-lavender" style="margin-bottom: 8px;">Direct Communications</span>
        <h1 style="font-size: clamp(1.5rem, 3vw, 2.1rem); margin-bottom: 4px;">Messages & Employer Chats</h1>
        <p style="color: var(--text-secondary); font-size: 1rem;">Coordinate gig requirements, interview calls, and deliverable feedback.</p>
      </div>

      <!-- Messenger Container Box -->
      <div class="messenger-layout" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); box-shadow: var(--shadow-sm); display: grid; grid-template-columns: 320px 1fr; height: 600px; overflow: hidden;">
        <!-- Left: Conversations List -->
        <div class="messenger-sidebar ${mobileShowChat ? 'hidden-mobile' : ''}" style="border-right: 1px solid var(--border-subtle); display: flex; flex-direction: column; min-height: 0;">
          <div style="padding: 18px; border-bottom: 1px solid var(--border-subtle);">
            <div style="background: var(--surface-subtle); border-radius: var(--radius-pill); padding: 8px 14px; display: flex; align-items: center; gap: 8px;">
              <span>🔍</span>
              <input type="text" placeholder="Search chats..." style="border: none; background: transparent; outline: none; font-size: 0.88rem; width: 100%;" />
            </div>
          </div>

          <div style="overflow-y: auto; flex: 1;">
            ${messagesData.map(conv => {
              const isActive = conv.id === activeConv.id;
              const lastMsg = conv.messages[conv.messages.length - 1];
              return `
                <div class="conv-item" data-id="${conv.id}" style="padding: 16px; border-bottom: 1px solid var(--border-subtle); cursor: pointer; background: ${isActive ? 'var(--brand-soft)' : 'transparent'}; transition: background var(--transition-fast);">
                  <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 6px;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: ${conv.partnerAvatarBg || '#F0EBFA'}; color: ${conv.partnerAvatarColor || '#6F5AA8'}; display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">
                      ${conv.partnerAvatar || 'EM'}
                    </div>
                    <div style="flex: 1; min-width: 0;">
                      <div style="display: flex; align-items: center; justify-content: space-between;">
                        <h4 style="font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${conv.partnerName}</h4>
                        <span style="font-size: 0.75rem; color: var(--text-light);">${conv.lastTime}</span>
                      </div>
                      <span class="badge badge-lavender" style="font-size: 0.72rem; padding: 2px 6px;">${conv.jobContext}</span>
                    </div>
                  </div>
                  <p style="font-size: 0.82rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    ${lastMsg ? (lastMsg.sender === 'me' ? 'You: ' : '') + lastMsg.text : 'No messages yet'}
                  </p>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right: Active Chat Window -->
        <div class="messenger-chat ${mobileShowChat ? '' : 'hidden-mobile'}" style="display: flex; flex-direction: column; height: 100%; min-height: 0;">
          <!-- Chat Header -->
          <div class="messenger-chat-header" style="padding: 14px 20px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: #FFFCFA;">
            <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
              <button type="button" class="btn btn-secondary btn-sm mobile-chat-back-btn" id="mobile-chat-back-btn" style="display: none;">
                ← Chats
              </button>
              <div style="width: 40px; height: 40px; border-radius: 50%; background: ${activeConv.partnerAvatarBg || '#F0EBFA'}; color: ${activeConv.partnerAvatarColor || '#6F5AA8'}; display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">
                ${activeConv.partnerAvatar || 'EM'}
              </div>
              <div style="min-width: 0;">
                <h3 style="font-size: 1.02rem; margin-bottom: 2px;">${activeConv.partnerName}</h3>
                <p style="font-size: 0.8rem; color: var(--text-secondary);">${activeConv.partnerRole}</p>
              </div>
            </div>

            <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 8px;">
              <span class="badge badge-nude">${activeConv.jobContext}</span>
              <a href="#my-work" class="btn btn-secondary btn-sm">Work Agreement</a>
            </div>
          </div>

          <!-- Messages Thread Container -->
          <div id="messages-thread-container" style="flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 14px; background: var(--bg-primary);">
            ${activeConv.messages.map(m => {
              const isMe = m.sender === 'me';
              return `
                <div style="display: flex; justify-content: ${isMe ? 'flex-end' : 'flex-start'};">
                  <div style="max-width: 78%; padding: 12px 16px; border-radius: var(--radius-lg); ${isMe ? 'background: var(--brand-deep); color: #fff; border-bottom-right-radius: 4px;' : 'background: var(--surface-white); color: var(--text-primary); border: 1px solid var(--border-subtle); border-bottom-left-radius: 4px; box-shadow: var(--shadow-xs);'}">
                    <p style="font-size: 0.92rem; line-height: 1.5; margin-bottom: 4px; color: ${isMe ? '#fff' : 'inherit'};">${m.text}</p>
                    <span style="font-size: 0.72rem; color: ${isMe ? 'rgba(255,255,255,0.7)' : 'var(--text-light)'}; display: block; text-align: right;">${m.time}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Message Input Bar -->
          <div style="padding: 12px 16px; border-top: 1px solid var(--border-subtle); background: var(--surface-white); display: flex; align-items: center; gap: 8px;">
            <button class="btn-icon" id="share-portfolio-btn" title="Share Portfolio Link" style="flex-shrink: 0;">
              📎
            </button>
            <input type="text" id="chat-text-input" placeholder="Type a message to ${activeConv.partnerName.split(' ')[0]}..." style="flex: 1; min-width: 0; padding: 10px 14px; border: 1.5px solid var(--border-subtle); border-radius: var(--radius-pill); outline: none; font-size: 0.92rem;" />
            <button class="btn btn-primary btn-sm" id="chat-send-btn" style="flex-shrink: 0;">
              Send →
            </button>
          </div>
        </div>
      </div>
    `;

    // Switch conversations
    container.querySelectorAll('.conv-item').forEach(item => {
      item.onclick = () => {
        activeConvId = item.dataset.id;
        mobileShowChat = true;
        renderMessenger();
      };
    });

    const mobileBackBtn = container.querySelector('#mobile-chat-back-btn');
    if (mobileBackBtn) {
      mobileBackBtn.onclick = () => {
        mobileShowChat = false;
        renderMessenger();
      };
    }

    // Send Message
    const textInput = container.querySelector('#chat-text-input');
    const sendBtn = container.querySelector('#chat-send-btn');
    const thread = container.querySelector('#messages-thread-container');
    if (thread) thread.scrollTop = thread.scrollHeight;

    const sendMessageNow = () => {
      const val = textInput.value.trim();
      if (!val) return;
      appState.sendMessage(activeConv.id, val);
      textInput.value = '';
      renderMessenger();
    };

    sendBtn.onclick = sendMessageNow;
    textInput.onkeydown = (e) => {
      if (e.key === 'Enter') sendMessageNow();
    };

    // Attach portfolio quick share
    const shareBtn = container.querySelector('#share-portfolio-btn');
    if (shareBtn) {
      shareBtn.onclick = () => {
        textInput.value = 'Here is my latest Figma portfolio project: https://figma.com/@priya/budgetnest';
        textInput.focus();
        showToast('Portfolio link inserted!', 'info');
      };
    }
  }

  renderMessenger();
  return container;
}
