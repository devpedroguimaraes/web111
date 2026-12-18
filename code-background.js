/* Decorative streams. All snippets are plain text, never executed. */
(() => {
  'use strict';
  if (document.querySelector('.code-background')) return;

  // Original fictitious cinematic terminal data; no client or portfolio source.
  const snippets = [
    [
      "// OMEGA-07 :: SIGILO MAXIMO",
      "[ 00:07:19 ] CHANNEL // CLOSED",
      "clearance :: LEVEL-OMEGA",
      "archive_id := VX-090-X",
      "origin := [REDACTED]",
      "destination := [REDACTED]",
      "",
      ":: SIGNAL ENVELOPE ::",
      "0x7A9F  0xC10D  0xE442",
      "0x01B7  0x9F30  0xD8A2",
      "vector[07] := [MASKED]",
      "matrix[04] := { 0x--, 0x-- }",
      "sequence := 0110 1011 0010",
      "checksum := XX-XXXX-07",
      "",
      "[ VAULT STATUS ]",
      "omega.core :: SEALED",
      "omega.index :: UNKNOWN",
      "omega.frame :: 00-19",
      "route :: [REDACTED]",
      "trace :: NO SIGNAL",
      "identity :: XXXXXXXXX",
      "",
      ">> ACCESS LEVEL REQUIRED",
      ">> SESSION ISOLATED",
      ">> RECORDS REDACTED",
      ">> TRANSMISSION SEALED",
      "payload := <ENCRYPTED>",
      "END // OMEGA-07"
    ],
    [
      "// BLACKBOX-13 :: EYES ONLY",
      "[CLASSIFIED] :: PHASE 03",
      "ref := NX-00013",
      "packet := [REDACTED]",
      "source := VOID-9",
      "node := UNKNOWN",
      "",
      ":: BUFFER MAP ::",
      "A01 | 01001101 | ----",
      "A02 | 11010110 | ----",
      "A03 | 00110101 | ----",
      "A04 | 10011001 | ----",
      "A05 | 00101011 | ----",
      "A06 | 01010010 | ----",
      "",
      ":: RESTRICTED RECORDS ::",
      "case  0x1F => [SEALED]",
      "case  0x2A => [SEALED]",
      "case  0x3E => [REDACTED]",
      "case  0x4C => [UNKNOWN]",
      "",
      "status :: LOCKED",
      "phase  :: PHANTOM",
      "sector :: KAPPA-6",
      "access :: DENIED",
      "signal :: MASKED",
      "data   :: 7F:0A:9C:XX",
      ":: BLACKBOX SESSION CLOSED",
      "END // NX-13"
    ],
    [
      "// ORION-04 :: VAULT PROTOCOL",
      "[ LEVEL 09 | INTERNAL ONLY ]",
      "frame_id := OR-04-88",
      "sector := NULL-ZONE",
      "record := [CLASSIFIED]",
      "policy := EYES_ONLY",
      "",
      ":: TELEMETRY VECTOR ::",
      "T+00 | 0xA14C | NOMINAL",
      "T+01 | 0x8B27 | MASKED",
      "T+02 | 0xFD03 | SEALED",
      "T+03 | 0x71A9 | UNKNOWN",
      "T+04 | 0x05E2 | NOMINAL",
      "T+05 | 0x99D0 | MASKED",
      "",
      ":: CIPHER FIELD ::",
      "E7  03  XX  9A  XXXX",
      "B4  7D  0F  XX  XXXX",
      "C2  XX  84  E1  XXXX",
      "0A  5C  3F  XX  XXXX",
      "vector :: 1101-0100-1010",
      "",
      "node.01 := [HIDDEN]",
      "node.02 := [HIDDEN]",
      "node.03 := [SEALED]",
      "node.04 := [REDACTED]",
      "",
      ">> ARCHIVE ISOLATED",
      "END // ORION-04"
    ],
    [
      "// PHANTOM-02 :: RESTRICTED",
      "[SIGILO] // TRANSMISSAO 008",
      "channel := ZETA-NULL",
      "receiver := [WITHHELD]",
      "token_ref := [REDACTED]",
      "payload := <ENCRYPTED>",
      "",
      ":: FRAME SEQUENCE ::",
      "001 | 1010 0111 0011",
      "002 | 0101 1100 1001",
      "003 | 1100 0001 1110",
      "004 | 0110 1010 0101",
      "005 | 1001 0011 1110",
      "006 | 0011 0111 0001",
      "",
      ":: ARCHIVE INDEX ::",
      "VX-001 => SEALED",
      "VX-002 => REDACTED",
      "VX-003 => SEALED",
      "VX-004 => UNKNOWN",
      "VX-005 => REDACTED",
      "",
      "AUTH :: LEVEL NOT VERIFIED",
      "DATA :: NOT DISCLOSED",
      "LINK :: NO SIGNAL",
      "FRAME :: [MASKED]",
      "STATUS :: CLASSIFIED",
      ">> END OF TRANSMISSION",
      "END // PHANTOM-02"
    ],
    [
      "// NOCTIS-11 :: EYES ONLY",
      "[CLASSIFIED] | SILENT ZONE",
      "00:19:07 // SIGNAL UNKNOWN",
      "nexus := NX-VOID-009",
      "origin := [REDACTED]",
      "vector := 7A 0C 9E XX",
      "frame[00] :: SEALED",
      "frame[01] :: MASKED",
      "frame[02] :: XX:XX",
      "",
      ":: ECHO TABLE ::",
      "E-001 | 01100101",
      "E-002 | 10111000",
      "E-003 | 10010011",
      "E-004 | [HIDDEN]",
      "",
      "checksum := [WITHHELD]",
      "phase := NULL",
      "trace := NO SIGNAL",
      "flag := [REDACTED]",
      ">> RECORD SEALED",
      ">> LINK ISOLATED",
      "END // NOCTIS-11"
    ],
    [
      "// ECLIPSE-08 :: RESTRICTED",
      "ARCHIVE // BLACK SECTOR",
      "ref := EC-0008",
      "sector := K-09",
      "data := <CIPHER FIELD>",
      "",
      ":: PACKET MATRIX ::",
      "B0  A7  XX  9E  03",
      "53  1A  7D  XX  0C",
      "9F  XX  0B  6D  41",
      "2D  E0  XX  90  7F",
      "",
      "index[08] := [SEALED]",
      "index[09] := [HIDDEN]",
      "index[10] := [UNKNOWN]",
      "",
      "transmission :: REDACTED",
      "clearance :: LEVEL-09",
      "status :: ARCHIVE LOCKED",
      ">> VOID SESSION",
      ">> TRANSMISSION ENDED",
      "END // ECLIPSE-08"
    ],
    [
      "// ONYX-06 :: CLASSIFIED",
      "[INTERNAL] :: DO NOT RELAY",
      "id := OX-009-VOID",
      "key_ref := [REDACTED]",
      "record := [SEALED]",
      "",
      ":: FRAME TELEMETRY ::",
      "T+00 | 02B7 | MASKED",
      "T+01 | 17C0 | UNKNOWN",
      "T+02 | 9E4A | SEALED",
      "T+03 | F0D1 | MASKED",
      "",
      "vector[13] := 0101 XX",
      "vector[14] := 1100 XX",
      "vector[15] := 1001 XX",
      "",
      "archive.01 :: LOCKED",
      "archive.02 :: LOCKED",
      "origin :: [WITHHELD]",
      ">> CONNECTION SILENT",
      ">> FINAL FRAME",
      "END // ONYX-06"
    ],
    [
      "// AETHER-19 :: SIGILO",
      "[ 09:04:11 ] FRAME 019",
      "channel := A-NULL-07",
      "payload := [ENCRYPTED]",
      "identity := XXXXXXXXX",
      "",
      ":: SIGNAL BUFFER ::",
      "0x12F0 | 00110111",
      "0xBE02 | 01101001",
      "0xFA71 | 01001110",
      "0x3D09 | 11010001",
      "0x805E | 10100111",
      "",
      "session.01 := [SEALED]",
      "session.02 := [MASKED]",
      "session.03 := [REDACTED]",
      "",
      "status :: NO DISCLOSURE",
      "trace :: UNKNOWN",
      "source :: [HIDDEN]",
      ">> END OF SIGNAL",
      "END // AETHER-19"
    ]
  ];

  const backdrop = document.createElement('div');
  backdrop.className = 'code-background';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.setAttribute('inert', '');

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const streams = [];
  let timer = null;

  function makeRow(text, typing = false) {
    const row = document.createElement('div');
    row.className = 'code-row' + (typing ? ' is-typing' : '');
    const content = document.createElement('span');
    content.className = 'code-text';
    content.textContent = text;
    row.append(content);
    return { row, content };
  }

  function getLine(stream, index) {
    const count = stream.lines.length;
    return stream.lines[((index % count) + count) % count];
  }

  function setActiveLine(stream) {
    stream.line = getLine(stream, stream.lineIndex);
    stream.position = 0;
    const active = makeRow('', true);
    stream.active = active;
    stream.track.append(active.row);
  }

  const delays = [9, 15, 11, 17, 12, 18, 10, 14];
  snippets.forEach((lines, index) => {
    const column = document.createElement('div');
    column.className = 'code-column code-column-' + (index + 1);
    const track = document.createElement('div');
    track.className = 'code-track';
    column.append(track);
    backdrop.append(column);
    const stream = {
      lines,
      column,
      track,
      lineIndex: index * 5 + 8,
      delay: delays[index],
      nextAt: 0,
      animation: null,
      lineHeight: 22,
      visible: true,
    };
    setActiveLine(stream);
    streams.push(stream);
  });

  document.body.prepend(backdrop);
  document.body.classList.add('has-code-background');

  // Preserve only enough history to cover the viewport. The active row never
  // moves out of its column: finished lines slide up as a new one begins.
  function synchronizeLayout() {
    for (const stream of streams) {
      stream.visible = stream.column.getClientRects().length > 0;
      const lineHeight = parseFloat(getComputedStyle(stream.track).lineHeight);
      stream.lineHeight = Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight : 22;
      const desired = stream.visible ? Math.max(9, Math.ceil(stream.column.clientHeight / stream.lineHeight) + 3) : 3;
      while (stream.track.children.length < desired) {
        const index = stream.lineIndex - stream.track.children.length;
        const earlier = makeRow(getLine(stream, index));
        stream.track.prepend(earlier.row);
      }
      while (stream.track.children.length > desired) {
        stream.track.firstElementChild.remove();
      }
      stream.rowCount = desired;
    }
  }

  function advanceLine(stream, now) {
    stream.active.content.textContent = stream.line;
    stream.active.row.classList.remove('is-typing');
    stream.lineIndex += 1;
    setActiveLine(stream);
    while (stream.track.children.length > stream.rowCount) {
      stream.track.firstElementChild.remove();
    }

    // Compensate for the new row, then ease up by one line. This avoids
    // clearing the whole screen or abruptly jumping between code blocks.
    if (typeof stream.track.animate === 'function') {
      stream.animation?.cancel();
      stream.animation = stream.track.animate(
        [
          { transform: 'translate3d(0,' + stream.lineHeight + 'px,0)' },
          { transform: 'translate3d(0,0,0)' },
        ],
        { duration: 130, easing: 'ease-out' }
      );
    }
    stream.nextAt = now + 135 + Math.random() * 65;
  }

  function tick() {
    const now = performance.now();
    for (const stream of streams) {
      if (!stream.visible || now < stream.nextAt) continue;
      if (stream.position >= stream.line.length) {
        advanceLine(stream, now);
        continue;
      }

      // Natural-looking keystrokes: short bursts, with occasional pauses
      // after punctuation. All updates are batched in a single lightweight
      // timer; no HTML or displayed code is evaluated.
      const burst = Math.random();
      const amount = burst < 0.22 ? 3 : burst < 0.68 ? 2 : 1;
      stream.position = Math.min(stream.line.length, stream.position + amount);
      stream.active.content.textContent = stream.line.slice(0, stream.position);
      const last = stream.line.charAt(stream.position - 1);
      const slightPause = /[;{}:,]/.test(last) ? 14 : 0;
      stream.nextAt = now + stream.delay + Math.random() * 10 + slightPause;
      if (stream.position >= stream.line.length) stream.nextAt += 38;
    }
  }

  function stop() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    for (const stream of streams) {
      stream.animation?.cancel();
      stream.animation = null;
    }
  }

  function applyMotionPreference() {
    stop();
    backdrop.classList.toggle('code-paused', document.hidden || motionPreference.matches);
    if (motionPreference.matches) {
      for (const stream of streams) {
        stream.position = stream.line.length;
        stream.active.content.textContent = stream.line;
      }
      return;
    }
    if (document.hidden) return;
    const now = performance.now();
    streams.forEach((stream, index) => {
      stream.nextAt = now + index * 52 + 48;
    });
    timer = window.setInterval(tick, 16);
  }

  synchronizeLayout();
  window.addEventListener('resize', synchronizeLayout, { passive: true });
  document.addEventListener('visibilitychange', applyMotionPreference);
  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', applyMotionPreference);
  } else {
    motionPreference.addListener(applyMotionPreference);
  }
  applyMotionPreference();
})();
