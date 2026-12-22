window.ADMIN = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CANDS = [[1, 'นางสาว ศิริญญา ฤทธิ์เดช'], [2, 'นาย พุทธพงษ์ สุบินดี'], [3, 'นางสาว กนกพร มะลี'], [4, 'นางสาว ขวัญฤทัย ทองดี'], [5, 'นาย ภาณุพงศ์ เข็มทอง'], [6, 'นาย เสรีภาพ สุภาพไพบูรณ์'], [7, 'นาย ปาณัสม์ วีระมโนกุล']];
  const PEOPLE = [
    { n: 'นาย แบร์มิน คิมสันต์', id: '2702890454479858', tel: '081 552 1043', mail: 'barmin.k@example.com' },
    { n: 'นางสาว อรพรรณ ศรีวงศ์', id: '2702890454471120', tel: '089 114 2290', mail: 'orapan.s@example.com' },
    { n: 'นาย ธนวัฒน์ ใจกล้า', id: '2702890454473381', tel: '062 778 4415', mail: 'thanawat.j@example.com' },
    { n: 'นาง สุดารัตน์ บุญมา', id: '2702890454475507', tel: '086 309 7718', mail: 'sudarat.b@example.com' },
    { n: 'นาย กิตติพัฒน์ แก้วใส', id: '2702890454476642', tel: '095 640 2281', mail: 'kittipat.k@example.com' },
    { n: 'นางสาว พิมพ์ชนก รุ่งเรือง', id: '2702890454478893', tel: '091 227 6034', mail: 'pimchanok.r@example.com' }];
  const TYPES = ['สาธารณะ', 'เฉพาะผู้ได้รับสิทธิ์', 'One Conference', 'One Conference และ เฉพาะผู้ได้รับสิทธิ์', 'เลือกตั้ง'];
  const FMTS = ['ลงคะแนนโดยเปิดเผย', 'ลงคะแนนลับ'];
  const T1 = 'การเลือกตั้งคณะกรรมการข้าราชการครูและบุคลากรทางการศึกษา';
  const ST = { draft: ['รอเปิดลงคะแนน', '#8A939E'], open: ['เปิดลงคะแนน', '#3FA66A'], closed: ['ปิดลงคะแนน', '#5B6B7F'], announced: ['ประกาศผลการลงคะแนน', '#E08A2E'] };
  const VOTES = [412, 538, 301, 276, 455, 189, 367];
  const el = (t, d, max, type, st, people, opt) => ({ t: t, d: d, max: max, type: type, fmt: 'ลงคะแนนลับ', st: st, people: people, opt: opt, link: 'https://spacevote.example/?topic-id=' + (Math.abs([...t].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)).toString(16) + '6b2a55305d6176f3841bd2d7').slice(0, 26) });

  const init = cfg => {
    const s = {
      page: 'create', sel: 0, modal: null, toast: '', confirm: null, q: '', star: false, day: 'ทุกวัน',
      sets: [{ n: 'ผู้สมัคร ก.ค.ศ. 2570 (7 คน)', c: CANDS.map(c => c[1]) }, { n: 'ผู้สมัคร ก.ค.ศ. 2570 ทดสอบ (3 คน)', c: CANDS.slice(0, 3).map(c => c[1]) }],
      elections: [
        el(T1, 'เลือกได้เพียง 3 ท่าน', 3, 'เลือกตั้ง', 'open', PEOPLE.slice(0, 4), 'ผู้สมัคร ก.ค.ศ. 2570 (7 คน)'),
        el(T1 + ' 2570', 'เลือกได้เพียง 5 ท่าน', 5, 'เลือกตั้ง', 'draft', PEOPLE.slice(0, 2), 'ผู้สมัคร ก.ค.ศ. 2570 (7 คน)'),
        el(T1 + ' 2570 (ทดสอบ)', 'เลือกได้เพียง 3 ท่าน', 3, 'เลือกตั้ง', 'announced', PEOPLE.slice(0, 5), 'ผู้สมัคร ก.ค.ศ. 2570 (7 คน)'),
        el('การลงคะแนนเลือกตั้งตำแหน่งคณะกรรมการบริหารสมาคมประสาทวิทยาแห่งประเทศไทย วาระปี พ.ศ. 2570 - 2572 (ทดสอบ)', 'เลือกได้เพียง 3 ท่าน', 3, 'เฉพาะผู้ได้รับสิทธิ์', 'closed', PEOPLE.slice(1, 4), 'ผู้สมัคร ก.ค.ศ. 2570 ทดสอบ (3 คน)')],
      f: { t: '', d: '', people: [], co: '', type: '', key: false, fmt: '', time: false, noself: false, opt: '', logo: false, foot: '', from: '2569-11-22T22:30', to: '2570-03-30T23:59' },
      m: { q: '', found: null, pick: [], nn: '', nc: '', ns: '', err: false, open: true, kind: 'บุคคล', tab: 0, osel: -1, oexp: -1, newset: '' }
    };
    Object.assign(s, cfg.s || {});
    Object.assign(s.f, cfg.f || {});
    if (cfg.modal) s.modal = cfg.modal;
    return s;
  };

  /* ---------- pieces ---------- */
  const IC = {
    info: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D8473A" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    up: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20h16M12 16V4M7 9l5-5 5 5"/></svg>',
    down: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20h16M12 4v12M7 11l5 5 5-5"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    qr: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v7M14 20h3"/></svg>',
    img: '<svg width="74" height="58" viewBox="0 0 74 58" fill="none" stroke="#111" stroke-width="3" aria-hidden="true"><rect x="2" y="2" width="70" height="54" rx="3"/><circle cx="30" cy="18" r="7"/><path d="M2 50l22-22 28 28M44 40l10-10 18 18"/></svg>',
    edit: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    bin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
    chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    chevd: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    warn: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E8A317" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5v.5"/></svg>',
    ppl: '<svg width="74" height="64" viewBox="0 0 74 64" aria-hidden="true"><circle cx="37" cy="14" r="12"/><circle cx="12" cy="22" r="8"/><circle cx="62" cy="22" r="8"/><path d="M18 64V46a19 19 0 0 1 38 0v18zM0 58V44a12 12 0 0 1 17-11 26 26 0 0 0-4 13v12zM74 58V44a12 12 0 0 0-17-11 26 26 0 0 1 4 13v12z"/></svg>',
    tel: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>',
    mail: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5h18v14H3zm2 2v.5l7 4.5 7-4.5V7l-7 4.5z"/></svg>',
    star: f => '<svg width="26" height="26" viewBox="0 0 24 24" fill="' + (f ? '#F2B01E' : 'none') + '" stroke="#F2B01E" stroke-width="2" aria-hidden="true"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z"/></svg>'
  };
  const tag = (txt, bg) => '<span style="display:inline-block;background:' + bg + ';color:#fff;border-radius:999px;padding:2px 10px;font-size:12px;line-height:1.6">' + esc(txt) + '</span>';
  const typeTag = ty => tag(ty, ty === 'เลือกตั้ง' ? '#808890' : '#D8473A');
  const btn = (txt, act, bg, fg, extra) => '<button type="button" data-a="' + act + '" style="min-height:40px;border:0;border-radius:6px;padding:0 18px;background:' + bg + ';color:' + fg + ';font:inherit;font-size:14px;cursor:pointer;' + (extra || '') + '">' + txt + '</button>';
  const sw = (on, act, t, label) => '<button type="button" role="switch" aria-checked="' + on + '" aria-label="' + label + '" data-a="' + act + '" style="width:44px;height:24px;border:0;border-radius:12px;padding:2px;background:' + (on ? t.P : '#B9BEC6') + ';cursor:pointer;display:flex;justify-content:' + (on ? 'flex-end' : 'flex-start') + '"><span style="width:20px;height:20px;border-radius:50%;background:#fff;display:block"></span></button>';
  const sel = (key, val, opts) => '<select data-k="' + key + '" style="width:100%;height:38px;border:1px solid #D9DDE3;border-radius:8px;background:#F6F7F9;padding:0 10px;font:inherit;font-size:14px"><option value="">กรุณาเลือก</option>' + opts.map(o => '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
  const inp = (key, val, ph, extra) => '<input data-k="' + key + '" value="' + esc(val) + '" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '" style="width:100%;height:36px;border:1px solid #D9DDE3;border-radius:6px;background:#fff;padding:0 10px;font:inherit;font-size:14px;' + (extra || '') + '">';
  const legend = txt => '<div style="display:flex;align-items:center;gap:14px;margin:26px 0 16px;font-size:15px;font-weight:600;color:#1F2937"><span style="width:100px;height:1px;background:#D9DDE3"></span>' + txt + '<span style="flex:1;height:1px;background:#D9DDE3"></span></div>';
  const person = (p, i, act, t) => '<div style="display:flex;align-items:center;gap:16px;background:#F6F7F9;border-radius:8px;padding:12px 16px"><div style="flex:1;font-size:14px;line-height:1.7"><div>' + (i + 1) + '. ' + esc(p.n) + ' <span style="color:#6B7280">(User ID: ' + esc(p.id) + ')</span></div><div style="display:flex;gap:28px;color:#374151"><span style="display:flex;align-items:center;gap:6px;color:#3FA66A">' + IC.tel + '<span style="color:#374151">' + esc(p.tel) + '</span></span><span style="display:flex;align-items:center;gap:6px;color:' + t.P + '">' + IC.mail + '<span style="color:#374151">' + esc(p.mail) + '</span></span></div></div>' + btn('ลบ', act + ':' + i, '#E5534B', '#fff', 'min-height:32px;font-size:13px') + '</div>';

  const header = (s, t) => {
    const nav = [['result', 'ผลการลงคะแนน'], ['create', 'สร้างรายการลงคะแนน'], ['manage', 'จัดการ']];
    return '<header style="display:flex;height:64px"><div style="width:320px;background:#fff;display:flex;align-items:center;gap:10px;padding-left:20px;box-shadow:0 2px 6px rgba(0,0,0,.08)"><svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#111" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke-dasharray="20 5"/><circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="6"/><path d="M24 24l12 5-5 2-2 5z" fill="#111"/></svg><b style="font-size:28px;letter-spacing:.5px;color:#111">SPACEVOTE</b></div>'
      + '<div style="flex:1;background:' + t.P + ';display:flex;align-items:center;padding:0 24px 0 28px;gap:6px;color:#fff">'
      + nav.map(([k, n]) => '<a href="#" data-a="nav:' + k + '" style="color:#fff;text-decoration:none;font-size:17px;padding:18px 12px 14px;border-bottom:3px solid ' + (s.page === k ? '#fff' : 'transparent') + '">' + n + (k === 'manage' ? ' <span aria-hidden="true">⌄</span>' : '') + '</a>').join('')
      + '<span style="flex:1"></span><span style="width:38px;height:38px;border-radius:50%;background:' + t.TINT + ';color:' + t.P + ';display:grid;place-items:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></span><span style="display:flex;flex-direction:column;line-height:1.25"><span style="font-size:15px">สมศรี ใจงาม</span><span style="font-size:12px;opacity:.85">Admin</span></span></div></header>';
  };

  const side = (s, t, search) => {
    const list = s.elections.map((e, i) => [e, i]).filter(([e]) => !search || !s.q || e.t.indexOf(s.q) >= 0);
    return '<aside style="width:320px;background:#fff;padding:18px 16px 24px;box-sizing:border-box;flex-shrink:0">'
      + (search ? '<div style="display:flex;gap:8px;margin-bottom:14px">' + inp('q', s.q, 'ค้นหาหัวข้อและรายละเอียด', 'height:38px') + btn('ค้นหา', 'search', t.P, '#fff', 'flex-shrink:0;width:96px') + '</div>' : '')
      + '<div style="display:flex;align-items:center;gap:10px;font-size:14px;color:' + t.P + ';margin:6px 0 12px"><span style="width:20px;height:1px;background:#E2E5EA"></span>รายการลงคะแนนทั้งหมด<span style="flex:1;height:1px;background:#E2E5EA"></span></div>'
      + list.map(([e, i]) => { const on = i === s.sel, st = ST[e.st];
        return '<button type="button" data-a="pick:' + i + '" style="display:block;width:100%;text-align:left;border:0;border-radius:10px;padding:12px 14px;margin-bottom:10px;cursor:pointer;font:inherit;background:' + (on ? t.P : '#F4F5F7') + ';color:' + (on ? '#fff' : t.P) + ';box-shadow:0 1px 4px rgba(0,0,0,.08)"><div style="display:flex;gap:8px;align-items:flex-start"><b style="flex:1;font-size:14px;line-height:1.45">' + esc(e.t) + '</b>' + (search ? '' : '<span style="flex-shrink:0;font-size:11px;border-radius:999px;padding:1px 10px;' + (on ? 'border:1px solid #fff' : 'background:' + t.P + ';color:#fff') + '">' + st[0] + '</span>') + '</div><div style="font-size:13px;margin:4px 0 6px;opacity:.85">' + esc(e.d) + '</div><div style="display:flex;gap:5px;flex-wrap:wrap">' + typeTag(e.type) + (search ? tag(st[0], st[1]) : '') + tag(e.fmt, '#6B7F99') + '</div></button>'; }).join('')
      + (list.length ? '' : '<p style="font-size:14px;color:#6B7280;text-align:center">ไม่พบรายการ</p>')
      + '<div style="display:flex;justify-content:center;gap:10px;font-size:14px;color:#374151;margin-top:8px"><span style="color:#B0B6BF">‹</span><span style="width:24px;height:24px;border-radius:6px;background:' + t.P + ';color:#fff;display:grid;place-items:center">1</span><span style="color:#B0B6BF">›</span></div></aside>';
  };

  /* ---------- create ---------- */
  const formBody = (s, t, f, edit) => {
    const ok = f.t && f.type && f.fmt && (f.type !== 'เลือกตั้ง' || f.opt);
    return '<div style="font-size:14px;font-weight:600;margin-bottom:8px">หัวข้อการลงคะแนน</div>' + inp('f.t', f.t, 'ระบุชื่อหัวข้อการลงคะแนน เช่น การเลือกตั้งคณะกรรมการ ก.ค.ศ. 2571', 'height:34px')
      + '<div data-count style="text-align:right;font-size:13px;color:#374151;margin-top:4px">' + f.t.length + '/250</div>'
      + '<div style="font-size:14px;font-weight:600;margin:6px 0 8px">' + (edit ? 'คำอธิบาย' : 'เพิ่มคำอธิบาย') + '</div><textarea data-k="f.d" aria-label="คำอธิบาย" placeholder="ระบุคำอธิบาย หรือรายละเอียดเกี่ยวกับหัวข้อการลงคะแนน (ไม่จำเป็นต้องระบุ)" style="width:100%;height:68px;border:1px solid #D9DDE3;border-radius:6px;padding:8px 10px;font:inherit;font-size:14px;resize:vertical">' + esc(f.d) + '</textarea>'
      + legend('ผู้เข้าร่วมการลงคะแนน')
      + '<div style="padding:0 ' + (edit ? 0 : 90) + 'px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span style="flex:1;color:#E5712E;font-size:13px;display:flex;align-items:center;gap:8px">' + (f.people.length ? '' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E5712E" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16v.5"/></svg>คุณสามารถเพิ่มผู้เข้าร่วมได้ในภายหลัง') + '</span>' + btn('เพิ่มผู้เข้าร่วมลงคะแนน (บุคคล)', 'addp:บุคคล', t.P, '#fff', 'width:220px;font-size:13px') + btn('เพิ่มผู้เข้าร่วมลงคะแนน (บริษัท)', 'addp:บริษัท', t.P, '#fff', 'width:220px;font-size:13px') + '</div>'
      + '<div style="background:#fff;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px">' + (f.people.length ? f.people.map((p, i) => person(p, i, 'rmp', t)).join('') : '<div style="background:#F4F5F7;border-radius:6px;padding:14px;text-align:center;color:#9CA3AF;font-size:13px">ยังไม่ได้เพิ่มผู้เข้าร่วมการลงคะแนน</div>') + '</div>'
      + '<div style="font-size:14px;margin:16px 0 8px">บริษัท</div>' + inp('f.co', f.co, '', 'height:40px;background:#F6F7F9') + '</div>'
      + legend('ตั้งค่าการลงคะแนน')
      + '<div style="display:flex;flex-wrap:wrap;gap:24px 0;padding-left:' + (edit ? 0 : 90) + 'px"><div style="flex:1 1 440px;display:grid;grid-template-columns:200px minmax(0,1fr);gap:16px 20px;align-items:center;padding-right:36px;border-right:1px solid #D9DDE3;min-height:230px;align-content:start">'
      + '<span style="display:flex;gap:5px;align-items:center;font-size:14px">ประเภทการเข้าร่วม ' + IC.info + '</span>' + sel('f.type', f.type, TYPES)
      + (f.type === 'เลือกตั้ง' ? '<span style="display:flex;gap:5px;align-items:center;font-size:14px">ใช้ Key เพื่อปิดการลงคะแนน ' + IC.info + '</span><span>' + sw(f.key, 'tg:key', t, 'ใช้ Key เพื่อปิดการลงคะแนน') + '</span>' : '')
      + '<span style="display:flex;gap:5px;align-items:center;font-size:14px">รูปแบบการลงคะแนน ' + IC.info + '</span>' + sel('f.fmt', f.fmt, FMTS)
      + '<span style="display:flex;gap:5px;align-items:center;font-size:14px">ตั้งช่วงเวลาเข้าลงคะแนน ' + IC.info + '</span><span>' + sw(f.time, 'tg:time', t, 'ตั้งช่วงเวลาเข้าลงคะแนน') + '</span>'
      + (f.time ? '<span style="font-size:13px;color:#6B7280">ช่วงเวลา</span><span style="display:flex;gap:8px;align-items:center"><input type="datetime-local" aria-label="เวลาเปิด" value="2026-11-22T22:30" style="flex:1;height:34px;border:1px solid #D9DDE3;border-radius:6px;font:inherit;font-size:13px;padding:0 6px">–<input type="datetime-local" aria-label="เวลาปิด" value="2027-03-30T23:59" style="flex:1;height:34px;border:1px solid #D9DDE3;border-radius:6px;font:inherit;font-size:13px;padding:0 6px"></span>' : '')
      + '<span style="display:flex;gap:5px;align-items:center;font-size:14px">ห้ามผู้สร้างลงคะแนน ' + IC.info + '</span><span>' + sw(f.noself, 'tg:noself', t, 'ห้ามผู้สร้างลงคะแนน') + '</span></div>'
      + '<div style="flex:1 1 440px;padding-left:40px">' + (f.type ? '<div style="display:grid;grid-template-columns:150px minmax(0,1fr) 130px;gap:18px 16px;align-items:center">'
        + '<span style="font-size:14px">ตัวเลือกลงคะแนน</span><input readonly value="' + esc(f.opt) + '" placeholder="กรุณาเลือก" aria-label="ตัวเลือกลงคะแนน" style="height:44px;border:1px solid #D9DDE3;border-radius:8px;padding:0 12px;font:inherit;font-size:14px;background:#fff">' + (f.opt ? btn('เลือก', 'optm', '#fff', t.P, 'border:1px solid ' + t.P + ';min-height:44px') : btn('เลือก', 'optm', t.P, '#fff', 'min-height:44px'))
        + '<span style="font-size:14px">โลโก้ตัวอย่าง</span><div><div style="height:110px;border:1px dashed #8A93A0;border-radius:4px;background:#EEF6FC;display:grid;place-items:center">' + (f.logo ? '<img src="assets/otepc.png" alt="โลโก้ที่อัปโหลด" style="height:92px">' : IC.img) + '</div><div style="font-size:11px;color:' + t.P + ';margin:4px 0 6px">*อัปโหลดรูปภาพขนาดไฟล์ไม่เกิน 1 MB</div>' + btn(IC.up + ' อัปโหลด', 'logo', t.P, '#fff', 'width:100%;display:flex;align-items:center;justify-content:center;gap:8px') + '</div>' + btn('ตัวอย่างหน้าเว็บ', 'soon', '#5CCB6A', '#fff')
        + '<span style="font-size:14px">ข้อความแสดงส่วนท้าย</span><textarea data-k="f.foot" aria-label="ข้อความแสดงส่วนท้าย" style="height:54px;border:1px solid #D9DDE3;border-radius:6px;padding:6px 10px;font:inherit;font-size:14px">' + esc(f.foot) + '</textarea>' + btn('ตัวอย่างหน้าเว็บ', 'soon', '#5CCB6A', '#fff')
        + (edit ? '<span style="font-size:13px;grid-column:1/-1;margin-top:6px">แชร์ลิงก์การลงคะแนนนี้กับผู้ที่คุณต้องการให้เข้าร่วมลงคะแนน</span><div style="grid-column:1/-1;display:flex;gap:10px">' + share(edit, t) + '</div>' : '')
        + '</div>' : '') + '</div></div>'
      + (edit ? '' : '</div><div style="border-top:1px solid #E5E7EB;margin-top:22px;padding-top:18px;display:flex;justify-content:center"><button type="button" data-a="create" data-create ' + (ok ? '' : 'disabled ') + 'style="width:300px;height:48px;border-radius:6px;font:inherit;font-size:15px;cursor:pointer;' + (ok ? 'background:' + t.P + ';color:#fff;border:0' : 'background:#F3F4F6;color:#9CA3AF;border:1px solid #E5E7EB') + '">สร้างการลงคะแนน</button></div>');
  };
  const share = (e, t) => '<div style="flex:1;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #E2E5EA;border-radius:8px;padding:6px 6px 6px 14px"><span style="flex:1;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(e.link) + '</span><button type="button" data-a="copy" aria-label="คัดลอกลิงก์" style="width:34px;height:34px;border-radius:50%;border:0;background:' + t.P + ';color:#fff;display:grid;place-items:center;cursor:pointer">' + IC.copy + '</button></div>' + btn(IC.qr + ' แชร์ด้วย QR Code', 'qr', t.D, '#fff', 'display:flex;align-items:center;gap:8px;flex-shrink:0');

  const create = (s, t) => '<main style="padding:0 40px 40px"><div style="display:flex;align-items:center;gap:14px;margin:10px 0"><span style="width:90px;height:1px;background:#E2E5EA"></span><span style="font-size:16px;color:' + t.P + '">สร้างการลงคะแนน</span><span style="flex:1;height:1px;background:#E2E5EA"></span></div><div style="background:#EBECEE;border-radius:12px;padding:24px 26px 26px">' + formBody(s, t, s.f, null) + '</main>';

  /* ---------- manage ---------- */
  const stepper = (n, t) => {
    const L = ['เปิดลงคะแนน', 'ปิดลงคะแนน', 'ประกาศผลการลงคะแนน'];
    return '<div style="display:flex;align-items:center;gap:12px;margin-bottom:22px">' + L.map((l, i) => (i ? '<span style="flex:1;height:1px;background:' + (i <= n ? '#1F2937' : '#D9DDE3') + '"></span>' : '') + '<span style="display:flex;align-items:center;gap:8px;font-size:15px;color:' + (i <= n ? '#1F2937' : '#6B7280') + '"><span style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:13px;' + (i < n ? 'border:1.5px solid ' + t.P + ';color:' + t.P : i === n ? 'background:' + t.P + ';color:#fff' : 'border:1.5px solid #C9CED6;color:#6B7280') + '">' + (i < n ? '✓' : i + 1) + '</span>' + l + '</span>').join('') + '</div>';
  };
  const manage = (s, t) => {
    const e = s.elections[s.sel];
    let body;
    if (!e) body = '<p style="text-align:center;color:#6B7280">ยังไม่มีรายการลงคะแนน</p>';
    else if (e.st === 'draft') {
      body = stepper(0, t) + legend('เปิดลงคะแนน') + '<div style="background:#EBECEE;border-radius:10px;padding:20px 22px">' + formBody(s, t, { t: e.t, d: e.d, people: e.people, co: '', type: e.type, key: false, fmt: e.fmt, time: false, noself: false, opt: e.opt, logo: false, foot: '' }, e) + '</div>'
        + '<div style="border-top:1px solid #E5E7EB;margin-top:18px;padding-top:16px;display:flex;justify-content:center;gap:10px;position:relative">' + btn('เปิดลงคะแนน', 'ask:open', t.P, '#fff', 'width:170px') + btn('บันทึกการแก้ไข', 'saved', '#4E8B3E', '#fff', 'width:150px') + btn('ลบ', 'ask:del', '#E5534B', '#fff', 'position:absolute;right:0;width:70px') + '</div>';
    } else {
      const n = e.st === 'open' ? 1 : 2;
      body = stepper(e.st === 'announced' ? 3 : n, t) + '<div style="background:#EBECEE;border-radius:12px;padding:28px 40px">'
        + '<div style="display:flex;gap:20px;align-items:flex-start"><div style="flex:1;display:grid;grid-template-columns:220px auto;gap:14px;font-size:15px"><b>ประเภทผู้เข้าร่วมการลงคะแนน :</b><span style="display:flex;align-items:center;gap:10px"><i style="width:14px;height:14px;border-radius:50%;background:#808890"></i>' + esc(e.type) + '</span><b>ประเภทการลงคะแนน :</b><span style="display:flex;align-items:center;gap:10px"><i style="width:14px;height:14px;border-radius:50%;background:#6B7F99"></i>' + esc(e.fmt) + '</span></div>' + btn('ผู้ต้องการเข้าร่วมลงคะแนน', 'soon', t.P, '#fff', 'min-height:44px') + '</div>'
        + '<div style="text-align:center;margin:18px 0 6px"><b style="font-size:18px">' + esc(e.t) + '</b><div style="color:#6B7280;font-size:15px">' + esc(e.d) + '</div></div>' + legend('รายละเอียดการลงคะแนน')
        + '<div style="text-align:center;color:' + t.P + ';fill:' + t.P + '">' + IC.ppl + '<div style="font-size:18px;font-weight:700;margin-top:8px">จำนวนผู้เข้าร่วมการลงคะแนนทั้งหมด: ' + e.people.length + '</div></div>'
        + '<div style="font-size:13px;margin:22px 0 8px">แชร์ลิงก์การลงคะแนนนี้กับผู้ที่คุณต้องการให้เข้าร่วมลงคะแนน:</div><div style="display:flex;gap:10px;max-width:780px">' + share(e, t) + '</div></div>'
        + '<div style="border-top:1px solid #E5E7EB;margin-top:22px;padding-top:18px;display:flex;justify-content:center">'
        + (e.st === 'open' ? btn('ปิดการลงคะแนน', 'ask:close', t.P, '#fff', 'width:300px;min-height:48px') : e.st === 'closed' ? btn('ประกาศผลการลงคะแนน', 'ask:announce', t.P, '#fff', 'width:300px;min-height:48px') : btn('ดูผลการลงคะแนน', 'nav:result', t.P, '#fff', 'width:300px;min-height:48px')) + '</div>';
    }
    return '<div style="display:flex;min-height:860px">' + side(s, t, false) + '<main style="flex:1;background:' + t.P + ';padding:16px 20px 40px"><div style="background:#fff;border-radius:14px;padding:24px 22px">' + body + '</div></main></div>';
  };

  /* ---------- results ---------- */
  const result = (s, t) => {
    const e = s.elections[s.sel];
    let body = '';
    if (e) {
      const has = e.st !== 'draft';
      const total = 1000, rows = e.opt.indexOf('ทดสอบ') >= 0 ? CANDS.slice(0, 3) : CANDS;
      body = '<div style="display:flex;gap:20px;align-items:flex-start"><b style="flex:1;font-size:20px;color:' + t.P + ';line-height:1.4;padding-top:8px">' + esc(e.t) + '</b><div style="width:470px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px">'
        + btn('สรุปผล<br>การลงคะแนน PDF', 'soon', '#3D86B4', '#fff', 'flex:1;min-height:52px;line-height:1.35') + btn('สรุปผล<br>การลงคะแนน Excel', 'soon', '#55A867', '#fff', 'flex:1;min-height:52px;line-height:1.35') + '<button type="button" data-a="star" aria-label="ติดดาว" aria-pressed="' + s.star + '" style="width:70px;border:0;border-radius:6px;background:#6B6F78;cursor:pointer;display:grid;place-items:center">' + IC.star(s.star) + '</button></div>'
        + '<span style="font-size:13px">เลือกข้อมูลตามวันที่</span><div style="display:flex;gap:8px">' + '<select data-k="day" aria-label="เลือกข้อมูลตามวันที่" style="width:160px;height:40px;border:1px solid #D9DDE3;border-radius:8px;font:inherit;font-size:14px;padding:0 8px">' + ['ทุกวัน', '22 พ.ย. 2569', '23 พ.ย. 2569', '24 พ.ย. 2569'].map(o => '<option' + (o === s.day ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>' + btn('ดาวน์โหลดรายชื่อ Excel', 'soon', '#3A8A5E', '#fff', 'flex:1') + '</div></div></div>'
        + '<div style="text-align:right;font-size:15px;font-weight:700;color:' + t.P + ';margin:16px 0 8px">จำนวนคนเข้าร่วม : ' + (has ? total.toLocaleString('th-TH') : 0) + '</div>'
        + '<table style="width:100%;border-collapse:collapse;font-size:15px"><thead><tr style="background:' + t.TINT + ';color:' + t.P + '">' + ['ลำดับ', 'รายชื่อ', 'หมายเลขประจำตัวผู้ลงสมัคร', 'คะแนน', 'เปอร์เซ็นต์'].map(h => '<th style="text-align:left;padding:14px 16px;font-weight:600">' + h + '</th>').join('') + '</tr></thead><tbody>'
        + (has ? rows.map(([n, nm], i) => [n, nm, VOTES[i]]).sort((a, b) => b[2] - a[2]).map(([n, nm, v], i) => '<tr style="background:#F6F7F9;border-bottom:1px solid #E7E9ED"><td style="padding:14px 16px">' + (i + 1) + '</td><td style="padding:14px 16px">' + esc(nm) + '</td><td style="padding:14px 16px">หมายเลข ' + n + '</td><td style="padding:14px 16px">' + v + '</td><td style="padding:14px 16px">' + (v / total * 100).toFixed(1) + ' %</td></tr>').join('')
          + '<tr style="background:#F6F7F9"><td></td><td style="padding:14px 16px">งดออกเสียง</td><td></td><td style="padding:14px 16px">23</td><td style="padding:14px 16px">2.3 %</td></tr>' : '<tr><td colspan="5" style="padding:30px;text-align:center;color:#6B7280">ยังไม่เปิดลงคะแนน</td></tr>')
        + '</tbody></table><p style="font-size:12px;color:#6B7280;margin:10px 0 0">คะแนนเป็นข้อมูลตัวอย่าง</p>';
    }
    return '<div style="display:flex;min-height:860px">' + side(s, t, true) + '<main style="flex:1;background:' + t.P + ';padding:24px 0 40px 16px"><div style="background:#fff;border-radius:14px 0 0 14px;padding:26px 24px">' + body + '</div></main></div>';
  };

  /* ---------- modals ---------- */
  const modalWrap = (inner, w, title, top) => '<div style="position:absolute;inset:0;background:rgba(0,0,0,.45);display:flex;justify-content:center;align-items:flex-start;padding-top:' + (top || 24) + 'px;z-index:20"><div role="dialog" aria-label="' + esc(title) + '" style="width:' + w + 'px;max-width:96%;background:#fff;border-radius:16px;overflow:hidden">' + inner + '</div></div>';
  const mHead = (title, t) => '<div style="background:#F3F4F7;padding:16px 20px;display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px;color:' + t.P + '">' + title + '</b><button type="button" data-a="mclose" aria-label="ปิด" style="width:36px;height:36px;border:0;background:transparent;font-size:20px;cursor:pointer;color:#4B5563">×</button></div>';
  const peopleModal = (s, t) => {
    const m = s.m;
    return modalWrap(mHead('เพิ่มผู้เข้าร่วมการลงคะแนน' + (m.kind === 'บริษัท' ? ' (บริษัท)' : ''), t) + '<div style="padding:18px 20px 22px">'
      + '<div style="background:' + t.P + ';border-radius:6px;padding:22px 40px;display:flex;gap:12px">' + inp('m.q', m.q, 'ระบุ ชื่อ-นามสกุล, อีเมล หรือ เบอร์โทรศัพท์', 'height:42px;border:0') + btn('⌕ ค้นหา', 'msearch', '#F3F4F6', '#6B7280', 'width:160px;min-height:42px') + '</div>'
      + (m.found ? '<div style="border:1px solid #E5E7EB;border-top:0;padding:10px 14px;display:flex;flex-direction:column;gap:6px">' + (m.found.length ? m.found.map(i => { const p = PEOPLE[i], got = m.pick.some(x => x.id === p.id); return '<div style="display:flex;align-items:center;gap:10px;font-size:14px"><span style="flex:1">' + esc(p.n) + ' <span style="color:#6B7280">· ' + esc(p.tel) + ' · ' + esc(p.mail) + '</span></span>' + (got ? '<span style="font-size:13px;color:#3FA66A">เลือกแล้ว</span>' : btn('เลือก', 'mpick:' + i, t.P, '#fff', 'min-height:30px;font-size:13px')) + '</div>'; }).join('') : '<span style="font-size:14px;color:#6B7280">ไม่พบรายชื่อ</span>') + '</div>' : '')
      + '<div style="background:#F3F4F7;padding:14px 16px;margin-top:0"><button type="button" data-a="mtoggle" aria-expanded="' + m.open + '" style="width:100%;display:flex;justify-content:space-between;align-items:center;border:0;border-bottom:1px solid #E2E5EA;background:transparent;padding:4px 0 10px;font:inherit;font-weight:700;font-size:15px;color:' + t.P + ';cursor:pointer">เพิ่มรายชื่อใหม่' + IC.chevd + '</button>'
      + (m.open ? '<div style="background:#fff;padding:14px;margin-top:10px;display:grid;grid-template-columns:1fr 1fr 180px;gap:8px">' + '<div>' + inp('m.nn', m.nn, 'ระบุ ชื่อ', 'border-color:' + t.P) + (m.err ? '<div style="color:#D8473A;font-size:13px;margin-top:4px">ⓘ กรุณากรอกชื่อ</div>' : '') + '</div>' + inp('m.nc', m.nc, 'ระบุ อีเมล หรือ เบอร์โทรศัพท์', 'border-color:' + t.P) + btn('⊕ เพิ่ม', 'madd', '#F3F4F6', '#1F2937', 'min-height:36px;border:1px solid #D9DDE3') + inp('m.ns', m.ns, 'กรอกจำนวนหุ้น (ไม่จำเป็นต้องกรอก)', 'border-color:' + t.P) + '</div>'
        + '<div style="display:flex;justify-content:flex-end;gap:10px;margin-top:12px">' + btn(IC.up + ' import Excel', 'soon', t.P, '#fff', 'display:flex;align-items:center;gap:6px') + btn(IC.down + ' Download Template Excel', 'soon', '#5DB46F', '#fff', 'display:flex;align-items:center;gap:6px') + '</div>' : '') + '</div>'
      + '<div style="background:#F3F4F7;padding:14px 16px;margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:15px;color:' + t.P + '">รายชื่อที่เลือก ' + m.pick.length + '</b>' + (m.pick.length ? btn('⊗ ล้างข้อมูล', 'mclear', '#E5534B', '#fff', 'min-height:34px') : '') + '</div><div style="background:#fff;padding:12px 14px;display:flex;flex-direction:column;gap:10px">'
      + (m.pick.length ? m.pick.map((p, i) => '<div style="display:flex;align-items:center;gap:12px;font-size:14px;line-height:1.7"><div style="flex:1">' + (i + 1) + '. ' + esc(p.n) + ' (User ID: ' + esc(p.id) + ')<div style="display:flex;align-items:center;gap:6px;color:' + t.P + '">' + IC.tel + '<span style="color:#1F2937">' + esc(p.tel) + '</span></div><div style="display:flex;align-items:center;gap:6px;color:' + t.P + '">' + IC.mail + '<span style="color:#1F2937">' + esc(p.mail) + '</span></div></div>' + btn('เอาออก', 'munpick:' + i, '#fff', '#E5534B', 'border:1px solid #E5534B') + '</div>').join('') : '<div style="text-align:center;color:#9CA3AF;font-size:13px;padding:6px">ไม่มีข้อมูล</div>') + '</div></div>'
      + '<div style="display:flex;justify-content:center;margin-top:18px">' + btn('บันทึก', 'msave', t.P, '#fff', 'width:240px;min-height:44px') + '</div></div>', 860, 'เพิ่มผู้เข้าร่วมการลงคะแนน');
  };
  const optModal = (s, t) => {
    const m = s.m;
    const tabs = ['รูปแบบตัวเลือก', 'เพิ่มรูปแบบตัวเลือก'].map((n, i) => '<button type="button" role="tab" aria-selected="' + (m.tab === i) + '" data-a="otab:' + i + '" style="border:0;border-radius:6px 6px 0 0;padding:12px 18px;font:inherit;font-size:15px;cursor:pointer;background:' + (m.tab === i ? '#fff' : '#ECEDF0') + ';color:' + (m.tab === i ? t.P : '#374151') + '">' + n + '</button>').join('');
    const list = s.sets.map((o, i) => '<div style="border:1px solid #E5E7EB;' + (i ? 'border-top:0;' : '') + 'background:' + (m.osel === i ? t.TINT : '#FAFAFA') + '"><div style="display:flex;align-items:center;gap:10px;padding:0 14px"><button type="button" data-a="opick:' + i + '" aria-pressed="' + (m.osel === i) + '" style="flex:1;text-align:left;border:0;background:transparent;padding:16px 0;font:inherit;font-size:15px;color:' + t.P + ';cursor:pointer;font-weight:' + (m.osel === i ? 700 : 400) + '">' + esc(o.n) + '</button><button type="button" data-a="soon" aria-label="แก้ไข" style="border:0;background:transparent;color:' + t.P + ';cursor:pointer;width:36px;height:36px">' + IC.edit + '</button><button type="button" data-a="odel:' + i + '" aria-label="ลบ" style="border:0;background:transparent;color:' + t.P + ';cursor:pointer;width:36px;height:36px">' + IC.bin + '</button><button type="button" data-a="oexp:' + i + '" aria-label="ดูรายชื่อ" aria-expanded="' + (m.oexp === i) + '" style="border:0;background:transparent;cursor:pointer;width:36px;height:36px;transform:rotate(' + (m.oexp === i ? 90 : 0) + 'deg)">' + IC.chev + '</button></div>' + (m.oexp === i ? '<ol style="margin:0;padding:0 14px 14px 40px;font-size:14px;line-height:1.8;color:#374151">' + o.c.map(c => '<li>' + esc(c) + '</li>').join('') + '</ol>' : '') + '</div>').join('');
    const add = '<div style="padding:10px 0;display:flex;flex-direction:column;gap:10px;max-width:640px"><span style="font-size:14px">ชื่อรูปแบบตัวเลือก</span>' + inp('m.newset', m.newset, 'เช่น ผู้สมัคร ก.ค.ศ. 2571') + '<span style="font-size:13px;color:#6B7280">ตัวเลือกจะใช้รายชื่อผู้สมัครทั้ง 7 คนเป็นค่าเริ่มต้น</span><div>' + btn('เพิ่มรูปแบบตัวเลือก', 'oadd', t.P, '#fff') + '</div></div>';
    return modalWrap(mHead('<span style="color:#1F2937;font-weight:500">เลือกรูปแบบตัวเลือก</span>', t) + '<div style="padding:24px 22px 26px"><div style="border-bottom:1px solid #E5E7EB;margin-bottom:14px;padding-top:30px;display:flex;gap:4px" role="tablist">' + tabs + '</div>'
      + (m.tab === 0 ? list + '<div style="display:flex;justify-content:flex-end;gap:8px;margin:14px 0 24px"><span style="width:32px;height:32px;border:1px solid #E5E7EB;border-radius:6px;display:grid;place-items:center;color:#B0B6BF">‹</span><span style="width:32px;height:32px;border-radius:6px;background:' + t.P + ';color:#fff;display:grid;place-items:center">1</span><span style="width:32px;height:32px;border:1px solid #E5E7EB;border-radius:6px;display:grid;place-items:center;color:#B0B6BF">›</span></div>' : add)
      + '<div style="display:flex;justify-content:flex-end;gap:14px">' + btn('ยกเลิก', 'mclose', '#fff', t.P, 'border:1px solid ' + t.P + ';width:120px;min-height:42px') + '<button type="button" data-a="ook" ' + (m.osel < 0 ? 'disabled ' : '') + 'style="width:120px;height:42px;border-radius:6px;font:inherit;font-size:14px;cursor:pointer;' + (m.osel < 0 ? 'background:#F3F4F6;color:#9CA3AF;border:1px solid #E5E7EB' : 'background:' + t.P + ';color:#fff;border:0') + '">ตกลง</button></div></div>', 1180, 'เลือกรูปแบบตัวเลือก', 18);
  };
  const qrModal = (s, t) => {
    let r = '', seed = 11;
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) { seed = (seed * 9301 + 49297) % 233280; const f = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16); if (!f && seed / 233280 < .47) r += 'M' + x * 8 + ' ' + y * 8 + 'h8v8h-8z'; }
    const fd = (x, y) => '<rect x="' + x + '" y="' + y + '" width="56" height="56" fill="#111"/><rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="40" height="40" fill="#fff"/><rect x="' + (x + 16) + '" y="' + (y + 16) + '" width="24" height="24" fill="#111"/>';
    const e = s.elections[s.sel];
    return modalWrap(mHead('แชร์ด้วย QR Code', t) + '<div style="padding:24px;display:flex;flex-direction:column;align-items:center;gap:14px"><svg role="img" aria-label="ตัวอย่างคิวอาร์โค้ด (ภาพประกอบ)" width="220" height="220" viewBox="0 0 200 200"><path d="' + r + '" fill="#111"/>' + fd(0, 0) + fd(136, 0) + fd(0, 136) + '</svg><span style="font-size:13px;color:#4B5563;word-break:break-all;text-align:center">' + esc(e ? e.link : '') + '</span>' + btn('ปิด', 'mclose', t.P, '#fff', 'width:160px') + '</div>', 420, 'แชร์ด้วย QR Code', 120);
  };
  const confirmBox = (s, t) => {
    const msg = { open: 'คุณแน่ใจที่จะเปิดลงคะแนนใช่หรือไม่?', close: 'คุณแน่ใจที่จะปิดการลงคะแนนใช่หรือไม่?', announce: 'คุณแน่ใจที่จะประกาศผลการลงคะแนนใช่หรือไม่?', del: 'คุณแน่ใจที่จะลบรายการลงคะแนนนี้ใช่หรือไม่?' }[s.confirm];
    const lab = { open: 'เปิดลงคะแนน', close: 'ปิดการลงคะแนน', announce: 'ประกาศผล', del: 'ลบ' }[s.confirm];
    return '<div style="position:absolute;inset:0;background:rgba(0,0,0,.45);display:flex;justify-content:center;align-items:flex-start;padding-top:70px;z-index:30"><div role="alertdialog" aria-label="' + msg + '" style="width:600px;background:#fff;border-radius:14px;padding:24px 24px 22px"><div style="display:flex;align-items:center;gap:14px;font-size:17px">' + IC.warn + msg + '</div><div style="display:flex;justify-content:flex-end;gap:10px;margin-top:22px">' + btn('ยกเลิก', 'nope', '#fff', '#1F2937', 'border:1px solid #D9DDE3') + btn(lab, 'yes', s.confirm === 'del' ? '#E5534B' : t.P, '#fff') + '</div></div></div>';
  };

  const render = (s, t) => {
    const page = s.page === 'create' ? create(s, t) : s.page === 'manage' ? manage(s, t) : result(s, t);
    return '<div style="font-family:' + t.font.replace(/"/g, '') + ';color:#1F2937;background:#fff;position:relative;min-height:900px">' + header(s, t) + page
      + (s.modal === 'people' ? peopleModal(s, t) : s.modal === 'opt' ? optModal(s, t) : s.modal === 'qr' ? qrModal(s, t) : '')
      + (s.confirm ? confirmBox(s, t) : '')
      + (s.toast ? '<div role="status" style="position:absolute;left:50%;bottom:40px;transform:translateX(-50%);background:rgba(17,24,39,.92);color:#fff;padding:12px 22px;border-radius:12px;font-size:15px;z-index:40;white-space:nowrap">' + esc(s.toast) + '</div>' : '') + '</div>';
  };

  /* ---------- behaviour ---------- */
  const setK = (s, k, v) => { const p = k.split('.'); if (p.length === 1) s[p[0]] = v; else s[p[0]][p[1]] = v; };
  const act = (s, a, say) => {
    const [cmd, arg] = a.split(':');
    const i = +arg, m = s.m, f = s.f;
    switch (cmd) {
      case 'nav': s.page = arg; s.modal = null; s.confirm = null; if (arg !== 'create' && !s.elections[s.sel]) s.sel = 0; return 'top';
      case 'pick': s.sel = i; return 'top';
      case 'search': return;
      case 'addp': s.modal = 'people'; m.kind = arg; m.pick = f.people.slice(); m.found = null; m.err = false; return;
      case 'rmp': f.people.splice(i, 1); return;
      case 'tg': f[arg] = !f[arg]; return;
      case 'optm': s.modal = 'opt'; m.tab = 0; m.osel = s.sets.findIndex(o => o.n === f.opt); m.oexp = -1; return;
      case 'logo': f.logo = true; say('อัปโหลดโลโก้แล้ว (ตัวอย่าง)'); return;
      case 'create': {
        if (!(f.t && f.type && f.fmt && (f.type !== 'เลือกตั้ง' || f.opt))) return;
        const e = el(f.t, f.d || 'เลือกได้เพียง 3 ท่าน', 3, f.type, 'draft', f.people.slice(), f.opt || '-');
        e.fmt = f.fmt; s.elections.unshift(e); s.sel = 0; s.page = 'manage';
        s.f = init({}).f; say('สร้างการลงคะแนนแล้ว'); return 'top';
      }
      case 'ask': s.confirm = arg; return;
      case 'nope': s.confirm = null; return;
      case 'yes': {
        const e = s.elections[s.sel], c = s.confirm; s.confirm = null;
        if (c === 'open') { e.st = 'open'; say('เปิดลงคะแนนแล้ว'); }
        if (c === 'close') { e.st = 'closed'; say('ปิดการลงคะแนนแล้ว'); }
        if (c === 'announce') { e.st = 'announced'; s.page = 'result'; say('ประกาศผลการลงคะแนนแล้ว'); return 'top'; }
        if (c === 'del') { s.elections.splice(s.sel, 1); s.sel = 0; say('ลบรายการแล้ว'); }
        return 'top';
      }
      case 'saved': say('บันทึกการแก้ไขแล้ว'); return;
      case 'copy': say('คัดลอกลิงก์แล้ว'); return;
      case 'qr': s.modal = 'qr'; return;
      case 'star': s.star = !s.star; return;
      case 'mclose': s.modal = null; return;
      case 'msearch': { const q = m.q.trim(); m.found = PEOPLE.map((p, j) => j).filter(j => !q || [PEOPLE[j].n, PEOPLE[j].tel, PEOPLE[j].mail].join(' ').indexOf(q) >= 0); return; }
      case 'mpick': if (!m.pick.some(x => x.id === PEOPLE[i].id)) m.pick.push(PEOPLE[i]); return;
      case 'munpick': m.pick.splice(i, 1); return;
      case 'mclear': m.pick = []; return;
      case 'mtoggle': m.open = !m.open; return;
      case 'madd': {
        if (!m.nn.trim()) { m.err = true; return; }
        m.pick.push({ n: m.nn.trim(), id: '27028904544' + String(10000 + m.pick.length * 137).slice(0, 5), tel: /@/.test(m.nc) ? '-' : (m.nc || '-'), mail: /@/.test(m.nc) ? m.nc : '-' });
        m.nn = ''; m.nc = ''; m.ns = ''; m.err = false; return;
      }
      case 'msave': f.people = m.pick.slice(); s.modal = null; say('บันทึกผู้เข้าร่วม ' + f.people.length + ' คน'); return;
      case 'otab': m.tab = i; return;
      case 'opick': m.osel = i; return;
      case 'oexp': m.oexp = m.oexp === i ? -1 : i; return;
      case 'odel': s.sets.splice(i, 1); if (m.osel === i) m.osel = -1; return;
      case 'oadd': if (!m.newset.trim()) return; s.sets.push({ n: m.newset.trim(), c: CANDS.map(c => c[1]) }); m.newset = ''; m.tab = 0; m.osel = s.sets.length - 1; return;
      case 'ook': if (m.osel >= 0) { f.opt = s.sets[m.osel].n; s.modal = null; } return;
      default: say('ฟังก์ชันนี้ยังไม่เปิดใช้ใน prototype');
    }
  };
  const onInput = (s, k, v, root, t) => {
    setK(s, k, v);
    if (k === 'f.t') {
      const c = root.querySelector('[data-count]'); if (c) c.textContent = v.length + '/250';
    }
    if (k.indexOf('f.') === 0) {
      const b = root.querySelector('[data-create]');
      if (b) { const f = s.f, ok = !!(f.t && f.type && f.fmt && (f.type !== 'เลือกตั้ง' || f.opt)); b.disabled = !ok; b.style.background = ok ? t.P : '#F3F4F6'; b.style.color = ok ? '#fff' : '#9CA3AF'; b.style.border = ok ? '0' : '1px solid #E5E7EB'; }
    }
  };
  return { init: init, render: render, act: act, onInput: onInput };
})();
