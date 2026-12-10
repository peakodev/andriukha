/* Спільне для арени й пульта: хто є хто і чим кидається. */
window.ROOM_PREFIX = 'lenta-bij-';
window.CH_ORDER = ['a', 't', 'm', 'n', 'r', 'k', 's', 'y'];
window.CH = {
  a: { n: 'Андрій', acc: 'Андрія', f: 'face-andrii', wn: 'Торт', sn: 'Свічки', wp: 'cake', su: 'ring', dmg: 15, sp: 820, cd: .5, shirt: '#ffffff', pants: '#6b4a2b', look: 'party', tip: 'Кидається тортами. Супер — торти на всі боки.' },
  t: { n: 'Третяк', acc: 'Третяка', f: 'f-tretyak', wn: 'Портфель', sn: 'Сейф', wp: 'case', su: 'big', dmg: 21, sp: 760, cd: .7, shirt: '#22262e', pants: '#22262e', look: 'tie', tip: 'Бізнесмен. Хуярить портфелем, супер — сейф.' },
  m: { n: 'Міша', acc: 'Мішу', f: 'face-mykhailo', wn: 'Пиво', sn: 'Ригачка', wp: 'beer', su: 'stream', dmg: 15, sp: 840, cd: .5, shirt: '#FFD23F', pants: '#3d5a80', look: '', tip: 'Кидається шмурдяком. Супер — обригати всіх.' },
  n: { n: 'Назар Тамада', acc: 'Тамаду', f: 'face-nazar', wn: 'Мікрофон', sn: 'Тост!', wp: 'mic', su: 'nova', dmg: 15, sp: 860, cd: .5, shirt: '#D7261E', pants: '#1A0B05', look: 'bow', tip: 'Кидається мікрофоном. Супер — тост, від якого всі відлітають.' },
  r: { n: 'Роман', acc: 'Романа', f: 'face-roman', wn: 'Паяльник', sn: 'Замикання', wp: 'iron', su: 'zap', dmg: 13, sp: 880, cd: .5, shirt: '#3d8b5f', pants: '#4a4a4a', look: '', tip: 'Кидається паяльником — підпалює. Супер — коротке замикання.' },
  k: { n: 'Назар-2', acc: 'Назара-2', f: 'f-nazar2', wn: 'Окуляри', sn: 'Лазер', wp: 'glasses', su: 'beam', dmg: 11, sp: 780, cd: .6, shirt: '#7b5ea7', pants: '#3d5a80', look: '', tip: 'Окуляри-бумеранг: бʼють туди й назад. Супер — лазер з очей.' },
  s: { n: 'Славік', acc: 'Славіка', f: 'f-slavik', wn: 'Футболка', sn: 'Гардероб', wp: 'shirt', su: 'fan', dmg: 9, sp: 800, cd: .55, shirt: '#c9a26b', pants: '#444444', look: '', tip: 'Футболка зажовує ворога: той сліпне й не кидає. Супер — пʼять одразу.' },
  y: { n: 'Юра', acc: 'Юру', f: 'f-snowman', wn: 'Сніжка', sn: 'Лавина', wp: 'snow', su: 'big', dmg: 12, sp: 820, cd: .5, shirt: '#ffffff', pants: '#ffffff', look: 'snow', tip: 'Сніжки морозять. Супер — лавина.' }
};
