(() => {
  const MAX_CHARS = 2000;

  // DOM Elements
  const serverStatus = document.getElementById('serverStatus');
  const serverStatusText = document.getElementById('serverStatusText');
  const errorBanner = document.getElementById('errorBanner');
  const errorTitle = document.getElementById('errorTitle');
  const errorMessage = document.getElementById('errorMessage');
  const dismissErrorBtn = document.getElementById('dismissErrorBtn');

  const languageSelect = document.getElementById('languageSelect');
  const micButton = document.getElementById('micButton');
  const micStatus = document.getElementById('micStatus');
  const interimTranscriptEl = document.getElementById('interimTranscript');
  const requestInput = document.getElementById('requestInput');
  const charCount = document.getElementById('charCount');
  const generateBtn = document.getElementById('generateBtn');
  const clearBtn = document.getElementById('clearBtn');
  const formatPills = Array.from(document.querySelectorAll('.format-pill'));
  const sampleButtons = Array.from(document.querySelectorAll('.chip-btn'));

  const outputCard = document.getElementById('outputCard');
  const outputCategory = document.getElementById('outputCategory');
  const outputTitle = document.getElementById('outputTitle');
  const outputDisplay = document.getElementById('outputDisplay');
  const outputTips = document.getElementById('outputTips');
  const copyBtn = document.getElementById('copyBtn');

  // State
  let selectedFormat = 'auto';
  let isListening = false;
  let recognition = null;
  let copyResetTimer = null;

  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

  function showError(title, message) {
    errorTitle.textContent = title;
    errorMessage.textContent = message;
    errorBanner.classList.remove('hidden');
  }

  function clearError() {
    errorBanner.classList.add('hidden');
    errorMessage.textContent = '';
  }

  function updateCharCount() {
    const len = requestInput.value.length;
    charCount.textContent = `${len} / ${MAX_CHARS}`;
  }

  function setListeningState(listening) {
    isListening = listening;
    micButton.classList.toggle('listening', listening);
    micButton.setAttribute('aria-pressed', String(listening));
    micButton.setAttribute('aria-label', listening ? 'Stop voice input' : 'Start voice input');
    micStatus.textContent = listening
      ? 'Listening... speak now (tap mic to stop)'
      : 'Tap microphone to speak';

    if (!listening) {
      interimTranscriptEl.textContent = '';
      interimTranscriptEl.classList.add('hidden');
    }
  }

  async function checkBackendHealth() {
    try {
      const response = await fetch('/api/health', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (data && data.ok) {
        serverStatus.className = 'status-pill status-online';
        serverStatusText.textContent = 'Local Server Ready';
        return;
      }
      throw new Error('Unexpected health response');
    } catch {
      serverStatus.className = 'status-pill status-offline';
      serverStatusText.textContent = 'Server Offline';
      showError(
        'Local server not reachable',
        'Make sure Vaksetu was started with start.bat (or server.ps1) and opened at http://localhost:8080.'
      );
    }
  }

  function mapSpeechError(code) {
    switch (code) {
      case 'not-allowed':
      case 'service-not-allowed':
        return {
          title: 'Microphone permission blocked',
          message:
            'Please allow microphone access in your browser address bar, or type your request in the text box below.'
        };
      case 'audio-capture':
        return {
          title: 'No microphone found',
          message:
            'We could not detect a working microphone on this device. You can still type your request below.'
        };
      case 'no-speech':
        return {
          title: 'No speech detected',
          message:
            'Nothing was heard. Tap the microphone and speak closer to your mic, or type your request below.'
        };
      case 'network':
        return {
          title: 'Voice recognition network error',
          message:
            'Your browser speech-to-text service could not connect. Check your internet connection or use the text box below.'
        };
      case 'language-not-supported':
        return {
          title: 'Language not supported for voice',
          message:
            'Your browser does not support speech recognition for the selected language. Try English (India) or type below.'
        };
      case 'aborted':
        return null;
      default:
        return {
          title: 'Voice input stopped',
          message:
            'Speech recognition encountered an issue. Please try tapping the microphone again or type your request below.'
        };
    }
  }

  function setupSpeechRecognition() {
    if (!SpeechRecognitionAPI) {
      micButton.disabled = true;
      micStatus.textContent = 'Voice input is not supported in this browser — use text input below';
      showError(
        'Browser voice input unavailable',
        'This browser does not support built-in Speech-to-Text. Use Google Chrome or Microsoft Edge for voice input, or type your request directly below.'
      );
      return;
    }

    recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      clearError();
      setListeningState(true);
    };

    recognition.onresult = (event) => {
      let interim = '';
      let finalChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalChunk += transcript;
        } else {
          interim += transcript;
        }
      }

      if (interim.trim()) {
        interimTranscriptEl.textContent = `Hearing: "${interim.trim()}"`;
        interimTranscriptEl.classList.remove('hidden');
      } else {
        interimTranscriptEl.textContent = '';
        interimTranscriptEl.classList.add('hidden');
      }

      if (finalChunk.trim()) {
        const existing = requestInput.value.trim();
        const combined = existing ? `${existing} ${finalChunk.trim()}` : finalChunk.trim();
        requestInput.value = combined.slice(0, MAX_CHARS);
        updateCharCount();
      }
    };

    recognition.onerror = (event) => {
      const mapped = mapSpeechError(event.error);
      setListeningState(false);
      if (mapped) {
        showError(mapped.title, mapped.message);
        requestInput.focus();
      }
    };

    recognition.onend = () => {
      setListeningState(false);
    };
  }

  function toggleMicrophone() {
    if (!recognition) {
      showError(
        'Voice input unavailable',
        'Please use Google Chrome or Microsoft Edge for microphone input, or type your request below.'
      );
      requestInput.focus();
      return;
    }

    if (isListening) {
      recognition.stop();
      return;
    }

    clearError();
    recognition.lang = languageSelect.value || 'en-IN';
    try {
      recognition.start();
    } catch {
      setListeningState(false);
      showError(
        'Could not start microphone',
        'Please wait a moment and tap the microphone again, or type your request below.'
      );
    }
  }

  async function generateOutput() {
    clearError();

    if (isListening && recognition) {
      recognition.stop();
    }

    const text = requestInput.value.trim();
    if (!text) {
      showError(
        'Nothing to generate yet',
        'Please tap the microphone and speak, or type your request in the box above.'
      );
      requestInput.focus();
      return;
    }

    if (text.length > MAX_CHARS) {
      showError(
        'Request is too long',
        `Please keep your request under ${MAX_CHARS} characters.`
      );
      return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          format: selectedFormat,
          language: languageSelect.value || 'en-IN'
        })
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        throw new Error('Server returned an unreadable response.');
      }

      if (!response.ok || !data || !data.ok) {
        const msg = (data && data.error) ? data.error : `Server returned error (${response.status}).`;
        showError('Could not generate output', msg);
        return;
      }

      outputCategory.textContent = data.category || 'Written Output';
      outputTitle.textContent = data.title || '2. Ready-to-Use Output';
      outputDisplay.textContent = data.output || '';

      outputTips.innerHTML = '';
      if (Array.isArray(data.tips) && data.tips.length > 0) {
        data.tips.forEach((tip) => {
          const li = document.createElement('li');
          li.textContent = tip;
          outputTips.appendChild(li);
        });
        outputTips.classList.remove('hidden');
      } else {
        outputTips.classList.add('hidden');
      }

      outputCard.classList.remove('hidden');
      resetCopyButton();
      outputCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (err) {
      showError(
        'Connection problem',
        err && err.message && err.message !== 'Failed to fetch'
          ? err.message
          : 'Could not reach the local Vaksetu server. Make sure it is running and try again.'
      );
    } finally {
      generateBtn.disabled = false;
      generateBtn.textContent = 'Generate Written Output';
    }
  }

  function resetCopyButton() {
    if (copyResetTimer) {
      clearTimeout(copyResetTimer);
      copyResetTimer = null;
    }
    copyBtn.textContent = 'Copy Output';
    copyBtn.classList.remove('copied');
  }

  async function copyOutput() {
    const text = outputDisplay.textContent;
    if (!text) {
      showError('Nothing to copy', 'Generate an output first before copying.');
      return;
    }

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        copied = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      clearError();
      copyBtn.textContent = 'Copied!';
      copyBtn.classList.add('copied');
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(resetCopyButton, 2500);
    } else {
      showError(
        'Copy failed',
        'Your browser blocked automatic clipboard access. Please select the output text and press Ctrl+C (or long-press to copy).'
      );
    }
  }

  function clearAll() {
    if (isListening && recognition) {
      recognition.stop();
    }
    clearError();
    requestInput.value = '';
    updateCharCount();
    outputDisplay.textContent = '';
    outputTips.innerHTML = '';
    outputCard.classList.add('hidden');
    resetCopyButton();
    requestInput.focus();
  }

  // Event Listeners
  dismissErrorBtn.addEventListener('click', clearError);
  micButton.addEventListener('click', toggleMicrophone);
  requestInput.addEventListener('input', updateCharCount);
  generateBtn.addEventListener('click', generateOutput);
  clearBtn.addEventListener('click', clearAll);
  copyBtn.addEventListener('click', copyOutput);

  requestInput.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      generateOutput();
    }
  });

  formatPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedFormat = pill.dataset.format || 'auto';
      formatPills.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-checked', String(active));
      });
    });
  });

  sampleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearError();
      requestInput.value = btn.dataset.sample || '';
      updateCharCount();
      requestInput.focus();
    });
  });

  // Init
  updateCharCount();
  setupSpeechRecognition();
  checkBackendHealth();
})();
