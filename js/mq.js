/* Запасний канал: крихітний MQTT-клієнт поверх WebSocket (тільки те, що треба грі). */
(function (root) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const pkt = (type, body) => { const len = []; let n = body.length; do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; len.push(d); } while (n > 0); return new Uint8Array([type, ...len, ...body]); };
  root.MQ_URLS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
  root.MQ = function (url, h) {
    const me = { open: false, dead: false, url }; let ws, buf = new Uint8Array(0), ping = 0, pid = 1;
    const end = () => { if (me.dead) return; me.dead = true; me.open = false; clearInterval(ping); if (h.onClose) h.onClose(me); };
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { setTimeout(end, 0); return me; }
    ws.binaryType = 'arraybuffer';
    const raw = a => { if (ws.readyState === 1) { try { ws.send(a); } catch (e) {} } };
    ws.onopen = () => raw(pkt(0x10, [...str('MQTT'), 4, 2, 0, 30, ...str('lb' + Math.random().toString(36).slice(2, 12))]));
    ws.onmessage = e => {
      const inb = new Uint8Array(e.data), nb = new Uint8Array(buf.length + inb.length); nb.set(buf); nb.set(inb, buf.length); buf = nb;
      for (;;) {
        if (buf.length < 2) break;
        let i = 1, mul = 1, len = 0, full = false;
        while (i < buf.length && i < 5) { const d = buf[i++]; len += (d & 127) * mul; mul *= 128; if (!(d & 128)) { full = true; break; } }
        if (!full || buf.length < i + len) break;
        const type = buf[0] >> 4, body = buf.slice(i, i + len); buf = buf.slice(i + len);
        if (type === 2) { if (body[1] === 0) { me.open = true; ping = setInterval(() => raw(new Uint8Array([0xC0, 0])), 20000); if (h.onOpen) h.onOpen(me); } else { try { ws.close(); } catch (x) {} } }
        else if (type === 3) { const tl = body[0] << 8 | body[1]; if (h.onMsg) h.onMsg(dec.decode(body.subarray(2, 2 + tl)), dec.decode(body.subarray(2 + tl)), me); }
      }
    };
    ws.onclose = end; ws.onerror = end;
    me.sub = t => raw(pkt(0x82, [pid >> 8, pid++ & 255, ...str(t), 0]));
    me.pub = (t, s) => raw(pkt(0x30, [...str(t), ...enc.encode(s)]));
    me.close = () => { me.dead = true; me.open = false; clearInterval(ping); try { ws.close(); } catch (e) {} };
    return me;
  };
})(typeof window !== 'undefined' ? window : globalThis);
