// Firestore-Backed Student-Employer Messenger View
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
    const uid = appState.getUid();
    const messagesData = appState.getState().messages || [];

    if (messagesData.length === 0) {
      container.innerHTML = `
        <div style="margin-bottom: 24px;">
          <span class="badge badge-lavender" style="margin-bottom: 8px;">Direct Communications</span>
          <h1 style="font-size: clamp(1.5rem, 3vw, 2.1rem); margin-bottom: 4px;">Messages &amp; Chats</h1>
          <p style="color: var(--text-secondary); font-size: 1rem;">Coordinate gig requirements, interview calls, and deliverable feedback.</p>
        </div>

        <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 50px 24px;">
          <div class="empty-state-icon">💬</div>
          <h3>No messages yet</h3>
          <p>Once you apply to jobs or message a student applicant from the Employer Portal, your conversations will appear here.</p>
          <a href="${appState.getRole() === 'employer' ? '#employer' : '#jobs'}" class="btn btn-primary btn-sm">
            ${appState.getRole() === 'employer' ? 'Go to Candidate Hub →' : 'Explore Opportunities →'}
          </a>
        </div>
      `;
      return;
    }

    const activeConv = messagesData.find(c => c.id === activeConvId) || messagesData[0];
    const getPartnerName = conv => (conv.studentId === uid ? conv.employerName : conv.studentName) || conv.partnerName || 'Conversation';
    const activePartnerName = getPartnerName(activeConv);
    const activeInitials = activePartnerName.split(' ').filter(Boolean).map(p => p[0]).join('').slice(0, 2).toUpperCase();

    container.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span class="badge badge-lavender" style="margin-bottom: 8px;">Direct Communications</span>
        <h1 style="font-size: clamp(1.5rem, 3vw, 2.1rem); margin-bottom: 4px;">Messages &amp; Employer Chats</h1>
        <p style="color: var(--text-secondary); font-size: 1rem;">Coordinate gig requirements, interview calls, and deliverable feedback.</p>
      </div>

      <!-- Messenger Container Box -->
      <div class="messenger-layout" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); box-shadow: var(--shadow-sm); display: grid; grid-template-columns: 320px 1fr; height: 600px; overflow: hidden;">
        <!-- Left: Conversations List -->
        <div class="messenger-sidebar ${mobileShowChat ? 'hidden-mobile' : ''}" style="border-right: 1px solid var(--border-subtle); display: flex; flex-direction: column; min-height: 0;">
          <div style="padding: 18px; border-bottom: 1px solid var(--border-subtle);">
            <div style="background: var(--surface-subtle); border-radius: var(--radius-pill); padding: 8px 14px; display: flex; align-items: center; gap: 8px;">
              <span>🔍</span>
              <input type="text" id="chat-search-input" placeholder="Search chats..." style="border: none; background: transparent; outline: none; font-size: 0.88rem; width: 100%;" />
            </div>
          </div>

          <div style="overflow-y: auto; flex: 1;">
            ${messagesData.map(conv => {
              const isActive = conv.id === activeConv.id;
              const partnerName = getPartnerName(conv);
              const initials = partnerName.split(' ').filter(Boolean).map(p => p[0]).join('').slice(0, 2).toUpperCase();
              const lastMsg = (conv.messages || [])[conv.messages.length - 1];
              return `
                <div class="conv-item" data-id="${conv.id}" style="padding: 16px; border-bottom: 1px solid var(--border-subtle); cursor: pointer; background: ${isActive ? 'var(--brand-soft)' : 'transparent'}; transition: background var(--transition-fast);">
                  <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 6px;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: #F0EBFA; color: #6F5AA8; display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">
                      ${initials}
                    </div>
                    <div style="flex: 1; min-width: 0;">
                      <div style="display: flex; align-items: center; justify-content: space-between;">
                        <h4 style="font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${partnerName}</h4>
                        <span style="font-size: 0.75rem; color: var(--text-light);">${conv.lastTime || ''}</span>
                      </div>
                      <span class="badge badge-lavender" style="font-size: 0.72rem; padding: 2px 6px;">${conv.jobContext || 'Opportunity'}</span>
                    </div>
                  </div>
                  <p style="font-size: 0.82rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    ${lastMsg ? (lastMsg.senderId === uid ? 'You: ' : '') + lastMsg.text : 'No messages yet'}
                  </p>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right: Active Chat Window -->
        <div class="messenger-chat ${mobileShowChat ? '' : 'hidden-mobile'}" style="display: flex; flex-direction: column; height: 100%; min-height: 0;">
          <div class="messenger-chat-header" style="padding: 14px 20px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: #FFFCFA;">
            <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
              <button type="button" class="btn btn-secondary btn-sm mobile-chat-back-btn" id="mobile-chat-back-btn" style="display: none;">
                ← Chats
              </button>
              <div style="width: 40px; height: 40px; border-radius: 50%; background: #F0EBFA; color: #6F5AA8; display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">
                ${activeInitials}
              </div>
              <div style="min-width: 0;">
                <h3 style="font-size: 1.02rem; margin-bottom: 2px;">${activePartnerName}</h3>
                <p style="font-size: 0.8rem; color: var(--text-secondary);">${activeConv.jobContext || 'Direct Message'}</p>
              </div>
            </div>

            <span class="badge badge-nude">${activeConv.jobContext || 'Gig Chat'}</span>
          </div>

          <!-- Messages Thread Container -->
          <div id="messages-thread-container" style="flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 14px; background: var(--bg-primary);">
            ${(activeConv.messages || []).length === 0 ? `
              <p style="text-align: center; color: var(--text-light); font-size: 0.88rem; margin: auto;">
                Say hello to start this conversation!
              </p>
            ` : activeConv.messages.map(m => {
              const isMe = m.senderId === uid || m.sender === 'me';
              return `
                <div style="display: flex; justify-content: ${isMe ? 'flex-end' : 'flex-start'};">
                  <div style="max-width: 78%; padding: 12px 16px; border-radius: var(--radius-lg); ${isMe ? 'background: var(--brand-deep); color: #fff; border-bottom-right-radius: 4px;' : 'background: var(--surface-white); color: var(--text-primary); border: 1px solid var(--border-subtle); border-bottom-left-radius: 4px; box-shadow: var(--shadow-xs);'}">
                    <p style="font-size: 0.92rem; line-height: 1.5; margin-bottom: 4px; color: ${isMe ? '#fff' : 'inherit'};">${m.text}</p>
                    <span style="font-size: 0.72rem; color: ${isMe ? 'rgba(255,255,255,0.7)' : 'var(--text-light)'}; display: block; text-align: right;">${m.time || ''}</span>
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
            <input type="text" id="chat-text-input" placeholder="Type a message..." style="flex: 1; min-width: 0; padding: 10px 14px; border: 1.5px solid var(--border-subtle); border-radius: var(--radius-pill); outline: none; font-size: 0.92rem;" />
            <button class="btn btn-primary btn-sm" id="chat-send-btn" style="flex-shrink: 0;">
              Send →
            </button>
          </div>
        </div>
      </div>
    `;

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

    const textInput = container.querySelector('#chat-text-input');
    const sendBtn = container.querySelector('#chat-send-btn');
    const thread = container.querySelector('#messages-thread-container');
    if (thread) thread.scrollTop = thread.scrollHeight;

    const sendMessageNow = async () => {
      const val = textInput.value.trim();
      if (!val) return;
      sendBtn.disabled = true;
      try {
        await appState.sendMessage(activeConv.id, val);
        textInput.value = '';
        renderMessenger();
      } catch (err) {
        sendBtn.disabled = false;
        showToast(err?.message || 'Failed to send message', 'warning');
      }
    };

    sendBtn.onclick = sendMessageNow;
    textInput.onkeydown = e => {
      if (e.key === 'Enter') sendMessageNow();
    };

    const shareBtn = container.querySelector('#share-portfolio-btn');
    if (shareBtn) {
      shareBtn.onclick = () => {
        const firstProj = appState.getState().user.portfolioProjects?.[0];
        textInput.value = firstProj?.link
          ? `Here is my portfolio project: ${firstProj.link}`
          : 'Please check out my verified portfolio on my GigNest profile!';
        textInput.focus();
        showToast('Portfolio link inserted!', 'info');
      };
    }
  }

  renderMessenger();
  return container;
}
