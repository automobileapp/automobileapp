(() => {
  const APP_NAME = 'AutoMobile';
  const COMMISSION_RATE = 0.05;

  const formatCurrency = (value) => new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 2,
  }).format(value || 0);

  const calculateCommission = (salePrice, year, make, model, kilometers) => {
    const normalizedPrice = Number(salePrice) || 0;
    const normalizedYear = Number(year) || new Date().getFullYear();
    const normalizedKm = Number(kilometers) || 0;
    const currentYear = new Date().getFullYear();
    const age = Math.max(0, currentYear - normalizedYear);

    const commission = normalizedPrice * COMMISSION_RATE;
    return {
      commission,
      rate: COMMISSION_RATE,
      details: {
        age,
        kilometers: normalizedKm,
        make: String(make || 'Unknown').trim() || 'Unknown',
        model: String(model || 'Unknown').trim() || 'Unknown',
        year: normalizedYear,
      },
    };
  };

  const buildPanel = () => {
    const wrapper = document.createElement('section');
    wrapper.id = 'automobile-compat-panel';
    wrapper.style.cssText = [
      'position: fixed',
      'right: 16px',
      'bottom: 16px',
      'z-index: 9999',
      'width: min(360px, calc(100vw - 24px))',
      'max-height: calc(100vh - 24px)',
      'overflow: auto',
      'background: rgba(10, 12, 16, 0.96)',
      'color: #f8fafc',
      'border: 1px solid rgba(255,255,255,0.16)',
      'border-radius: 16px',
      'box-shadow: 0 16px 40px rgba(0,0,0,0.35)',
      'padding: 16px',
      'font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    ].join(';');

    wrapper.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
        <div>
          <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#fbbf24;">AutoMobile Studio</div>
          <div style="font-size:16px;font-weight:700;">Vehicle Listing Commission</div>
        </div>
        <button id="automobile-panel-close" type="button" style="border:0;border-radius:999px;padding:6px 10px;background:#1f2937;color:#fff;cursor:pointer;">✕</button>
      </div>
      <div style="display:grid;gap:8px;margin-bottom:10px;">
        <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
          <span>Sale price</span>
          <input id="automobile-sale-price" type="number" min="0" step="100" placeholder="250000" style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
          <span>Year</span>
          <input id="automobile-year" type="number" min="1900" step="1" placeholder="2020" style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
          <span>Make</span>
          <input id="automobile-make" type="text" placeholder="Toyota" style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
          <span>Model</span>
          <input id="automobile-model" type="text" placeholder="Camry" style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
          <span>Kilometers</span>
          <input id="automobile-kilometers" type="number" min="0" step="1000" placeholder="85000" style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
        </label>
        <button id="automobile-calculate" type="button" style="padding:10px 12px;border:0;border-radius:10px;background:#fbbf24;color:#111827;font-weight:700;cursor:pointer;">Calculate 5% commission</button>
      </div>
      <div id="automobile-result" style="padding:10px 12px;border-radius:12px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.3);font-size:13px;line-height:1.5;">
        Enter your listing details to see the commission estimate.
      </div>
      <div style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);">
        <div style="font-size:12px;letter-spacing:0.22em;text-transform:uppercase;color:#7dd3fc;margin-bottom:8px;">In-App Music</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <div>
            <div style="font-size:14px;font-weight:600;">AutoMobile Audio</div>
            <div style="font-size:12px;color:#cbd5e1;">Playable in-app and visible to Android Auto media controls.</div>
          </div>
          <button id="automobile-audio-toggle" type="button" style="padding:8px 10px;border:0;border-radius:999px;background:#2563eb;color:#fff;cursor:pointer;">Play</button>
        </div>
        <div id="automobile-audio-state" style="font-size:12px;color:#cbd5e1;">Ready to stream</div>
      </div>
      <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);">
        <div style="font-size:12px;letter-spacing:0.22em;text-transform:uppercase;color:#f472b6;margin-bottom:8px;">Community Events</div>
        <form id="automobile-event-form" style="display:grid;gap:8px;">
          <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
            <span>Profile name</span>
            <input id="automobile-profile-name" type="text" placeholder="Jordan Lee" required style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
          </label>
          <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
            <span>Handle</span>
            <input id="automobile-profile-handle" type="text" placeholder="@jordan" style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
          </label>
          <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
            <span>Event title</span>
            <input id="automobile-event-title" type="text" placeholder="Cars & Coffee Sunset Run" required style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
          </label>
          <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
            <span>When</span>
            <input id="automobile-event-date" type="datetime-local" required style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
          </label>
          <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
            <span>Location</span>
            <input id="automobile-event-location" type="text" placeholder="Harbour View Drive" required style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;" />
          </label>
          <label style="display:grid;gap:4px;font-size:12px;color:#cbd5e1;">
            <span>Details</span>
            <textarea id="automobile-event-description" rows="3" placeholder="Share the vibe, bring a friend, and note the meetup details." style="padding:8px 10px;border:1px solid #334155;border-radius:10px;background:#0f172a;color:#fff;resize:vertical;"></textarea>
          </label>
          <button id="automobile-event-submit" type="submit" style="padding:10px 12px;border:0;border-radius:10px;background:#f472b6;color:#111827;font-weight:700;cursor:pointer;">Post event with profile</button>
        </form>
        <div id="automobile-event-feedback" style="margin-top:8px;font-size:12px;color:#f9a8d4;">Your event will appear here for other members.</div>
        <div id="automobile-event-list" style="margin-top:10px;display:grid;gap:8px;"></div>
      </div>
    `;

    document.body.appendChild(wrapper);

    const closeButton = wrapper.querySelector('#automobile-panel-close');
    const calculateButton = wrapper.querySelector('#automobile-calculate');
    const result = wrapper.querySelector('#automobile-result');
    const audioToggle = wrapper.querySelector('#automobile-audio-toggle');
    const audioState = wrapper.querySelector('#automobile-audio-state');
    const profileNameInput = wrapper.querySelector('#automobile-profile-name');
    const profileHandleInput = wrapper.querySelector('#automobile-profile-handle');
    const eventTitleInput = wrapper.querySelector('#automobile-event-title');
    const eventDateInput = wrapper.querySelector('#automobile-event-date');
    const eventLocationInput = wrapper.querySelector('#automobile-event-location');
    const eventDescriptionInput = wrapper.querySelector('#automobile-event-description');
    const eventForm = wrapper.querySelector('#automobile-event-form');
    const eventFeedback = wrapper.querySelector('#automobile-event-feedback');
    const eventList = wrapper.querySelector('#automobile-event-list');

    const storageKeys = {
      profile: 'automobile.profile',
      events: 'automobile.events',
    };

    const getStoredProfile = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKeys.profile) || 'null');
        return saved || { name: '', handle: '', bio: '' };
      } catch (error) {
        return { name: '', handle: '', bio: '' };
      }
    };

    const getStoredEvents = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKeys.events) || '[]');
        return Array.isArray(saved) ? saved : [];
      } catch (error) {
        return [];
      }
    };

    const saveStoredProfile = (profile) => {
      localStorage.setItem(storageKeys.profile, JSON.stringify(profile));
    };

    const renderEvents = () => {
      const events = getStoredEvents();
      if (!events.length) {
        eventList.innerHTML = '<div style="padding:8px 10px;border:1px dashed #475569;border-radius:10px;color:#cbd5e1;font-size:12px;">No community posts yet. Your first event will appear here.</div>';
        return;
      }

      eventList.innerHTML = events.slice(0, 6).map((event) => {
        const displayDate = new Date(event.date).toLocaleString([], {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        });
        return `
          <div style="padding:10px;border:1px solid rgba(255,255,255,0.12);border-radius:12px;background:rgba(15,23,42,0.58);">
            <div style="font-size:12px;color:#f9a8d4;">${event.profileName || 'AutoMobile member'}</div>
            <div style="font-size:14px;font-weight:700;margin-top:2px;">${event.title}</div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">${displayDate} • ${event.location}</div>
            <div style="font-size:12px;color:#e2e8f0;margin-top:4px;">${event.description || 'Community meetup'}</div>
          </div>
        `;
      }).join('');
    };

    closeButton.addEventListener('click', () => wrapper.remove());

    calculateButton.addEventListener('click', () => {
      const salePrice = wrapper.querySelector('#automobile-sale-price').value;
      const year = wrapper.querySelector('#automobile-year').value;
      const make = wrapper.querySelector('#automobile-make').value;
      const model = wrapper.querySelector('#automobile-model').value;
      const kilometers = wrapper.querySelector('#automobile-kilometers').value;
      const estimate = calculateCommission(salePrice, year, make, model, kilometers);
      result.innerHTML = `
        <strong>${estimate.details.year} ${estimate.details.make} ${estimate.details.model}</strong><br />
        <span style="color:#fde68a;">${formatCurrency(estimate.commission)}</span> commission at <strong>${Math.round(estimate.rate * 100)}%</strong><br />
        <span style="color:#cbd5e1;">Mileage: ${Number(estimate.details.kilometers).toLocaleString()} km • Age: ${estimate.details.age} year(s)</span>
      `;
    });

    const profile = getStoredProfile();
    if (profile.name) profileNameInput.value = profile.name;
    if (profile.handle) profileHandleInput.value = profile.handle;

    const requestJson = async (path, options = {}) => {
      try {
        const response = await fetch(path, {
          headers: { 'Content-Type': 'application/json' },
          ...options,
        });
        if (!response.ok) throw new Error('Request failed');
        return await response.json();
      } catch (error) {
        return null;
      }
    };

    const loadRemoteState = async () => {
      const profileData = await requestJson('/api/profile');
      if (profileData?.name) {
        profileNameInput.value = profileData.name;
        profileHandleInput.value = profileData.handle || '';
        saveStoredProfile(profileData);
      }

      const eventsData = await requestJson('/api/events');
      if (eventsData?.events?.length) {
        localStorage.setItem(storageKeys.events, JSON.stringify(eventsData.events));
        renderEvents(eventsData.events);
      } else {
        renderEvents();
      }
    };

    eventForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = {
        id: `${Date.now()}`,
        profileName: profileNameInput.value.trim(),
        profileHandle: profileHandleInput.value.trim(),
        title: eventTitleInput.value.trim(),
        date: eventDateInput.value,
        location: eventLocationInput.value.trim(),
        description: eventDescriptionInput.value.trim(),
      };

      if (!payload.profileName || !payload.title || !payload.date || !payload.location) {
        eventFeedback.textContent = 'Please fill in your profile name, event title, date, and location.';
        return;
      }

      const nextProfile = {
        name: payload.profileName,
        handle: payload.profileHandle || `@${payload.profileName.toLowerCase().replace(/\s+/g, '')}`,
        bio: 'Community event host',
      };
      saveStoredProfile(nextProfile);

      await requestJson('/api/profile', {
        method: 'POST',
        body: JSON.stringify(nextProfile),
      });

      const eventResponse = await requestJson('/api/events', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      const nextEvents = eventResponse?.event ? [eventResponse.event, ...getStoredEvents()].slice(0, 12) : [payload, ...getStoredEvents()].slice(0, 12);
      localStorage.setItem(storageKeys.events, JSON.stringify(nextEvents));

      eventFeedback.textContent = `Posted ${payload.title} for ${payload.profileName}.`;
      eventForm.reset();
      profileNameInput.value = nextProfile.name;
      profileHandleInput.value = nextProfile.handle;
      renderEvents(nextEvents);
    });

    renderEvents();
    loadRemoteState();

    const audio = {
      context: null,
      gain: null,
      active: false,
      oscillator: null,
      timer: null,
    };

    const setAudioState = (text) => {
      audioState.textContent = text;
    };

    const stopAudio = () => {
      if (audio.timer) {
        window.clearInterval(audio.timer);
        audio.timer = null;
      }
      if (audio.oscillator) {
        try { audio.oscillator.stop(); } catch (error) {}
        audio.oscillator = null;
      }
      if (audio.context) {
        try { audio.context.close(); } catch (error) {}
      }
      audio.context = null;
      audio.gain = null;
      audio.active = false;
      audioToggle.textContent = 'Play';
      setAudioState('Ready to stream');
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'paused';
      }
    };

    const startAudio = async () => {
      try {
        if (!audio.context) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          audio.context = new AudioContextClass();
          audio.gain = audio.context.createGain();
          audio.gain.gain.value = 0.035;
          audio.gain.connect(audio.context.destination);
        }
        if (audio.context.state === 'suspended') {
          await audio.context.resume();
        }

        if (audio.active) {
          stopAudio();
          return;
        }

        const frequencies = [440, 523.25, 659.25, 783.99, 659.25, 523.25];
        let index = 0;
        const playStep = () => {
          const osc = audio.context.createOscillator();
          const gainNode = audio.context.createGain();
          osc.type = 'sine';
          osc.frequency.value = frequencies[index % frequencies.length];
          gainNode.gain.setValueAtTime(0.0001, audio.context.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.04, audio.context.currentTime + 0.02);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, audio.context.currentTime + 0.3);
          osc.connect(gainNode);
          gainNode.connect(audio.gain);
          osc.start(audio.context.currentTime);
          osc.stop(audio.context.currentTime + 0.32);
          index += 1;
        };

        playStep();
        audio.timer = window.setInterval(playStep, 320);
        audio.active = true;
        audioToggle.textContent = 'Pause';
        setAudioState('Streaming music for your drive');

        if ('mediaSession' in navigator) {
          navigator.mediaSession.metadata = new window.MediaMetadata({
            title: 'AutoMobile Audio',
            artist: 'Android Auto Ready',
            album: 'In-App Music',
          });
          navigator.mediaSession.playbackState = 'playing';
        }
      } catch (error) {
        setAudioState('Audio playback unavailable in this browser');
      }
    };

    audioToggle.addEventListener('click', () => {
      if (audio.active) {
        stopAudio();
      } else {
        startAudio();
      }
    });

    if ('mediaSession' in navigator) {
      navigator.mediaSession.setActionHandler('play', startAudio);
      navigator.mediaSession.setActionHandler('pause', stopAudio);
      navigator.mediaSession.setActionHandler('stop', stopAudio);
    }
  };

  const addPanel = () => {
    if (document.getElementById('automobile-compat-panel')) return;
    buildPanel();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addPanel, { once: true });
  } else {
    addPanel();
  }

  window.addEventListener('load', () => {
    window.setTimeout(addPanel, 1500);
  });

  window.AutoMobileCompat = {
    calculateCommission,
    formatCurrency,
    openPanel: addPanel,
  };
})();
