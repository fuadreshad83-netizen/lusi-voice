/* Lusi v0.12.0 — APP.JS (PART 1/4) */
'use strict';

const firebaseConfig = {
  apiKey: "AIzaSyBNlXzqHe4KyQiEk_UbgImWWjZ6WGp9G70",
  authDomain: "lusi-voice.firebaseapp.com",
  projectId: "lusi-voice",
  storageBucket: "lusi-voice.firebasestorage.app",
  messagingSenderId: "712400064717",
  appId: "1:712400064717:web:d9ec24f0ea4a246b8b9984",
  measurementId: "G-BXVPENR7GZ"
};

const APP_VERSION = '0.12.0';
const APK_VERSION = '1.1.0';
const APK_DOWNLOAD_URL = 'https://github.com/fuadreshad83-netizen/lusi-voice/releases/latest/download/Lusi.apk';
const GOOGLE_WEB_CLIENT_ID = '712400064717-ud0j1058hedtta14bhik5a6ukubfes2v.apps.googleusercontent.com';

const isNativeApk = () => !!(window.Capacitor || /LusiAPK/i.test(navigator.userAgent || ''));
const isAppShell = () => isNativeApk();

if (!isNativeApk()) {
  try { location.replace('/download.html' + location.search); } catch {}
}

const ADMIN_UID = 'BHNzOCZ3bEdyHGgtRPjtyHK28Td';
const ADMIN_EMAIL = 'fuadreshad83@gmail.com';
const CLOUDINARY_CLOUD = 'ticeqh1h';
const CLOUDINARY_PRESET = 'Lusi_Upload';
const AGORA_APP_ID = '22fc74a7f3274581b7658f78a8dbdd8f';
const AGORA_TOKEN_URL = '/api/token';
const SUPPORT_TG = 'https://t.me/maxvip78';
const SUPPORT_WA = 'https://wa.me/251977006155?s=t';

try {
  const qp = new URLSearchParams(location.search);
  const ref = (qp.get('ref') || qp.get('inv') || qp.get('invite') || '').replace(/\D/g, '');
  if (ref && Number(ref) >= 1) localStorage.setItem('lv_ref_code', ref);
  const deepRoom = qp.get('room') || '';
  if (deepRoom) localStorage.setItem('lv_deep_room', deepRoom);
} catch {}

function optImg(url, w = 240) {
  if (!url || typeof url !== 'string') return url || '';
  if (!url.includes('res.cloudinary.com/') || url.includes('/f_auto') || !url.includes('/image/upload/')) return url;
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto:eco,w_${w},c_limit/`);
}
function optVid(url, w = 480) {
  if (!url || typeof url !== 'string') return url || '';
  if (!url.includes('res.cloudinary.com/') || url.includes('/vc_auto') || !url.includes('/video/upload/')) return url || '';
  return url.replace('/video/upload/', `/video/upload/vc_auto,q_auto:eco,w_${w},c_limit/`);
}

const BINANCE_UID = '1189512161';
const USDT_TRC20 = 'TGAcfxEtssf8qRJt85xEf4o7BQbxMe85Bk';
const BINANCE_QR_URL = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796327616/pg8yjsj1aj1clocymvcz.png', 320);
const TELEGRAM_LOGO = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797078606/i7czh5zwyc10z37rnomn.png', 96);
const WHATSAPP_LOGO = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507858/f6iiiyq4p1jmtpd1brpq.png', 96);

const DIAMOND_ICON_URL = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797078606/imqjvg4jhlcv7lwyzinc.png', 96);
const GIFT_BTN_URL = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595347/eebnfzjn0wm3up2y5vih.png', 128);
const GAME_BTN_URL = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595365/efd1qswatksptyyt4qum.png', 128);
const MSG_BTN_URL = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595358/emqnxgbjtdlek8ecyudh.png', 128);
const ROOM_MIC_ICON_URL = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595399/bd5jnemmvtwy9fvtvvj6.png', 128);
const DMND_HTML = `<img class="dmnd-inline" src="${DIAMOND_ICON_URL}" alt="💎">`;

const SEAT_GOLD_ICON = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762110/kytzevmuobzth7dszgee.png', 128);
const SEAT_REG_ICON = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762110/uzragnowesnrdm7wfotp.png', 128);
const VIP_ME_ICON = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797778646/khbr0l3i1z4fttejqz86.png', 96);
const SVIP_CHAIR_IMG = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762105/cap8zxbfmwqnuines0y0.png', 128);
const GAMBLE_WIN_BADGE_IMG = optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797777908/snwmihwlmfm5hmifxywa.png', 320);

const ROLE_TAGS = {
  seller: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762110/k7ugibebfcxmr0sxzavh.png', 160),
  seniorSeller: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762109/dioevirafqy1teqgdixr.png', 160),
  agencyHigh: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762109/mg470i1yqkurum1yzklg.png', 160),
  agencyLow: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797775015/rnelts8daxxp5pbignsg.png', 160),
  admin: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762108/fgwpla5p2jj3zhwi7ynk.png', 160),
  highGiver: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762108/kzhfpkyghggr89k8e8lk.png', 160),
  premium: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797775680/e254pu6pcky1gmmk5ryn.png', 160)
};

const GLOBAL_RANK_FRAMES = [
  optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762107/z3ugqlosqn58ghiniixu.png', 220),
  optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762107/tmjmic5bdmzk9cnpqo8p.png', 200),
  optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762107/wnqolbjmemxvarvq6mc3.png', 200)
];
const ROOM_RANK_FRAMES = [
  optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762104/unnx8lzkpudihk9wylcq.png', 220),
  optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762107/bukhsdpscdw5kwn7t8xa.png', 200),
  optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762106/cl2xsqk86eleduinhoaq.png', 200)
];

const TOOL_ICONS = {
  setting: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595351/nbsnofi7szkjyc5bdngj.png', 96),
  share: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595351/hke4afi4z2vts8cylqhh.png', 96),
  music: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595350/evcqev2buz6knux2ztze.png', 96),
  sound: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595349/lh11qo4kqemmuwpysczz.png', 96)
};

const ASSETS_NEW = {
  hostLevelLogo: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797509718/ocaef6jasso6k1vz3a1v.png', 96),
  wealthLevelLogo: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797514575/kgfhrbqmf04se2cbvwuh.png', 96),
  hostCenterLogo: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507897/wwk6hyfe2qp4jhfhuh4x.png', 96),
  luckyGift: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507861/vnn9sezdga4svaisirmh.png', 160),
  turbineGift: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507862/mdixahmwoeo2spcmkuwa.png', 160),
  gambleSound: 'https://res.cloudinary.com/ticeqh1h/video/upload/v1797507891/pvvxrcr40mve5ux24mjr.mp4',
  taskImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507892/w547n6n3pis033qpxfza.jpg', 96),
  spinImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797509223/t3scpo3q8mdzhuah1bpq.jpg', 96),
  spinBg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797516315/x6fjoev02qrwu1h06k3b.jpg', 720),
  spinWheel: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797509220/dchutvibaro46h1ehia0.png', 540),
  spinPtr: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797509225/bro41ahtaiolcx8zflbo.png', 200),
  gcoinBg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797777330/itkae4giqak2du1ggfs0.jpg', 720),
  inviteBg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507864/z2sp7t5ehpsctmepst6g.jpg', 720),
  inviteBan: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507864/fc8litvg39h3rxcpn27h.jpg', 720),
  gameRankBan: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797509231/q2dkbtejuj1eejwljn57.jpg', 720),
  taskBan: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795213403/buarcqi67n9jna1pbimt.jpg', 720),
  viralAgencyBan: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795240172/fns7tlfio0d9czm5pb6g.jpg', 720),
  rankBg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762107/hsjmsg0bf4e0n1st0wbe.jpg', 720),
  roomGameRankBg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797540502/u5vxpacqtablcoyhh5tp.jpg', 720)
};

const PAY_LOGOS = {
  CBE: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320176/bzjnir4d33izhdpikagw.jpg', 96),
  TELEBIRR: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320175/taiheovbx72gxyduyo0d.jpg', 96),
  DASHEN: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320175/mu9kwks8tok17dc2ujdo.jpg', 96),
  COOP: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320174/f3uziw2lxdcwmevqducn.jpg', 96),
  ABYSSINIA: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320173/g16n57pt4k42oxb3acym.png', 96),
  EBIRR: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320173/vk27mkvhh5eygfv59hi4.png', 96),
  AWASH: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320173/x0wnki8hksqwezki0rwo.jpg', 96),
  BINANCE: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320173/iqezri4xmiujwerhbffj.jpg', 96),
  USDT: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320175/mtfvy3tjgtropohojk3t.png', 96),
  EPAY: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796320175/yn8hki23rxkps72a4gum.jpg', 96)
};

const PROFILE_ICONS = {
  recharge: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595367/kggi92wfvb9wstmfjtku.png', 96),
  store: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595382/reti6l2hh836wtqyzi4h.png', 96),
  invite: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595381/k1l1amkygmv33mydaapv.png', 96),
  spin: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595387/jdz002iotgg1gimsqwoo.png', 96),
  level: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595384/imighl9v8px0byuojxug.png', 96),
  task: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595383/qsky1e1xdcyfrrsx8j21.png', 96),
  agency: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595397/qqrxbassxbzcplkgtpho.png', 96),
  coinSeller: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797679546/hnqqwwzlbzz3ngh8ntbh.png', 96),
  support: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797595369/gxthl1hni1ix35eajknp.png', 96),
  setting: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797078598/owqclagqqbbwmhv8it4j.png', 96)
};

const GAME_SOUNDS = {
  'Garo Gems': 'https://res.cloudinary.com/ticeqh1h/video/upload/v1796289879/nknkr2yuktaofvf898dk.mp4',
  'Jungle Delight': 'https://res.cloudinary.com/ticeqh1h/video/upload/v1796289891/m4pikw5ofw0tiqgev42l.mp4',
  spin: 'https://res.cloudinary.com/ticeqh1h/video/upload/v1796289825/noqrdpfuwsy8nnhj1n0e.mp4'
};

const CAROUSEL_SLIDES = [
  { img: ASSETS_NEW.taskBan, action: 'task', alt: 'Task Event' },
  { img: ASSETS_NEW.viralAgencyBan, action: 'viralAgency', alt: 'Viral Agency Party' },
  { img: ASSETS_NEW.gameRankBan, action: 'spin', alt: 'Game Rank & Spin' },
  { img: ASSETS_NEW.inviteBan, action: 'invite', alt: 'Invitation' }
];

const VIP_TAG_IMAGES = {
  VIP1: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690825/lwxufangucjbbpmbm9ue.jpg', 96),
  VIP2: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690825/qywdaydoq2mdwx5musgf.jpg', 96),
  VIP3: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690825/rtxnjuwv04abdawrhsqq.jpg', 96),
  VIP4: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690826/aeqox3gg7sp4v92l9ktg.jpg', 96),
  VIP5: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690834/haoz2zzfejvcqwz1jzce.jpg', 96),
  VIP6: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690835/ybvsv98vfrc0417jantl.jpg', 96),
  VIP7: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690836/tl5sehw5z7zbjdkndqiq.jpg', 96)
};

const VIP_FRAME_IMAGES = {
  VIP1: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507892/vnewz3xenhkijhlg7ykc.png', 200),
  VIP2: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507889/z5esqkvn4vxc0srv5ept.png', 200),
  VIP3: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507889/sbwjniev7pez4bbspjob.png', 200),
  VIP4: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507892/qnyzkr47ifvpcxq5ecf1.png', 200),
  VIP5: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507889/f087ofxmyz0savuuuaw5.png', 200),
  VIP6: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507890/gictsebegm0ymiqy6dho.png', 200),
  VIP7: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507886/bkz2up4qhpctzuesizia.png', 200)
};

const GAMES = [
  { n: 'Garo Gems', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795423066/dknds5bgw6jzjjpb65ra.jpg', 320), loadImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690847/kjd9msg0t24nxwmcsaba.jpg', 540), bgImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795693941/ecylyqol9ixpv4appa0m.jpg', 540), tableImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690858/nmokdzjlshlzghl8iulw.jpg', 640) },
  { n: 'Jungle Delight', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795423069/uvxn3qi1dbgy83hhfvko.jpg', 320), loadImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690849/rvxkry9hz38jji4qnkeb.jpg', 540), bgImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795693940/i8rqcgphdqdzeyuxr1ix.jpg', 540), tableImg: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690854/v1rneymmigb0qbwfjini.jpg', 640) }
];

const JUNGLE_FRUITS = [
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423065/srrxr20kgen90lxwutwn.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423065/uwfldyyooaefe7r7ooau.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423064/rnmcdjogcsjapwlkazbt.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423061/vwhsfefkukasxfaw4hcz.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423058/vphukc0v00lksw1flokj.jpg'
].map(u => optImg(u, 120));

const GARO_SYMBOLS = [
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423056/ui6kw0fblhwd84yiykk3.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423056/o5ts0zkzerpvhpaequch.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423047/yqdhharjvdbr74dsnwkg.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423047/sfbki1qopqnks0009i7f.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423047/c8emlcggtmotkcbmtg2j.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/u8sop88nkr0q8c1qersb.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/w0weozilttwoty3nzlby.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/r1wsdg6izy0cdzu8fprc.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/oxoxn3dhs2f5st2joujz.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/cpfgm4lj4wneyhv0rzr8.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/fihuhmof9ngglcwljg4y.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423046/bdhwmczvlbxgy9mvmjhz.jpg',
  'https://res.cloudinary.com/ticeqh1h/image/upload/v1795423045/bkigwsq4at2anc262xvt.jpg'
].map(u => optImg(u, 120));

const STORE_ITEMS = [
  { id: 'fr_crown', cat: 'Frame', name: 'Crown', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507884/euhmvviuukjgluvai3jt.png', 200), p7: 20000, p15: 38000, p30: 70000 },
  { id: 'fr_famous', cat: 'Frame', name: 'Famous', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507883/ms4hnmv9yzm1elikdamz.png', 200), p7: 20000, p15: 38000, p30: 70000 },
  { id: 'fr_panda', cat: 'Frame', name: 'Panda Specs', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507882/vcsauwlt2coicxj1akv9.png', 200), p7: 28000, p15: 55000, p30: 105000 },
  { id: 'fr_beat', cat: 'Frame', name: 'Beat Bash', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507880/smakshhcgx8dz4h9gqxu.png', 200), p7: 28000, p15: 55000, p30: 105000 },
  { id: 'fr_crystal', cat: 'Frame', name: 'Crystal Petal', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507870/mzrwvvi9kpjyhunllv6e.png', 200), p7: 28000, p15: 55000, p30: 105000 },
  { id: 'fr_angel', cat: 'Frame', name: 'Angel Wings', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507880/wxcivsnvyrz66preilco.png', 200), p7: 28000, p15: 55000, p30: 105000 },
  { id: 'fr_fortune', cat: 'Frame', name: 'Star of Fortune', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507866/lxs7guqq0f1myeuptetx.png', 200), p7: 35000, p15: 70000, p30: 130000 },
  { id: 'fr_lucky', cat: 'Frame', name: 'Lucky Bless', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507866/fezgmgym3fhvjbxf9k4z.png', 200), p7: 35000, p15: 70000, p30: 130000 },
  { id: 'fr_metro', cat: 'Frame', name: 'Metropolis Lord', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507869/czwlvkpocaw3shh1gs31.png', 200), p7: 28000, p15: 55000, p30: 105000 },
  { id: 'fr_celestial', cat: 'Frame', name: 'Celestial Blue', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507868/jgbbikvx2vnjm9qum70y.png', 200), p7: 32000, p15: 62000, p30: 120000 },
  { id: 'fr_n1', cat: 'Frame', name: 'Golden Crest', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762134/uol01vmtfmtjpdznvc3n.png', 200), p7: 30000, p15: 58000, p30: 110000 },
  { id: 'fr_n2', cat: 'Frame', name: 'Royal Halo', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762130/lbrn0w4hnagnolhrxxfq.png', 200), p7: 30000, p15: 58000, p30: 110000 },
  { id: 'fr_n3', cat: 'Frame', name: 'Emerald Flame', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762131/m9k7gvf773ofqopukcjz.png', 200), p7: 32000, p15: 62000, p30: 118000 },
  { id: 'fr_n4', cat: 'Frame', name: 'Ruby Crown', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762129/jc2jxehcnb3mkr6u6q2r.png', 200), p7: 32000, p15: 62000, p30: 118000 },
  { id: 'fr_n5', cat: 'Frame', name: 'Starlight Orbit', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762126/yfmq52dpr4auhg5hyncm.png', 200), p7: 35000, p15: 68000, p30: 125000 },
  { id: 'fr_n6', cat: 'Frame', name: 'Mystic Aura', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762124/cqalj8phwh4uvf49alom.png', 200), p7: 35000, p15: 68000, p30: 125000 },
  { id: 'fr_n7', cat: 'Frame', name: 'Cyber Ring', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762125/em6kmyvjpn7iaifhqayb.png', 200), p7: 35000, p15: 68000, p30: 125000 },
  { id: 'fr_n8', cat: 'Frame', name: 'Dragon Seal', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762130/j5zexecwb3sylnvob3dh.png', 200), p7: 38000, p15: 72000, p30: 135000 },
  { id: 'fr_n9', cat: 'Frame', name: 'Sunburst Glow', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762127/yrgzzlfmpmyb4q7drnav.png', 200), p7: 38000, p15: 72000, p30: 135000 },
  { id: 'fr_n10', cat: 'Frame', name: 'Diamond Sovereign', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762130/toblkar1gvtldmyaeioa.png', 200), p7: 42000, p15: 80000, p30: 150000 },
  { id: 'fr_n11', cat: 'Frame', name: 'Celestial Wing', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762127/sfubsgvedb4jlpuixtks.png', 200), p7: 45000, p15: 85000, p30: 160000 },
  { id: 'bg_n1', cat: 'Theme', name: 'Royal Gold Hall', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282771/nojognczjzionsae0ddi.jpg', 640), p7: 5000, p15: 9000, p30: 15000 },
  { id: 'bg_n2', cat: 'Theme', name: 'Velvet Starlight', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282771/clmr1b36gsimkt7nbzvh.jpg', 640), p7: 5000, p15: 9000, p30: 15000 },
  { id: 'bg_n3', cat: 'Theme', name: 'Neon Horizon', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282771/mvaiazlmzghpbch4qlxv.jpg', 640), p7: 5000, p15: 9000, p30: 15000 },
  { id: 'bg_n4', cat: 'Theme', name: 'Imperial Lounge', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282771/rqqk10one5rlmxmbpi0k.jpg', 640), p7: 4200, p15: 8000, p30: 14000 },
  { id: 'bg_n5', cat: 'Theme', name: 'Aurora Palace', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282771/hguu4fhreqq7fs6ynbhk.jpg', 640), p7: 4200, p15: 8000, p30: 14000 },
  { id: 'bg_n6', cat: 'Theme', name: 'Midnight Majesty', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282771/zhbbpoq9fsvixduct1gt.jpg', 640), p7: 4200, p15: 8000, p30: 14000 },
  { id: 'bg_t1', cat: 'Theme', name: 'DreamyNest', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762154/urmzshvcmjdieavy5rpk.jpg', 640), p7: 5000, p15: 9500, p30: 17000 },
  { id: 'bg_t2', cat: 'Theme', name: 'MoonKitten', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762153/yj9dj7qoixq6xikgsjne.jpg', 640), p7: 5000, p15: 9500, p30: 17000 },
  { id: 'bg_t3', cat: 'Theme', name: 'SkyRideKitten', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762152/ahh0wt8oyh0wmsnj6twe.jpg', 640), p7: 5000, p15: 9500, p30: 17000 },
  { id: 'bg_t4', cat: 'Theme', name: 'Ocean World', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762150/idrrsnkzhdecovcxmqsd.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t5', cat: 'Theme', name: 'Red Rose', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762146/izykuadqmzhh1wvmpidt.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t6', cat: 'Theme', name: 'Bar Lounge', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762146/ucjqbbuaa62pobtey8rr.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t7', cat: 'Theme', name: 'Gramophone', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762146/s4hpfa7cbya5j7knucea.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t8', cat: 'Theme', name: 'Purple Love', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762146/rldykohgpbckbc7mi36f.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t9', cat: 'Theme', name: 'Emerald Realm', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762146/vr5eae7zdwdzrgratitx.jpg', 640), p7: 3500, p15: 6500, p30: 12000 },
  { id: 'bg_t10', cat: 'Theme', name: 'Golden Vortex', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762146/u48nin82viuc5rz0nrpd.jpg', 640), p7: 2800, p15: 5500, p30: 10000 },
  { id: 'bg_t11', cat: 'Theme', name: 'Blue Waterfall', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762144/klxs6kod2toock8r48bb.jpg', 640), p7: 3500, p15: 6500, p30: 12000 },
  { id: 'bg_t12', cat: 'Theme', name: 'Starry Haven', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762144/arxxak7v6bv08j4vjqkh.jpg', 640), p7: 3500, p15: 6500, p30: 12000 },
  { id: 'bg_t13', cat: 'Theme', name: 'Crimson Night', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762134/i1sjnzvghbtuuieucpg2.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t14', cat: 'Theme', name: 'Galaxy Stage', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762134/kiygiykhou9d6mjx0g3q.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t15', cat: 'Theme', name: 'Amber Sunset', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762134/k2fpt9jwbpdlg4mcax68.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t16', cat: 'Theme', name: 'Crystal Aurora', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762134/qiytf8qcomcnjouhyfxa.jpg', 640), p7: 4200, p15: 8000, p30: 14500 },
  { id: 'bg_t17', cat: 'Theme', name: 'Neon Garden', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762121/k9an12cjdzrtts8xk7b7.jpg', 640), p7: 5000, p15: 9500, p30: 17000 },
  { id: 'bg_t18', cat: 'Theme', name: 'Royal Pavilion', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762121/zebdvxokhl4vmfrcbjbx.jpg', 640), p7: 5000, p15: 9500, p30: 17000 },
  { id: 'bg_t19', cat: 'Theme', name: 'Paradise Terrace', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762110/ojtjc93fobtmqbshwdl4.jpg', 640), p7: 5000, p15: 9500, p30: 17000 },
  { id: 'rf_1', cat: 'Room Frame', name: 'Ocean World', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762145/auhlxczwmw7fveoh8x25.png', 320), p7: 4000, p15: 7500, p30: 14000 },
  { id: 'rf_2', cat: 'Room Frame', name: 'Red Rose', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762140/hqm3j0m1errbmoh5atne.png', 320), p7: 4000, p15: 7500, p30: 14000 },
  { id: 'rf_3', cat: 'Room Frame', name: 'Bar Glow', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762136/ikmjpx1bacxqs3a08mdg.png', 320), p7: 4000, p15: 7500, p30: 14000 },
  { id: 'rf_4', cat: 'Room Frame', name: 'Gramophone', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762136/uuxcuxvd829ayvxk3aef.png', 320), p7: 4000, p15: 7500, p30: 14000 },
  { id: 'rf_5', cat: 'Room Frame', name: 'Purple Lover', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762135/aupkrgsk47zfj1jf0nhi.png', 320), p7: 4000, p15: 7500, p30: 14000 },
  { id: 'rf_6', cat: 'Room Frame', name: 'Emerald Realm', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762135/zrlt5kl7kgjp402xiaen.png', 320), p7: 4000, p15: 7500, p30: 14000 },
  { id: 'cb_1', cat: 'ChatBubble', name: 'Fun Faces', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762133/emwrstezwxga4jd7lynk.png', 240), p7: 10000, p15: 19000, p30: 35000 },
  { id: 'cb_2', cat: 'ChatBubble', name: 'Pink Affection', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762133/ak79pzp5ugjesrwecowx.png', 240), p7: 10000, p15: 19000, p30: 35000 },
  { id: 'cb_3', cat: 'ChatBubble', name: 'Gemstone Glory', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762133/kvzorhh4tql2ip0ntmxb.png', 240), p7: 14000, p15: 26000, p30: 48000 },
  { id: 'cb_4', cat: 'ChatBubble', name: 'Pumpkin Phantom', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762133/hbrl83npugm6dmpqagpm.png', 240), p7: 10000, p15: 19000, p30: 35000 },
  { id: 'cb_5', cat: 'ChatBubble', name: 'Radiant Gold', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762132/dd7ljnwt117aixt2urpp.png', 240), p7: 12000, p15: 22000, p30: 42000 },
  { id: 'cb_6', cat: 'ChatBubble', name: 'Sunny Cactus', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797762131/cd7e10croatsniaydd5w.png', 240), p7: 10000, p15: 19000, p30: 35000 },
  { id: 'ent_1', cat: 'Entry', name: 'Phantom Ride', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282841/d0rur8yeepn62oyxew0a.jpg', 240), video: optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796283436/cppxosuehmhx6enpwiky.mp4', 480), p7: 30000, p15: 60000, p30: 120000 },
  { id: 'ent_2', cat: 'Entry', name: 'Royal Beast', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282795/gyb6eldmahbafp158ajn.jpg', 240), video: optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796283436/y2qeuafvvzer3m5ltm8f.mp4', 480), p7: 30000, p15: 60000, p30: 120000 },
  { id: 'ent_3', cat: 'Entry', name: 'Celestial Arrival', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282797/tfikq8pqux3pwdwneavw.jpg', 240), video: optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796283436/rzxlhzsafytxhjgzir43.mp4', 480), p7: 30000, p15: 60000, p30: 120000 },
  { id: 'sid_1133', cat: 'Special ID', name: '1133', val: 1133, img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796285422/q0ff8txljjdtkikl0cwu.jpg', 200), p7: 800000, p15: 800000, p30: 800000, sidStyle: { bg: 'linear-gradient(90deg,#06b6d4,#2563eb)', bd: '#67e8f9', sh: 'rgba(6,182,212,.45)', isGold: false } },
  { id: 'sid_1188', cat: 'Special ID', name: '1188', val: 1188, img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796285422/hr8boqwvrmgkhrkwksqq.jpg', 200), p7: 800000, p15: 800000, p30: 800000, sidStyle: { bg: 'linear-gradient(90deg,#a855f7,#ec4899)', bd: '#f0abfc', sh: 'rgba(168,85,247,.45)', isGold: false } },
  { id: 'sid_5566', cat: 'Special ID', name: '5566', val: 5566, img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796285422/xsohnfsvwyhm4ejed34d.jpg', 200), p7: 800000, p15: 800000, p30: 800000, sidStyle: { bg: 'linear-gradient(90deg,#ef4444,#b91c1c)', bd: '#fca5a5', sh: 'rgba(239,68,68,.45)', isGold: false } },
  { id: 'sid_2211', cat: 'Special ID', name: '2211', val: 2211, img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796285422/cwuxuctj2trbwcx1pqas.jpg', 200), p7: 800000, p15: 800000, p30: 800000, sidStyle: { bg: 'linear-gradient(90deg,#10b981,#047857)', bd: '#6ee7b7', sh: 'rgba(16,185,129,.45)', isGold: false } },
  { id: 'sid_3333', cat: 'Special ID', name: '3333', val: 3333, img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796285422/aqqkbp3eahwuvp26xqqj.jpg', 200), p7: 1200000, p15: 1200000, p30: 1200000, sidStyle: { bg: 'linear-gradient(90deg,#fde047,#f59e0b)', bd: '#fef08a', sh: 'rgba(250,204,21,.6)', isGold: true } }
];

const COIN_PACKAGES = [['1k', '25 ETB'], ['2k', '50 ETB'], ['5k', '100 ETB'], ['10k', '200 ETB'], ['20k', '400 ETB'], ['30k', '600 ETB'], ['50k', '1,000 ETB'], ['100k', '2,000 ETB']];

const VIP_LEVELS = [
  { lv: 'Trial', price: 9900, daily: 1500, days: 3, privs: 10 },
  { lv: 'VIP1', price: 51000, daily: 2000, days: 30, privs: 11, frameImg: VIP_FRAME_IMAGES.VIP1 },
  { lv: 'VIP2', price: 96000, daily: 3500, days: 30, privs: 12, frameImg: VIP_FRAME_IMAGES.VIP2 },
  { lv: 'VIP3', price: 240000, daily: 8500, days: 30, privs: 16, frameImg: VIP_FRAME_IMAGES.VIP3 },
  { lv: 'VIP4', price: 750000, daily: 26000, days: 30, privs: 18, frameImg: VIP_FRAME_IMAGES.VIP4 },
  { lv: 'VIP5', price: 2400000, daily: 83000, days: 30, privs: 19, frameImg: VIP_FRAME_IMAGES.VIP5 },
  { lv: 'VIP6', price: 5400000, daily: 185000, days: 30, privs: 19, frameImg: VIP_FRAME_IMAGES.VIP6 },
  { lv: 'VIP7', price: 9800000, daily: 350000, days: 30, privs: 19, frameImg: VIP_FRAME_IMAGES.VIP7 }
];
const VIP_PRIV_ICONS = [['🪙', 'Daily Coins'], ['💬', 'Room Bullet'], ['👮', 'More Admin'], ['👋', 'Greeting Limit'], ['➕', 'Following+'], ['🏅', 'VIP Badge'], ['🟢', 'Online User'], ['👑', 'Entry Tag'], ['✨', 'Entrance FX'], ['🫧', 'Chat Bubble'], ['🪽', 'Profile Wings'], ['🪪', 'Profile Card'], ['🖼️', 'Profile Frame'], ['🛡️', 'Anti-Kick'], ['🎭', 'Mystery Man'], ['🎧', 'Support'], ['🌍', 'Global Tag'], ['📢', 'Global Bullet'], ['🎁', 'VIP Gift']];
const BADGE_LIST = [
  { id: 'rising', ico: '🌟', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690840/vrcvoq6syd665bqyaub7.jpg', 120), name: 'Rising Star' },
  { id: 'star_host', ico: '🎙️', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690843/fgzv9uiic0fpgyj1pas2.jpg', 120), name: 'Star Host' },
  { id: 'bronze_ag', ico: '🥉', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690845/xt906cqnrzhzfvnsv8el.jpg', 120), name: 'Bronze Agent' },
  { id: 'silver_ag', ico: '🥈', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690846/pvgeostkn8oyzgax4sr2.jpg', 120), name: 'Silver Agent' },
  { id: 'gold_ag', ico: '🥇', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1795690847/xylaeqjum7mykoivx8ne.jpg', 120), name: 'Gold Agent' },
  { id: 'pk', ico: '⚔️', name: 'PK Conqueror' }, { id: 'cp', ico: '💖', name: 'CP Love' }, { id: 'gvip', ico: '🎰', name: 'G-VIP' }, { id: 'wc26', ico: '⚽', name: 'WorldCup 2026' }
];
const SEAT_4D_EMOJIS = ['😂', '😭', '😍', '😘', '😁', '🤣', '😡', '☺️', '😋', '🥳', '😎', '🤪', '😜', '🥸', '🤩', '🥰', '🥺', '🤯', '🤫', '🫠', '😈', '🤠'];
const AGENCY_TIERS = [{ lv: 'S', req: 150000000, rate: 20 }, { lv: 'A', req: 50000000, rate: 16 }, { lv: 'B', req: 10000000, rate: 12 }, { lv: 'C', req: 2000000, rate: 8 }, { lv: 'D', req: 0, rate: 4 }];

const I18N = {
  en: { tagline: 'Share your moments with the world', sign_google: 'Sign in with Google', sign_mail: 'Sign in with Mail', login_id: 'Log in with ID', terms_note: 'By continuing you agree to our', follow: 'Follow', party: 'Party', ranking: 'Ranking', events_center: 'Events Center', moment: 'Moment', topic: 'Topic', more: 'More ›', games: 'Games', chest: 'Chest', store: 'Store', message: 'Message', all: 'All', unread: 'Unread', nav_home: 'Room', nav_moment: 'Moment', nav_game: 'Game', nav_inbox: 'Message', nav_me: 'Me', setting: 'Setting', acc_mgr: 'Account Manager', msg_set: 'Message Settings', lang_set: 'Language Setting', net_line: 'Network Line', priv_set: 'Privilege settings', blocked_users: 'Blocked Users', clear_cache: 'Clear Cache', about_us: 'About Us', del_acc: 'Delete Account', sign_out: 'Sign Out', acc_set: 'Account Settings', diamonds: 'Diamonds', diamond_bal: 'Diamond Balance', details: 'Details', cash_out: 'Cash out', exchange: 'Exchange', transfer: 'Transfer', cur_type: 'Currency Type', pay_method: 'Payment Method', withdraw: 'Withdraw', task_center: 'Task Center', recharge: 'Recharge', invitation: 'Invitation', backpack: 'Backpack', level: 'Level', task: 'Task', agency: 'Agency', coin_seller: 'Coin Seller', support: 'Support', coins: 'Coins', followers: 'Followed', following: 'Following', friends: 'Friends', no_rooms: 'No rooms yet — Tap 🎙 to open a party!', no_follow_rooms: 'No rooms from people you follow', say_hello: 'Say Hello', refresh_ok: 'Refresh Success' },
  am: { tagline: 'ጊዜዎን ከዓለም ጋር ያጋሩ', sign_google: 'በGoogle ይግቡ', sign_mail: 'በMail ይግቡ', login_id: 'በID ይግቡ', terms_note: 'በመቀጠልዎ ተስማምተዋል', follow: 'የምከተላቸው', party: 'ፓርቲ', ranking: 'ደረጃ', events_center: 'የክስተት ማዕከል', moment: 'ሞመንት', topic: 'ርዕስ', more: 'ተጨማሪ ›', games: 'ጌሞች', chest: 'ሳጥን', store: 'መደብር', message: 'መልዕክት', all: 'ሁሉም', unread: 'ያልተነበቡ', nav_home: 'ሩም', nav_moment: 'ሞመንት', nav_game: 'ጌም', nav_inbox: 'መልዕክት', nav_me: 'እኔ', setting: 'ቅንብር', acc_mgr: 'የአካውንት ቅንብር', msg_set: 'የመልዕክት ቅንብር', lang_set: 'የቋንቋ ቅንብር', net_line: 'የኔትወርክ መስመር', priv_set: 'የልዩነት ቅንብር', blocked_users: 'የታገዱ ሰዎች', clear_cache: 'ካሽ አጽዳ', about_us: 'ስለ እኛ', del_acc: 'አካውንት ሰርዝ', sign_out: 'ውጣ', acc_set: 'የአካውንት ቅንብሮች', diamonds: 'ዳይመንድ', diamond_bal: 'የዳይመንድ ቀሪ ሂሳብ', details: 'ዝርዝር', cash_out: 'ወጪ አድርግ', exchange: 'ቀይር', transfer: 'ላክ', cur_type: 'የገንዘብ አይነት', pay_method: 'የክፍያ ዘዴ', withdraw: 'አውጣ', task_center: 'የታስክ ማዕከል', recharge: 'ኮይን ግዛ', invitation: 'ግብዣ', backpack: 'ቦርሳ', level: 'ደረጃ', task: 'ታስክ', agency: 'ኤጀንሲ', coin_seller: 'ኮይን ሻጭ', support: 'ድጋፍ', coins: 'ኮይን', followers: 'ተከታዮች', following: 'የምከተላቸው', friends: 'ጓደኞች', no_rooms: 'ምንም ፓርቲ የለም — 🎙 በመንካት ፓርቲ ይክፈቱ!', no_follow_rooms: 'የሚከተሏቸው ሰዎች ክፍል የለም', say_hello: 'ሰላም በሉ', refresh_ok: 'በተሳካ ሁኔታ ታድሷል' },
  ar: { tagline: 'شارك لحظاتك مع العالم', sign_google: 'تسجيل الدخول بـ Google', sign_mail: 'الدخول بالبريد', login_id: 'الدخول بالمعرف', terms_note: 'بالمتابعة أنت توافق على', follow: 'متابعة', party: 'غرف', ranking: 'الترتيب', events_center: 'مركز الفعاليات', moment: 'لحظات', topic: 'مواضيع', more: 'المزيد ›', games: 'ألعاب', chest: 'صندوق', store: 'المتجر', message: 'الرسائل', all: 'الكل', unread: 'غير مقروء', nav_home: 'الغرف', nav_moment: 'لحظات', nav_game: 'ألعاب', nav_inbox: 'الرسائل', nav_me: 'حسابي', setting: 'الإعدادات', acc_mgr: 'إدارة الحساب', msg_set: 'إعدادات الرسائل', lang_set: 'إعدادات اللغة', net_line: 'خط الشبكة', priv_set: 'إعدادات الخصوصية', blocked_users: 'المحظورون', clear_cache: 'مسح الذاكرة', about_us: 'معلومات عنا', del_acc: 'حذف الحساب', sign_out: 'تسجيل الخروج', acc_set: 'إعدادات الحساب', diamonds: 'الماس', diamond_bal: 'رصيد الماس', details: 'التفاصيل', cash_out: 'سحب', exchange: 'استبدال', transfer: 'تحويل', cur_type: 'نوع العملة', pay_method: 'طريقة الدفع', withdraw: 'سحب', task_center: 'مركز المهام', recharge: 'شحن', invitation: 'دعوة', backpack: 'الحقيبة', level: 'المستوى', task: 'المهام', agency: 'الوكالة', coin_seller: 'بائع العملات', support: 'الدعم', coins: 'عملات', followers: 'المتابِعون', following: 'تتابع', friends: 'الأصدقاء', no_rooms: 'لا توجد غرف!', no_follow_rooms: 'لا توجد غرف لمن تتابعهم', say_hello: 'قل مرحباً', refresh_ok: 'تم التحديث' }
};

let appLang = localStorage.getItem('lv_lang') || 'system';
let msgPrefs = (() => { try { return JSON.parse(localStorage.getItem('lv_msgprefs') || 'null') || { banner: true, sound: true, vibe: true }; } catch { return { banner: true, sound: true, vibe: true }; } })();
let netLine = localStorage.getItem('lv_line') || 'Line 1';
let detectedCountry = 'ET', detectedCountryName = 'Ethiopia';

function getLangCode() { if (appLang !== 'system') return I18N[appLang] ? appLang : 'en'; const n = (navigator.language || 'en').slice(0, 2); return I18N[n] ? n : 'en'; }
function t(key) { const c = getLangCode(); return (I18N[c] && I18N[c][key]) || I18N.en[key] || key; }
function applyLanguage() {
  const code = getLangCode(); document.documentElement.lang = code; document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  const si = $('#sayIn'); if (si) si.placeholder = t('say_hello');
  const cl = $('#curLangLabel'); if (cl) cl.textContent = appLang === 'system' ? 'Follow System' : appLang === 'am' ? 'አማርኛ' : appLang === 'ar' ? 'العربية' : 'English';
  const nl = $('#curLineLabel'); if (nl) nl.textContent = netLine;
}

function ensureLoginVideo() { const v = $('#lgBgVideo'); if (v) { v.muted = true; v.playsInline = true; if (v.paused) v.play().catch(() => {}); } }
document.addEventListener('DOMContentLoaded', () => {
  ensureLoginVideo();
  if (isNativeApk() && localStorage.getItem('lv_has_uid') !== '1') {
    const n = document.getElementById('nameScreen');
    if (n && !document.querySelector('.screen.active')) { n.classList.add('active'); window.__hideSplash?.(); }
  }
});
document.addEventListener('pointerdown', ensureLoginVideo, { once: true });

async function detectNetworkCountry() {
  const endpoints = [
    async () => { const r = await fetch('https://ipwho.is/', { cache: 'no-store' }); const d = await r.json(); return d?.success !== false && d?.country_code ? { code: d.country_code, name: d.country } : null; },
    async () => { const r = await fetch('https://ipapi.co/json/', { cache: 'no-store' }); const d = await r.json(); return d?.country_code ? { code: d.country_code, name: d.country_name } : null; },
    async () => { const r = await fetch('https://api.country.is/', { cache: 'no-store' }); const d = await r.json(); return d?.country ? { code: d.country, name: '' } : null; }
  ];
  for (const fn of endpoints) {
    try { const res = await fn(); if (res && res.code) { detectedCountry = String(res.code).toUpperCase(); detectedCountryName = res.name || countryName(detectedCountry); return; } } catch {}
  }
}

let audioCtx = null, lastBeepAt = 0;
function playSFX(type = 'msg') {
  if (!msgPrefs.sound) return;
  if (msgPrefs.vibe && navigator.vibrate) navigator.vibrate(type === 'gift' || type === 'win' ? [35, 25, 45] : 20);
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!audioCtx) audioCtx = new AC(); if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime, notes = type === 'gift' ? [523, 659, 784, 1046] : type === 'win' ? [587, 740, 880, 1175] : type === 'coin' ? [988, 1319] : [784, 988];
    notes.forEach((f, i) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = type === 'gift' || type === 'win' ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f, now + i * 0.05); g.gain.setValueAtTime(0.08, now + i * 0.05); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.14); o.connect(g); g.connect(audioCtx.destination); o.start(now + i * 0.05); o.stop(now + i * 0.05 + 0.15); });
  } catch {}
}
function playBeepAlert() {
  if (Date.now() - lastBeepAt < 850) return;
  lastBeepAt = Date.now();
  if (navigator.vibrate) navigator.vibrate([70, 50, 70]);
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!audioCtx) audioCtx = new AC(); if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    [0, 0.13].forEach(delay => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(880, now + delay);
      g.gain.setValueAtTime(0.11, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.09);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(now + delay); o.stop(now + delay + 0.095);
    });
  } catch {}
}

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth(), db = firebase.firestore();
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

let agoraLoadPromise = null;
function ensureAgoraSDK() {
  if (typeof AgoraRTC !== 'undefined') return Promise.resolve(true);
  if (agoraLoadPromise) return agoraLoadPromise;
  agoraLoadPromise = new Promise(res => {
    const sc = document.createElement('script'); sc.src = 'https://download.agora.io/sdk/release/AgoraRTC_N-4.24.8.js'; sc.async = true;
    sc.onload = () => res(true); sc.onerror = () => { agoraLoadPromise = null; res(false); };
    document.head.appendChild(sc);
  });
  return agoraLoadPromise;
}

const LAYOUTS = { 9: [1, 4, 4], 12: [6, 6], 16: [1, 5, 5, 5], 18: [6, 6, 6], 20: [5, 5, 5, 5], 24: [6, 6, 6, 6], 25: [1, 6, 6, 6, 6], 30: [6, 6, 6, 6, 6] };
const COUNTRIES = [{ code: 'ALL', name: 'All', flag: '🌍' }, { code: 'ET', name: 'Ethiopia', flag: '🇪🇹' }, { code: 'US', name: 'USA', flag: '🇺🇸' }, { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' }, { code: 'AE', name: 'UAE', flag: '🇦🇪' }, { code: 'GH', name: 'Ghana', flag: '🇬🇭' }, { code: 'KE', name: 'Kenya', flag: '🇰🇪' }, { code: 'NG', name: 'Nigeria', flag: '🇳🇬' }, { code: 'GB', name: 'UK', flag: '🇬🇧' }, { code: 'PH', name: 'Philippines', flag: '🇵🇭' }, { code: 'IN', name: 'India', flag: '🇮🇳' }, { code: 'ZW', name: 'Zimbabwe', flag: '🇿🇼' }, { code: 'RW', name: 'Rwanda', flag: '🇷🇼' }, { code: 'ZA', name: 'South Africa', flag: '🇿🇦' }];

const logoHTML = (k, fb = '') => PAY_LOGOS[k] ? `<img src="${PAY_LOGOS[k]}" alt="${esc(k)}">` : esc(fb);
const CURRENCIES = [
  { code: 'ETB', name: 'Ethiopia', flag: '🇪🇹', logoKey: '', rate: 180, unit: 'ETB', methods: [
    { id: 'CBE', name: 'CBE', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '🏛️', logoKey: 'CBE', fields: ['fullName', 'phone', 'account'] },
    { id: 'Telebirr', name: 'Telebirr', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '📱', logoKey: 'TELEBIRR', fields: ['fullName', 'phone'] },
    { id: 'Ebirr', name: 'Ebirr', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '💚', logoKey: 'EBIRR', fields: ['fullName', 'phone'] },
    { id: 'Awash Bank', name: 'Awash Bank', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '🟠', logoKey: 'AWASH', fields: ['fullName', 'phone', 'account'] },
    { id: 'Abyssinia Bank', name: 'Abyssinia Bank', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '🌟', logoKey: 'ABYSSINIA', fields: ['fullName', 'phone', 'account'] },
    { id: 'Cooperative Bank of Oromia', name: 'Cooperative Bank of Oromia', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '🔷', logoKey: 'COOP', fields: ['fullName', 'phone', 'account'] },
    { id: 'Dashen Bank', name: 'Dashen Bank', badge: 'ETB', feePct: 3, feeFixed: 0, logo: '🟦', logoKey: 'DASHEN', fields: ['fullName', 'phone', 'account'] }
  ] },
  { code: 'USDT', name: 'USDT', flag: '₮', logoKey: 'USDT', rate: 1, unit: 'USDT', methods: [{ id: 'USDT-TRC20', name: 'USDT (TRC20)', badge: 'USDT', feePct: 1, feeFixed: 1, logo: '₮', logoKey: 'USDT', fields: ['wallet'] }] },
  { code: 'BINANCE-USDT', name: 'BINANCE-USDT', flag: '🟡', logoKey: 'BINANCE', rate: 1, unit: 'BINANCE-USDT', methods: [{ id: 'BINANCE', name: 'BINANCE', badge: 'BINANCE-USDT', feePct: 2, feeFixed: 0.4, logo: '🟡', logoKey: 'BINANCE', fields: ['binance'] }] }
];

const HOST_TIERS = [{ lv: 'S', req: 50000000, rate: 180000 }, { lv: 'A', req: 20000000, rate: 90000 }, { lv: 'B', req: 10000000, rate: 75000 }, { lv: 'C', req: 7000000, rate: 54000 }, { lv: 'D', req: 4000000, rate: 43000 }, { lv: 'E', req: 2000000, rate: 27000 }, { lv: 'F', req: 1200000, rate: 18000 }, { lv: 'G', req: 900000, rate: 13500 }, { lv: 'H', req: 300000, rate: 5000 }, { lv: 'I', req: 150000, rate: 3000 }, { lv: 'J', req: 50000, rate: 1200 }, { lv: 'K', req: 24000, rate: 600 }, { lv: 'L', req: 0, rate: 250 }];
const DAILY_HOST_TASKS = [{ id: 'g_elephant', ico: '🐘', title: 'Receive a Lusi Elephant Gift', target: 1, reward: 10 }, { id: 'g_kitty', ico: '✈️', title: 'Receive a Boeing Kitty Gift', target: 1, reward: 50 }, { id: 'g_hammer', ico: '🔨', title: 'Receive a Crystal Bottle Gift', target: 1, reward: 1000 }, { id: 'g_castle', ico: '🏰', title: 'Receive a Crystal Fast Gift', target: 1, reward: 5000 }, { id: 'earn_1m', ico: '💎', title: '1M Diamond Earnings', target: 1000000, reward: 20000 }, { id: 'earn_2m', ico: '💎', title: '2M Diamond Earnings', target: 2000000, reward: 40000 }];

const TOPICS = [
  { id: 'wc2026', title: 'World Cup 2026', desc: 'Live match chat & predictions', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797536117/o0icmdqitejcfgvmwnzu.jpg', 160) },
  { id: 'friends', title: 'Make new friends', desc: 'Meet cool people by voice', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797535583/rwp5w3bbd8cswnscbkdy.jpg', 160) },
  { id: 'newbie', title: 'Newbie seeking help', desc: 'Get answers and tips', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797536117/qbry9ckmskmxky1mgch8.jpg', 160) },
  { id: 'ethiopia', title: 'Show Yourself', desc: 'Share vibes, music & lifestyle', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797535610/exi9km2ng7qgdka1vegh.jpg', 160) },
  { id: 'hobby', title: 'My Hobby', desc: 'Talk about what you love', img: optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797535583/rwp5w3bbd8cswnscbkdy.jpg', 160) }
];

const VIDEO_GIFTS_HOT = [
  ['Imperial Dragon', 50000, '🐉', 'NEW', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282798/zmwyroylifhfvarwzvt9.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288374/rbbjjt1jsrpai78f56ok.mp4', 480), { fullScreen: true }],
  ['Golden Phoenix', 100000, '🦅', 'NEW', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282791/nkaddv7irkw3zaony2fo.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288375/ecpbsjabd4ozoogbgdym.mp4', 480), { fullScreen: true }],
  ['Royal Supercar', 250000, '🏎️', 'HOT', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282787/xuajzhep7psvw75gvvhw.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288372/krelr2ciiiw46fdzwyqt.mp4', 480), { fullScreen: true }],
  ['Grand Palace', 500000, '🏰', 'VIP', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282791/nrlkxidw4vtjsyxmtvpw.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288371/zjs0sptnfletpmcdamlw.mp4', 480), { fullScreen: true }]
];

const GIFTS = {
  Hot: [
    ['Lucky Bag', 100, '🧧', 'VIRAL', ASSETS_NEW.luckyGift, '', { viral: true }],
    ['Lusi Elephant', 100, '🐘', '', '', '', { fullScreen: true }],
    ['Hi', 100, '✨'], ['Heart', 100, '💖'], ['Light Stick', 200, '🪄'], ['Beverage', 300, '🍹'], ['Ice Cream', 500, '🍦'],
    ['Hot Dragon', 500, '🐉', 'HOT', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507862/ofocr3n6obx6ogvtr54a.png', 140), '', { fullScreen: true }],
    ['Crystal Fast', 2500, '🏰', 'HOT', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507863/fbufml2dqgmwt3qot59z.png', 140), '', { fullScreen: true }],
    ['Boeing Kitty', 10000, '✈️', 'NEW', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507864/yhqirduigxlm5pyypwot.png', 140), '', { fullScreen: true }],
    ['Crown', 10000, '👑'], ['Money Gun', 30000, '💸'],
    ...VIDEO_GIFTS_HOT
  ],
  Lucky: [
    ['Lollipop', 10, '🍭', 'LUCK', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507861/gnozlunwuwslosqbmtig.png', 140), '', { gamble: true }],
    ['Capiz', 20, '🐚', 'LUCK', '', '', { gamble: true }],
    ['Crystal Bottle', 20, '🍾', 'LUCK', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507863/fgrmof6z3j75jj7vdha9.png', 140), '', { gamble: true }],
    ['Gold bar', 100, '🪙', 'LUCK', '', '', { gamble: true }],
    ['Trumpet', 5, '📯', 'G-COIN', '', '', { gamble: true, silent: true, useGcoin: true }],
    ['G-Turbine', 10, '🌀', 'G-COIN', ASSETS_NEW.turbineGift, '', { gamble: true, silent: true, useGcoin: true }],
    ['Star', 50, '⭐', 'LUCK', '', '', { gamble: true }],
    ['Beer', 70, '🍻', 'LUCK', '', '', { gamble: true }]
  ],
  Luxury: [
    ['Titanic', 1000000, '🚢', 'VIP', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282791/nrlkxidw4vtjsyxmtvpw.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288371/zjs0sptnfletpmcdamlw.mp4', 480), { fullScreen: true }],
    ['Sky Romance', 1299999, '🎆', 'VIP', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282787/xuajzhep7psvw75gvvhw.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288372/krelr2ciiiw46fdzwyqt.mp4', 480), { fullScreen: true }],
    ['Champagne Night', 1399999, '🍾', 'VIP', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282791/nkaddv7irkw3zaony2fo.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288375/ecpbsjabd4ozoogbgdym.mp4', 480), { fullScreen: true }],
    ['Sweet Confession', 1699999, '💞', 'VIP', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282798/zmwyroylifhfvarwzvt9.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288374/rbbjjt1jsrpai78f56ok.mp4', 480), { fullScreen: true }],
    ['Rose Sprite', 1999999, '🧚', 'NEW', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507864/yhqirduigxlm5pyypwot.png', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288375/ecpbsjabd4ozoogbgdym.mp4', 480), { fullScreen: true }],
    ['Cyber Catwoman', 1999999, '🐱', 'NEW', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507863/fbufml2dqgmwt3qot59z.png', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288372/krelr2ciiiw46fdzwyqt.mp4', 480), { fullScreen: true }],
    ['Love Rocket', 2000000, '🚀', 'MAX', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1797507862/ofocr3n6obx6ogvtr54a.png', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288371/zjs0sptnfletpmcdamlw.mp4', 480), { fullScreen: true }],
    ['Hot Air Balloon', 2000000, '🎈', 'MAX', optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1796282791/nkaddv7irkw3zaony2fo.jpg', 140), optVid('https://res.cloudinary.com/ticeqh1h/video/upload/v1796288374/rbbjjt1jsrpai78f56ok.mp4', 480), { fullScreen: true }]
  ]
};

const TAGS = ['Emotion', 'Chatting', 'Music', 'Friends', 'Fitness', 'Lifestyle', 'Fashion'];
const ICONS = { mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 8.5 12 14l8.5-5.5"/></svg>', bell: '<svg viewBox="0 0 24 24"><path d="M6 17h12l-1.6-2.2V10a4.4 4.4 0 0 0-8.8 0v4.8z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>', doc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 9h6M9 13h4"/></svg>', head: '<svg viewBox="0 0 24 24"><path d="M5 14v-2a7 7 0 0 1 14 0v2"/><rect x="3.5" y="13" width="3.5" height="5.5" rx="1.6"/><rect x="17" y="13" width="3.5" height="5.5" rx="1.6"/><path d="M19 18.5c0 1.8-1.8 2.8-4.5 2.8"/></svg>' };
const DM_EMOJIS = ['😊', '😂', '❤️', '🔥', '👍', '🎉', '🙌', '🥳', '😎', '🙏', '💐', '🎁', '☕', '🤩'];
const DM_QUICK = ['ሰላም 👋', 'እንዴት ነህ?', 'ፓርቲ ግባ 🎙️', 'አመሰግናለሁ 🙏', 'ኮይን መግዛት እፈልጋለሁ 💰'];

const loadJSON = (k, def) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? def; } catch { return def; } };
let me = null, usersCache = [], rooms = [], claimedSpecialIds = {}, withdrawals = [], moments = [], topicPostsMap = {}, dmThreads = [], activeDmMsgs = [], supportMsgs = [], gameWins = [], agencyRequests = [], invitationsList = [];
let follows = loadJSON('lv_follow_cache', []);
let cur = null, screen = 'lobby', backStack = [], tab = 'home', homeTab = 'party', momentTab = 'all';
let inFilter = 'all', ptTab = 'cash', pdTab = 'all', tkTab = 'host', admTab = 'processing', connTab = 'following', rbTab = 'blacklist', shareTab = 'recent';
let csTab = 'transfer', csSalesMethod = 'User', csPayMethod = 'Binance', lvTab = 'wealth', stTab = 'Frame', vipIdx = 1, rkTab = 'Gift', rkPeriod = 'Today', grkTab = 'coin', upTab = 'Profile';
let csCheckedUser = null, csCheckedErr = '', csPresetRecharge = 990000, csPresetExchange = 1000000;
let rcSellerCountry = 'ET', binancePackLabel = 'Senior Seller Upgrade ($500)', binanceUsdAmt = 500;
let agInviteMode = 'host', agCheckedUser = null, raCheckedUser = null, selectedLayoutDraft = 20;
let agHostSearch = '', agSubSearch = '', agHostIncSearch = '', agSubIncSearch = '', agDatePicked = '', agRangeDays = 6, agOtherFilter = 'ALL';
let admEditingUser = null, dailyPopupChecked = false;
let country = 'ALL', searchQ = '', shareSearchQ = '', giftTab = 'Hot', giftIdx = null, giftTarget = '', giftAllMode = false;
let pendingAvatar = '', pendingMomentImgs = [], pendingAlbumDraft = [], pendingReportImg = '', reportTargetUid = '', reportReasons = [];
let pendingGoogleUser = null, obPendingPhoto = '';
let wdDraft = { qty: '', fullName: '', phone: '', account: '' }, wdRenderedKey = '';
let profileNext = '', banI = 0, banPausedUntil = 0, mini = false, chatTab = 'all', lastSeatSig = '';
let draft = { cover: '', tag: 'Emotion', mic: 'free', seats: 20 };
let selCurCode = 'ETB', selMethodId = '', hideFrozen = false, activePeerUid = null, activeTopicId = 'wc2026', viewingProfileUid = null, connTargetUid = null, viewingMomentId = null;
let trUnitsStr = '', trMethod = 'user', spinStake = 100, spinWheelDeg = 0, isWheelSpinning = false;
let secPinMode = 'verify', secPinBuf = '', secPinCb = null;
let dmRecTimer = null, dmRecSecs = 0, dmRecRecorder = null, dmRecChunks = [];
let supRecTimer = null, supRecSecs = 0, supRecRecorder = null, supRecChunks = [];
let lastGiftSend = null, comboTimer = null, comboCount = 0, inflightCoinDelta = 0, winBadgeTimer = null;
let roomAudioMuted = false, effectEntryOn = true, effectGiftMode = localStorage.getItem('lv_fx_mode') || 'all';
let roomMusicTracks = [], activeMusicIdx = -1;
let seenGiftIds = new Set(), seenEntryIds = new Set(), seenMsgTimes = new Set(), seenWithdrawIds = new Set(), lastCleanRoomAt = 0, dismissedHostInvTs = 0, luckyTimerIv = null;
let pendingJoinRoomId = null, activeGameName = 'Garo Gems', activeBet = 100, garoEx = false, jungleFreeSpins = 0, gameAuto = false, gameTurbo = false, gameAutoTimer = null, storeBuyItemObj = null, storeBuyDays = 30;
let faceStream = null, faceStep = 0, faceCb = null, faceLoopIv = null, faceBaseCx = 24, faceFailCount = 0, faceTurnOk = false;
let fxVideoTimer = null, updateTimer = null, activeSpeakers = {};

let unsubMe = null, unsubUsers = null, unsubRooms = null, unsubSpecialIds = null, unsubWithdraws = null, unsubMoments = null, unsubTopic = null, unsubThreads = null, unsubDmMsgs = null, unsubSupMsgs = null, unsubWins = null, unsubAgReqs = null, unsubInvites = null;
let agoraClient = null, localAudioTrack = null, localMusicTrack = null, agoraJoinedRoom = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Number(n || 0).toLocaleString('en-US');
const cfmt = n => { const v = Math.floor(Number(n || 0)); if (v >= 1e9) return (v / 1e9).toFixed(1).replace(/\.0$/, '') + 'B'; if (v >= 1e8) return (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'; return String(v); };
const k1 = n => { const v = Math.floor(Number(n || 0)); if (v < 10000) return String(v); const k = Math.floor(v / 100) / 10; return (k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)) + 'K'; };

const two = n => String(n).padStart(2, '0');
const dayKey = (ts = Date.now()) => { const d = new Date(ts); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; };
const agencyDayKey = (ts = Date.now()) => { const d = new Date(ts + 5.5 * 3600000); return `${d.getUTCFullYear()}-${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())}`; };
const monthKey = (ts = Date.now()) => { const d = new Date(ts); return `${d.getFullYear()}-${two(d.getMonth() + 1)}`; };
const clock = ts => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const stamp = ts => { const d = new Date(ts); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`; };
const chatTime = ts => { const d = new Date(ts), hm = `${two(d.getHours())}:${two(d.getMinutes())}`; return d.toDateString() === new Date().toDateString() ? hm : `${two(d.getMonth() + 1)}-${two(d.getDate())} ${hm}`; };
const isAdmin = (u = me) => !!(u && (u.uid === ADMIN_UID || String(u.email || '').toLowerCase() === ADMIN_EMAIL));
const isSeller = (u = me) => !!(u && (isAdmin(u) || u.sellerTier === 'senior' || u.sellerTier === 'standard' || u.sellerTier === 'beginner' || Number(u.totalRechargedUsd || 0) >= 200));
const sellerTierOf = (u = me) => isAdmin(u) ? 'senior' : (u?.sellerTier || (Number(u?.totalRechargedUsd || 0) >= 200 ? 'standard' : ''));
const room = id => rooms.find(r => r.id === id);

function countryFlagEmoji(code) { const c = String(code || '').toUpperCase(); if (c === 'ALL' || !/^[A-Z]{2}$/.test(c)) return '🌍'; return String.fromCodePoint(127397 + c.charCodeAt(0), 127397 + c.charCodeAt(1)); }
const flagOf = code => { const f = COUNTRIES.find(c => c.code === String(code || '').toUpperCase()); return f ? f.flag : countryFlagEmoji(code); };
const countryName = code => { const c = String(code || '').toUpperCase(), f = COUNTRIES.find(x => x.code === c); if (f) return f.name; try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(c) || c; } catch { return c || 'Ethiopia'; } };
const layoutOf = n => (LAYOUTS[n] ? n : 20);
const seatLabel = n => `${n} Seats${LAYOUTS[n][0] === 1 ? ' (Host Mic)' : ''}`;
const dmKey = (a, b) => [a, b].sort().join('_');

function isUserOnline(u) { if (!u) return false; if (me && u.uid === me.uid) return navigator.onLine && u.online !== false; return u.online !== false && !!u.lastSeen && (Date.now() - Number(u.lastSeen) < 55000); }
function presenceBadgeHTML(u) { return isUserOnline(u) ? '<span class="st-pill st-ok">● Online</span>' : '<span class="st-pill st-off">● Offline</span>'; }
function activePeopleCount(r) {
  if (!r) return 0; const uids = new Set();
  (r.seats || []).forEach(s => { if (!s) return; const u = findUser(s.uid); if (!u || isUserOnline(u)) uids.add(s.uid); });
  Object.entries(r.viewerMap || {}).forEach(([uid, ts]) => { if (Date.now() - Number(ts || 0) < 60000) { const u = findUser(uid); if (!u || isUserOnline(u)) uids.add(uid); } });
  return uids.size;
}
function idBadgeHTML(u, prefix = 'ID:') {
  if (!u) return `${prefix}—`;
  const st = u.specialIdColor;
  if (st && st.bg) return `<span class="sid-badge ${st.isGold ? 'sid-gold' : ''}" style="--sid-bg:${st.bg};--sid-bd:${st.bd};--sid-sh:${st.sh}">${prefix}${esc(u.num || '—')}</span>`;
  return `<span>${prefix}${esc(u.num || '—')}</span>`;
}

// CUMULATIVE LEVEL THRESHOLDS (Lv1->2: 100K, 2->3: 200K, 3->4: 300K, 4->5: 450K, 5->6: 500K, then steeper)
const BASE_LEVEL_THRESHOLDS = [0, 0, 100000, 200000, 300000, 450000, 500000];
function levelThreshold(lv) {
  if (lv <= 1) return 0;
  if (lv < BASE_LEVEL_THRESHOLDS.length) return BASE_LEVEL_THRESHOLDS[lv];
  return 500000 + Math.round(Math.pow(lv - 5, 3.15) * 45000);
}
function calcLevel(xp = 0) {
  let lv = 1;
  for (let l = 2; l <= 132; l++) { if (xp >= levelThreshold(l)) lv = l; else break; }
  const c = levelThreshold(lv), nx = lv < 132 ? levelThreshold(lv + 1) : c;
  return { lv, xp, need: Math.max(0, nx - xp), pct: lv >= 132 ? 100 : Math.min(100, Math.round(((xp - c) / Math.max(1, nx - c)) * 100)) };
}
function charmCrownSlots(lv) { return lv >= 40 ? 9 : lv >= 30 ? 6 : lv >= 20 ? 4 : lv >= 15 ? 3 : lv >= 10 ? 2 : 1; }
function agentTierOf(p = 0) { return AGENCY_TIERS.find(x => p >= x.req) || AGENCY_TIERS[4]; }

function getActiveFrameImg(u) {
  if (!u) return '';
  const now = Date.now();
  if (u.equippedFrame && (!u.frameExpiry || u.frameExpiry > now)) {
    const it = STORE_ITEMS.find(x => x.id === u.equippedFrame);
    if (it && it.img) return it.img;
  }
  if (u.vipLevel && (!u.vipExp || u.vipExp > now) && VIP_FRAME_IMAGES[u.vipLevel]) return VIP_FRAME_IMAGES[u.vipLevel];
  return '';
}
function getActiveRoomFrameImg(u) {
  if (!u || !u.equippedRoomFrame) return '';
  const it = STORE_ITEMS.find(x => x.id === u.equippedRoomFrame && x.cat === 'Room Frame');
  return it ? it.img : '';
}
function getActiveBubbleImg(u) {
  if (!u || !u.equippedBubble) return '';
  const it = STORE_ITEMS.find(x => x.id === u.equippedBubble && x.cat === 'ChatBubble');
  return it ? it.img : '';
}

function getAgencyStats(u) {
  const dm = u?.agencyDailyMap || {}, today = agencyDayKey(), cutoff = Date.now() - 30 * 86400000;
  let hostToday = 0, host30d = 0, subToday = 0, sub30d = 0;
  Object.entries(dm).forEach(([dk, val]) => {
    const ts = new Date(dk + 'T00:00:00').getTime();
    if (!ts || ts < cutoff) return;
    const h = Number(val?.host || 0), s = Number(val?.sub || 0);
    host30d += h; sub30d += s;
    if (dk === today) { hostToday += h; subToday += s; }
  });
  const total30d = Math.max(host30d + sub30d, Number(u?.host30dPts || 0));
  return { hostToday, host30d, subToday, sub30d, total30d, todayIncome: Number((dm[today]?.comm) || 0) };
}

function getAgencyBadgesHTML(u) {
  if (!u) return '';
  let out = '';
  const st = sellerTierOf(u);
  if (isAdmin(u)) {
    out += `<img class="tag-png" src="${ROLE_TAGS.seniorSeller}" alt="Senior Seller">`;
    out += `<img class="tag-png" src="${ROLE_TAGS.admin}" alt="Admin">`;
    out += `<img class="tag-png" src="${ROLE_TAGS.premium}" alt="Premium">`;
  } else {
    if (st === 'senior') out += `<img class="tag-png" src="${ROLE_TAGS.seniorSeller}" alt="Senior Seller">`;
    else if (st === 'standard' || st === 'beginner') out += `<img class="tag-png" src="${ROLE_TAGS.seller}" alt="Seller">`;
    if (Number(u.wealthXP || 0) >= Math.round(levelThreshold(132) * 0.8)) out += `<img class="tag-png" src="${ROLE_TAGS.highGiver}" alt="Legend">`;
  }
  const agRate = isAdmin(u) ? 20 : agentTierOf(getAgencyStats(u).total30d).rate;
  if (isAdmin(u) || u.role === 'agent' || calcLevel(u.wealthXP || 0).lv >= 5) {
    out += `<img class="tag-png" src="${agRate >= 8 ? ROLE_TAGS.agencyHigh : ROLE_TAGS.agencyLow}" alt="AGENCY">`;
  }
  const ag = u.agentId ? findUser(u.agentId) : null;
  const tagSource = (u.role === 'agent' || isAdmin(u)) ? u : ag;
  const tagText = tagSource && tagSource.showAgencyTag !== false ? tagSource.agencyTag : '';
  if (tagText) {
    const srcRate = tagSource ? (isAdmin(tagSource) ? 20 : agentTierOf(getAgencyStats(tagSource).total30d).rate) : 4;
    out += `<span class="agtag-pill agtag-${srcRate}">⚡ ${esc(tagText)}</span>`;
  }
  return out;
}

function vipImgHTML(u) { if (!u?.vipLevel || !VIP_TAG_IMAGES[u.vipLevel]) return ''; const num = u.vipLevel.replace('VIP', 'VIP '); return `<span class="vip-pill-tag"><img class="vip-img-tag" src="${VIP_TAG_IMAGES[u.vipLevel]}" alt="${u.vipLevel}"><span>${num}</span></span>`; }
function ageTagHTML(u) { const age = u?.age || 20, fem = u?.gender === '♀'; return `<span class="age-tag ${fem ? 'fem' : ''}">${fem ? '♀' : '♂'} ${age}</span>`; }

function findUser(uid) { return (me && uid === me.uid) ? me : (usersCache.find(u => u.uid === uid) || null); }
function findUserByNum(num) { const n = Number(String(num || '').trim()); return !n ? null : (me && Number(me.num) === n) ? me : (usersCache.find(u => Number(u.num) === n) || null); }
function getAdminUser() { return usersCache.find(u => isAdmin(u)) || { uid: ADMIN_UID, num: 10000, name: 'MAX VIP', email: ADMIN_EMAIL, avatar: '', country: 'ET', phone: '251977006155' }; }
function coins() { return Math.max(0, Number((me && me.coins) || 0) + inflightCoinDelta); }
function gCoins() { return Math.max(0, Number((me && me.gCoins) || 0)); }
function sellerCoins() { return Number((me && me.sellerCoins) || 0); }
function points() { return Number((me && me.points) || 0); }

function defaultTaskData() { return { day: agencyDayKey(), micSec: 0, crownSec: 0, crownGiftPts: 0, claim30: false, claim60: false, claimCrown: false, todayEarnedPts: 0, todayEarnedCoins: 0, weekEarnedPts: 0, weekEarnedCoins: 0, dailyCounts: {}, dailyClaimed: {}, userTaskClaimed: {}, giftHistory: [] }; }
function ensureTaskData() {
  if (!me) return defaultTaskData();
  if (!me.taskData) me.taskData = defaultTaskData();
  const td = me.taskData, today = agencyDayKey();
  if (td.day !== today) { td.day = today; td.micSec = 0; td.crownSec = 0; td.crownGiftPts = 0; td.claim30 = false; td.claim60 = false; td.claimCrown = false; td.todayEarnedPts = 0; td.todayEarnedCoins = 0; td.dailyCounts = {}; td.dailyClaimed = {}; td.userTaskClaimed = {}; db.collection('users').doc(me.uid).update({ taskData: td }).catch(() => {}); }
  td.giftHistory = (td.giftHistory || []).filter(g => g.ts >= Date.now() - 6 * 86400000);
  return td;
}

function avatarHTML(url, name, cls = '', frameImg = '') {
  const opt = optImg(url, cls === 'big' ? 240 : 128);
  const av = opt ? `<div class="avatar ${cls}" style="background-image:url('${esc(opt)}')"></div>` : `<div class="avatar ${cls}">${esc((name || '?')[0].toUpperCase())}</div>`;
  return frameImg ? `<span class="av-wrap">${av}<img class="av-frame-ov" src="${esc(frameImg)}" alt=""></span>` : av;
}
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2500); }
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); window.__hideSplash?.(); }
function goScreen(next) { if (screen !== next) backStack.push(screen); screen = next; render(); }
function goBack() { screen = backStack.length ? backStack.pop() : 'lobby'; if (screen === 'room' && cur) mini = false; else if (screen === 'room' && !cur) screen = 'lobby'; render(); }
function toDataURL(file, max) { return new Promise((res, rej) => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); res(c.toDataURL('image/jpeg', 0.85)); }; img.onerror = rej; img.src = URL.createObjectURL(file); }); }

let cropImgObj = null, cropX = 0, cropY = 0, cropZoom = 1.2, cropCb = null;
function openCropper(file, cb) { const u = URL.createObjectURL(file), img = new Image(); img.onload = () => { cropImgObj = img; cropX = 0; cropY = 0; cropZoom = 1.2; cropCb = cb; $('#cropZoom').value = '1.2'; drawCropCanvas(); $('#cropModal').classList.add('show'); }; img.src = u; }
function drawCropCanvas() { const c = $('#cropCanvas'), ctx = c?.getContext('2d'); if (!ctx || !cropImgObj) return; ctx.clearRect(0, 0, 260, 260); const b = Math.max(260 / cropImgObj.width, 260 / cropImgObj.height) * cropZoom, w = cropImgObj.width * b, h = cropImgObj.height * b; ctx.drawImage(cropImgObj, (260 - w) / 2 + cropX, (260 - h) / 2 + cropY, w, h); }

async function uploadToCloudinary(fileOrBlob, resourceType = 'image') {
  const fd = new FormData(); fd.append('file', fileOrBlob); fd.append('upload_preset', CLOUDINARY_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/${resourceType}/upload`, { method: 'POST', body: fd });
  const data = await res.json(); if (!res.ok || !data.secure_url) throw new Error(data.error?.message || 'Upload failed');
  return data.secure_url;
}
async function pushSystemNotif(uid, title, body, extra = {}) {
  if (!uid) return;
  const n = { id: 'n' + Date.now() + Math.random().toString(36).slice(2, 5), title, body, time: Date.now(), unread: true, ...extra };
  return db.collection('users').doc(uid).update({ notifs: firebase.firestore.FieldValue.arrayUnion(n) }).catch(() => {});
}/* Lusi v0.12.0 — APP.JS (PART 2/4) */

function openGoogleOnboard(fbUser) {
  pendingGoogleUser = fbUser;
  obPendingPhoto = fbUser.photoURL || '';
  $('#obWelcomeEmail').textContent = `Signed in as ${fbUser.email || 'Google User'} — Finish Profile`;
  $('#obName').value = fbUser.displayName || '';
  $('#obGender').value = '♂';
  $$('#obGenderCards [data-ob-gend]').forEach(b => b.classList.toggle('on', b.dataset.obGend === '♂'));
  $('#obBday').value = '';
  $('#obInvite').value = localStorage.getItem('lv_ref_code') || '';
  $('#obPhotoPrev').innerHTML = avatarHTML(obPendingPhoto, fbUser.displayName || 'U', 'big');
  $('#obCountryLbl').textContent = `${flagOf(detectedCountry)} ${countryName(detectedCountry)}`;
  detectNetworkCountry().then(() => {
    const el = $('#obCountryLbl');
    if (el) el.textContent = `${flagOf(detectedCountry)} ${countryName(detectedCountry)}`;
  });
  show('googleOnboardScreen');
}

async function createNewUserDoc(fbUser, info = {}) {
  await detectNetworkCountry();
  const userRef = db.collection('users').doc(fbUser.uid), counterRef = db.collection('counters').doc('users');
  const effectiveInv = String(info.invCode || localStorage.getItem('lv_ref_code') || '').trim();
  let assignedAgent = ADMIN_UID, inviterDoc = null;
  if (effectiveInv && Number(effectiveInv) >= 1) {
    const s = await db.collection('users').where('num', '==', Number(effectiveInv)).limit(1).get();
    if (!s.empty) { inviterDoc = s.docs[0]; assignedAgent = inviterDoc.id; }
  }
  const newNum = await db.runTransaction(async tx => {
    const uCheck = await tx.get(userRef); if (uCheck.exists) return uCheck.data().num;
    const cSnap = await tx.get(counterRef), next = cSnap.exists ? Number(cSnap.data().nextNum || 10000) : 10000;
    tx.set(counterRef, { nextNum: next + 1 }, { merge: true });
    const adminFlag = fbUser.uid === ADMIN_UID || String(fbUser.email || '').toLowerCase() === ADMIN_EMAIL;
    const uName = (info.name || fbUser.displayName || (adminFlag ? 'MAX VIP' : `User ${next}`)).slice(0, 20);
    tx.set(userRef, {
      uid: fbUser.uid, num: next, email: fbUser.email || '',
      name: uName, avatar: info.avatar || fbUser.photoURL || '', joined: Date.now(),
      gender: info.gender || '♂', age: Number(info.age) || 20, bday: info.bday || '',
      country: detectedCountry || 'ET', countryName: detectedCountryName || 'Ethiopia', countryLockedByReg: true,
      online: true, lastSeen: Date.now(),
      bio: '', album: [], coins: 0, gCoins: 0, sellerCoins: adminFlag ? 100000 : 0, points: 0, frozenPoints: 0,
      giftDiamondsEarned: 0, wealthXP: 0, charmXP: 0, isAdmin: adminFlag,
      role: adminFlag ? 'agent' : 'host', sellerTier: adminFlag ? 'senior' : '', seller30d: 0, totalRechargedUsd: 0,
      agentId: adminFlag ? '' : assignedAgent, agencyName: adminFlag ? 'MAX FAMILY' : '', agencyTag: '', showAgencyTag: true,
      host30dPts: 0, agencyDailyMap: {},
      faceVerified: false, facePhoto: '', secPin: '', vipLevel: '', vipExp: 0, vipLastClaim: '',
      gcoinDayIdx: 0, gcoinLastDay: '', gcoinVipUsedOnce: false,
      equippedFrame: '', frameExpiry: 0, activeThemeBg: '', equippedRoomFrame: '', equippedBubble: '', equippedEntry: '', entryExpiry: 0, specialIdColor: null,
      backpack: [], badges: ['rising'], cpUid: '', cpExpiresAt: 0, blocked: [], mystery: false,
      invitedBy: inviterDoc ? String(inviterDoc.data().num) : '', inviteCount: 0, inviteCoins: 0,
      follows: [], followers: [], giftWall: [], pointLog: [], taskData: defaultTaskData(),
      notifs: [{ id: 'w1', title: 'Welcome to Lusi!', body: 'Complete Face Auth & join a Party room to unlock full host rewards!', time: Date.now(), unread: true }]
    });
    return next;
  });
  if (inviterDoc) {
    localStorage.removeItem('lv_ref_code');
    await db.collection('invitations').doc(fbUser.uid).set({
      inviterUid: inviterDoc.id, invitedUid: fbUser.uid, invitedNum: newNum,
      invitedName: info.name || fbUser.displayName || `User ${newNum}`,
      invitedAvatar: info.avatar || fbUser.photoURL || '',
      rewardPaid: false, claimed: false, time: Date.now()
    }).catch(() => {});
  }
  toast(`✓ Welcome to Lusi! ID: ${newNum}`);
}

async function applyInviteCode(newUid, codeNum) {
  const s = await db.collection('users').where('num', '==', Number(codeNum)).limit(1).get();
  if (s.empty || s.docs[0].id === newUid) return false;
  const invDoc = s.docs[0];
  await db.collection('users').doc(newUid).update({ invitedBy: String(codeNum), agentId: invDoc.id });
  await db.collection('invitations').doc(newUid).set({
    inviterUid: invDoc.id, invitedUid: newUid, invitedNum: me.num,
    invitedName: me.name, invitedAvatar: me.avatar || '',
    rewardPaid: false, claimed: false, time: Date.now()
  }, { merge: true }).catch(() => {});
  return true;
}

let inviteCheckBusy = false;
async function checkAndCreditInviteReward() {
  if (!me || !me.invitedBy || !me.faceVerified || inviteCheckBusy) return;
  const td = ensureTaskData();
  if ((td.micSec || 0) <= 0) return;
  inviteCheckBusy = true;
  try {
    const invRef = db.collection('invitations').doc(me.uid);
    const inviterUid = await db.runTransaction(async tx => {
      const sn = await tx.get(invRef);
      if (!sn.exists || sn.data().rewardPaid) return null;
      tx.update(invRef, { rewardPaid: true, claimed: true, paidAt: Date.now() });
      return sn.data().inviterUid;
    });
    if (inviterUid) {
      await db.collection('users').doc(inviterUid).update({
        coins: firebase.firestore.FieldValue.increment(500),
        inviteCount: firebase.firestore.FieldValue.increment(1),
        inviteCoins: firebase.firestore.FieldValue.increment(500)
      });
      await pushSystemNotif(inviterUid, '🎁 Invite Reward +500 🪙', `${me.name} (ID:${me.num}) completed Face Auth & started Party Task! +500 Coins credited.`);
    }
  } catch {}
  inviteCheckBusy = false;
}

function cleanOfflineFromRoom(r) {
  if (!r || !me || !navigator.onLine || Date.now() - lastCleanRoomAt < 10000) return;
  const offSeat = (r.seats || []).some(s => { if (!s || s.uid === me.uid) return false; const u = findUser(s.uid); return u && !isUserOnline(u); });
  const now = Date.now(), vm = r.viewerMap || {};
  const offView = Object.entries(vm).some(([uid, ts]) => { if (uid === me.uid) return false; const u = findUser(uid); return (now - Number(ts || 0) > 65000) || (u && !isUserOnline(u)); });
  if (!offSeat && !offView) return;
  lastCleanRoomAt = now;
  const nxSeats = (r.seats || []).map(s => { if (!s || s.uid === me.uid) return s; const u = findUser(s.uid); return (u && !isUserOnline(u)) ? null : s; });
  const nxMap = {}; Object.entries(vm).forEach(([uid, ts]) => { const u = findUser(uid); if ((uid === me.uid || !u || isUserOnline(u)) && (now - Number(ts || 0) <= 65000)) nxMap[uid] = ts; });
  db.collection('rooms').doc(r.id).update({ seats: nxSeats, viewerMap: nxMap }).catch(() => {});
}

function reloadWithFreshCache() {
  if ('caches' in window) {
    caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => location.reload(), () => location.reload());
  } else location.reload();
}
function showAppUpdatePopup(ver, notes, sec = 4, apkUpdateUrl = '') {
  clearInterval(updateTimer);
  const modal = $('#appUpdateModal'), btn = $('#updNowBtn');
  if (!modal || !btn) return;
  if (apkUpdateUrl) {
    $('#updTitle').textContent = `📲 New Lusi APK v${ver} Ready!`;
    $('#updNotes').textContent = notes || 'New app features & improvements available!';
    $('#updCountdown').textContent = 'Tap below to download the new Lusi.apk';
    btn.textContent = '⬇️ Download APK Update';
    btn.onclick = () => { window.open(apkUpdateUrl, '_blank'); };
    modal.classList.add('show');
    return;
  }
  $('#updTitle').textContent = `🚀 Update v${ver} Ready!`;
  $('#updNotes').textContent = notes || 'New features & faster performance!';
  btn.textContent = 'Update Now';
  btn.onclick = () => {
    clearInterval(updateTimer);
    try { sessionStorage.setItem('lv_upd_tried_' + ver, '1'); } catch {}
    reloadWithFreshCache();
  };
  let left = Math.max(2, Number(sec) || 4);
  $('#updCountdown').textContent = `Refreshing in ${left}s...`;
  modal.classList.add('show');
  updateTimer = setInterval(() => {
    left--;
    if (left <= 0) {
      clearInterval(updateTimer);
      try { sessionStorage.setItem('lv_upd_tried_' + ver, '1'); } catch {}
      reloadWithFreshCache();
    } else $('#updCountdown').textContent = `Refreshing in ${left}s...`;
  }, 1000);
}
async function checkAppVersion(manual = false) {
  if (!navigator.onLine) return;
  try {
    const r = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return;
    const d = await r.json();
    if (d?.ver && d.ver !== APP_VERSION) {
      if (!manual && sessionStorage.getItem('lv_upd_tried_' + d.ver) === '1') return;
      return showAppUpdatePopup(d.ver, d.notes, d.autoSec);
    }
    if (isNativeApk() && d?.apkVer && d.apkVer !== APK_VERSION) {
      if (!manual && sessionStorage.getItem('lv_apk_tried_' + d.apkVer) === '1') return;
      try { sessionStorage.setItem('lv_apk_tried_' + d.apkVer, '1'); } catch {}
      return showAppUpdatePopup(d.apkVer, d.notes, d.autoSec, d.apkUrl || APK_DOWNLOAD_URL);
    }
    if (manual) toast(`✓ Latest Version v${APP_VERSION}`);
  } catch {
    if (manual) toast('Checked ✓');
  }
}

function detachListeners() { [unsubMe, unsubUsers, unsubRooms, unsubSpecialIds, unsubWithdraws, unsubMoments, unsubTopic, unsubThreads, unsubDmMsgs, unsubSupMsgs, unsubWins, unsubAgReqs, unsubInvites].forEach(u => { if (typeof u === 'function') u(); }); unsubMe = unsubUsers = unsubRooms = unsubSpecialIds = unsubWithdraws = unsubMoments = unsubTopic = unsubThreads = unsubDmMsgs = unsubSupMsgs = unsubWins = unsubAgReqs = unsubInvites = null; }
function attachListeners(uid) {
  detachListeners();
  unsubMe = db.collection('users').doc(uid).onSnapshot(doc => {
    if (!doc.exists) return;
    me = { uid: doc.id, ...doc.data() };
    if (me.deleted) { auth.signOut(); return toast('Account deleted'); }
    if (Array.isArray(me.follows)) { follows = me.follows; localStorage.setItem('lv_follow_cache', JSON.stringify(follows)); }
    if (!me.country) me.country = detectedCountry;
    rcSellerCountry = rcSellerCountry || me.country || 'ET';
    ensureTaskData();
    checkAndCreditInviteReward();
    if (!isAdmin() && me.role !== 'agent' && calcLevel(me.wealthXP || 0).lv >= 5) {
      db.collection('users').doc(me.uid).update({ role: 'agent', agencyName: me.agencyName || me.name, badges: firebase.firestore.FieldValue.arrayUnion('bronze_ag') }).catch(() => {});
    }
    if (me.cpUid && me.cpExpiresAt && Date.now() >= me.cpExpiresAt) {
      db.collection('users').doc(me.uid).update({ cpUid: '', cpExpiresAt: 0 }).catch(() => {});
    }
    if (me.leaveAgencyReq && Date.now() >= Number(me.leaveAgencyReq.autoApproveAt || 0)) {
      db.collection('users').doc(me.uid).update({ agentId: ADMIN_UID, agencyTag: '', leaveAgencyReq: firebase.firestore.FieldValue.delete() }).catch(() => {});
    }
    if (!dailyPopupChecked && !cur && me.gcoinLastDay !== agencyDayKey()) {
      dailyPopupChecked = true;
      setTimeout(() => { if (me && !cur) openDailySignModal(); }, 650);
    }
    if (me.pendingAgencyInvite && me.pendingAgencyInvite.time !== dismissedHostInvTs && !$('#hostInviteModal').classList.contains('show')) {
      openHostInvitePopup(me.pendingAgencyInvite);
    }
    render();
  });
  unsubUsers = db.collection('users').limit(350).onSnapshot(snap => {
    usersCache = snap.docs.map(d => ({ uid: d.id, ...d.data() }));
    if (['search', 'inbox', 'coinSeller', 'dm', 'agency', 'agencyHosts', 'agencySubs', 'agencyHostInc', 'agencySubInc', 'room', 'connections', 'userProfile', 'lobby', 'admin', 'globalRank', 'support'].includes(screen)) render();
  });
  unsubSpecialIds = db.collection('specialIds').onSnapshot(snap => { claimedSpecialIds = {}; snap.docs.forEach(d => { claimedSpecialIds[d.id] = d.data(); }); if (screen === 'store') renderStore(); });
  unsubRooms = db.collection('rooms').onSnapshot(snap => {
    rooms = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => { const cb = activePeopleCount(b), ca = activePeopleCount(a); return cb !== ca ? cb - ca : (b.views || 0) - (a.views || 0); });
    const dr = localStorage.getItem('lv_deep_room');
    if (dr && me && !cur && rooms.some(r => r.id === dr)) { localStorage.removeItem('lv_deep_room'); joinRoom(dr); }
    if (cur) {
      const r = room(cur);
      if (r) {
        cleanOfflineFromRoom(r);
        if (r.lastGiftEvent?.id && !seenGiftIds.has(r.lastGiftEvent.id)) {
          seenGiftIds.add(r.lastGiftEvent.id); const ev = r.lastGiftEvent;
          if (ev.senderUid !== me.uid && Date.now() - ev.ts < 8000) {
            showGiftBanner(ev.senderName, ev.senderAv, ev.giftName, ev.giftIco, ev.qty, ev.recipLabel, 1, ev.giftImg);
            const allowFx = effectGiftMode === 'all' || (effectGiftMode === 'high' && Number(ev.cost || 0) >= 5000);
            if (allowFx && (ev.video || ev.fullScreen)) playRoomVideoFx(ev.video, `${ev.senderName} sent ${ev.giftName}`, ev.giftImg || ev.giftIco);
            playSFX('gift');
          }
        }
        if (r.lastEntryEvent?.id && !seenEntryIds.has(r.lastEntryEvent.id)) {
          seenEntryIds.add(r.lastEntryEvent.id); const ee = r.lastEntryEvent;
          if (ee.uid !== me.uid && Date.now() - ee.ts < 9000 && ee.video && effectEntryOn) playRoomVideoFx(ee.video, `✨ ${ee.name} entered the room!`);
        }
      }
    }
    if (screen === 'room' || (screen === 'lobby' && tab === 'home') || screen === 'dm') render();
  });
  unsubMoments = db.collection('moments').orderBy('time', 'desc').limit(60).onSnapshot(snap => { moments = snap.docs.map(d => ({ id: d.id, ...d.data() })); if (screen === 'lobby' && tab === 'moment') renderMoment(); });
  unsubThreads = db.collection('dms').where('participants', 'array-contains', uid).onSnapshot(snap => {
    dmThreads = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.lastTime || 0) - (a.lastTime || 0));
    let totUnr = 0; dmThreads.forEach(th => { totUnr += Number(th.unread?.[uid] || 0); });
    const ib = $('#inboxNavBdg'); if (ib) { ib.textContent = totUnr > 99 ? '99+' : String(totUnr); ib.hidden = totUnr <= 0; }
    const rb = $('#rmMsgDot'); if (rb) { rb.textContent = totUnr > 99 ? '99+' : String(totUnr); rb.hidden = totUnr <= 0; }
    const lt = dmThreads[0];
    if (lt && lt.unread?.[uid] > 0 && lt.lastTime && !seenMsgTimes.has(lt.lastTime) && Date.now() - lt.lastTime < 10000) { seenMsgTimes.add(lt.lastTime); playSFX('msg'); }
    if (screen === 'lobby' && tab === 'inbox') renderInbox();
    if ($('#roomMsgSheet')?.classList.contains('show')) renderRoomMsgSheet();
  });
  unsubWins = db.collection('gameWins').orderBy('time', 'desc').limit(15).onSnapshot(snap => { gameWins = snap.docs.map(d => ({ id: d.id, ...d.data() })); if (screen === 'lobby' && tab === 'game') renderGame(); });
  unsubInvites = db.collection('invitations').where('inviterUid', '==', uid).onSnapshot(snap => { invitationsList = snap.docs.map(d => ({ id: d.id, ...d.data() })); if (screen === 'invite') renderInviteScreen(); });
  const wRef = isAdmin() ? db.collection('withdrawals').orderBy('createdAt', 'desc').limit(100) : db.collection('withdrawals').where('uid', '==', uid);
  unsubWithdraws = wRef.onSnapshot(snap => {
    withdrawals = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (isAdmin()) {
      const newly = withdrawals.find(w => w.status === 'processing' && !seenWithdrawIds.has(w.id) && Date.now() - (w.createdAt || 0) < 12000);
      withdrawals.forEach(w => seenWithdrawIds.add(w.id));
      if (newly) { playSFX('coin'); toast(`🧾 New Withdraw: ${newly.fullName} (ID:${newly.num}) · ${fmt(newly.points)} 💎`); }
    }
    if (['admin', 'points', 'pointsDetail', 'settings', 'orderMsg'].includes(screen) || tab === 'inbox') render();
  });
  if (isAdmin()) unsubAgReqs = db.collection('agencyRequests').orderBy('time', 'desc').limit(50).onSnapshot(snap => { agencyRequests = snap.docs.map(d => ({ id: d.id, ...d.data() })); if (screen === 'admin') renderAdmin(); });
  db.collection('config').doc('app').onSnapshot(d => { if (d.exists && d.data().ver && d.data().ver !== APP_VERSION) showAppUpdatePopup(d.data().ver, d.data().notes, d.data().autoSec); });
}

auth.onAuthStateChanged(async fbUser => {
  if (!fbUser) {
    localStorage.removeItem('lv_has_uid');
    await leaveAgora(); detachListeners(); me = null; pendingGoogleUser = null; cur = null; mini = false; screen = 'lobby'; dailyPopupChecked = false;
    return render();
  }
  localStorage.setItem('lv_has_uid', '1');
  try {
    const userRef = db.collection('users').doc(fbUser.uid);
    const snap = await userRef.get();
    if (!snap.exists) {
      window.__hideSplash?.();
      return openGoogleOnboard(fbUser);
    }
    const d = snap.data();
    if (d.deleted) { await auth.signOut(); return toast('This account has been deleted'); }
    const upd = { online: navigator.onLine, lastSeen: Date.now() };
    if (!d.email && fbUser.email) upd.email = fbUser.email;
    if ((fbUser.uid === ADMIN_UID || String(fbUser.email || '').toLowerCase() === ADMIN_EMAIL) && d.role !== 'agent') { upd.role = 'agent'; upd.sellerTier = 'senior'; }
    userRef.update(upd).catch(() => {});
    attachListeners(fbUser.uid);
    setTimeout(() => ensureAgoraSDK(), 900);
  } catch (e) { toast('Login error: ' + (e.message || e)); window.__hideSplash?.(); }
});
auth.getRedirectResult().catch(() => {});

function handleOfflineState() {
  const ov = $('#offlineOverlay'); if (ov) ov.hidden = navigator.onLine;
  if (!navigator.onLine && me) {
    if (cur) { const r = room(cur); if (r) { const nx = (r.seats || []).map(s => s && s.uid === me.uid ? null : s), vm = { ...(r.viewerMap || {}) }; delete vm[me.uid]; db.collection('rooms').doc(r.id).update({ seats: nx, viewerMap: vm }).catch(() => {}); } leaveAgora(); cur = null; mini = false; screen = 'lobby'; }
    db.collection('users').doc(me.uid).update({ online: false, lastSeen: Date.now() }).catch(() => {});
    $('#reconnectModal')?.classList.add('show');
    render();
  } else if (navigator.onLine && me) {
    $('#reconnectModal')?.classList.remove('show');
    detectNetworkCountry();
    db.collection('users').doc(me.uid).update({ online: true, lastSeen: Date.now() }).catch(() => {});
  }
}
window.addEventListener('online', handleOfflineState);
window.addEventListener('offline', handleOfflineState);
function markOfflineOnExit() {
  if (!me) return;
  db.collection('users').doc(me.uid).update({ online: false, lastSeen: Date.now() }).catch(() => {});
  if (cur) { const r = room(cur); if (r) { const nx = (r.seats || []).map(s => s && s.uid === me.uid ? null : s), vm = { ...(r.viewerMap || {}) }; delete vm[me.uid]; db.collection('rooms').doc(r.id).update({ seats: nx, viewerMap: vm }).catch(() => {}); } }
}
window.addEventListener('pagehide', markOfflineOnExit);
window.addEventListener('beforeunload', markOfflineOnExit);

async function fetchAgoraToken(channel, uidNum) { try { const r = await fetch(`${AGORA_TOKEN_URL}?channel=${encodeURIComponent(channel)}&uid=${uidNum}`, { cache: 'no-store' }); if (r.ok) { const d = await r.json(); if (d?.token) return d.token; } } catch {} return null; }
async function joinAgoraChannel(roomId) {
  if (!roomId || !me) return;
  await ensureAgoraSDK();
  if (typeof AgoraRTC === 'undefined' || !AGORA_APP_ID) return;
  if (agoraJoinedRoom === roomId && agoraClient && agoraClient.connectionState !== 'DISCONNECTED') return;
  await leaveAgora();
  try {
    agoraClient = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
    agoraClient.enableAudioVolumeIndicator();
    agoraClient.on('volume-indicator', vols => {
      activeSpeakers = {};
      vols.forEach(v => {
        if (v.level > 8) {
          if (v.uid === 0 || Number(v.uid) === Number(me?.num)) activeSpeakers[myUidSafe()] = true;
          else { const st = (room(cur)?.seats || []).find(s => s && Number(s.num || 0) === Number(v.uid)); if (st) activeSpeakers[st.uid] = true; }
        }
      });
      if (screen === 'room' && cur) syncSpeakingRings();
    });
    agoraClient.on('user-published', async (u, m) => {
      if (m === 'audio') { await agoraClient.subscribe(u, m); if (!roomAudioMuted) u.audioTrack?.play(); }
    });
    const uidNum = Math.max(1000, Number(me.num) || Math.floor(Math.random() * 900000 + 10000)), ch = 'lusi_' + roomId;
    const tok = await fetchAgoraToken(ch, uidNum);
    await agoraClient.join(AGORA_APP_ID, ch, tok, uidNum);
    agoraJoinedRoom = roomId;
  } catch (e) { console.warn('Agora join:', e); agoraJoinedRoom = null; }
}
function applyRoomAudioMute() { try { (agoraClient?.remoteUsers || []).forEach(u => { if (!u.audioTrack) return; if (roomAudioMuted) u.audioTrack.stop(); else u.audioTrack.play(); }); } catch {} }
function myUidSafe() { return me?.uid || ''; }
function syncSpeakingRings() { const r = room(cur); if (!r) return; $$('#stage .seatw').forEach((w, idx) => { const s = (r.seats || [])[idx], c = w.querySelector('.circ'); if (c && s) c.classList.toggle('speaking', !!(s.mic && activeSpeakers[s.uid])); }); }
async function publishAgoraMic() {
  if (location.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(location.hostname)) throw new Error('HTTPS required');
  await ensureAgoraSDK();
  if (!agoraClient || agoraJoinedRoom !== cur || agoraClient.connectionState === 'DISCONNECTED') await joinAgoraChannel(cur);
  if (!agoraClient || agoraJoinedRoom !== cur) throw new Error('Agora unavailable');
  if (!localAudioTrack) localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack({ AEC: true, ANS: true });
  await agoraClient.publish([localAudioTrack]);
}
async function unpublishAgoraMic() { try { if (localAudioTrack) { if (agoraClient && agoraJoinedRoom) await agoraClient.unpublish([localAudioTrack]).catch(() => {}); localAudioTrack.stop(); localAudioTrack.close(); localAudioTrack = null; } } catch {} }
async function leaveAgora() { await unpublishAgoraMic(); try { if (localMusicTrack) { localMusicTrack.stopProcessAudioBuffer(); localMusicTrack.close(); localMusicTrack = null; } } catch {} try { if (agoraClient && agoraJoinedRoom) await agoraClient.leave(); } catch {} agoraClient = null; agoraJoinedRoom = null; }

function bannerSlidesHTML() { return `<div class="ban-track">${CAROUSEL_SLIDES.map(s => `<div class="ban-slide"><img class="ban-img" src="${s.img}" alt="${esc(s.alt)}"></div>`).join('')}</div><span class="bdots">${CAROUSEL_SLIDES.map((_, i) => `<i class="${i === banI ? 'on' : ''}" data-bdot="${i}"></i>`).join('')}</span>`; }
function syncBannerEl(el) { if (!el) return; const tr = el.querySelector('.ban-track'); if (tr) tr.style.transform = `translateX(-${banI * 25}%)`; el.querySelectorAll('.bdots i').forEach((d, i) => d.classList.toggle('on', i === banI)); }
function syncAllBanners() { syncBannerEl($('#hban')); syncBannerEl($('#profAnn')); }
function openViralAgencyParty() { const viral = rooms.find(r => r.luckyBox?.active) || rooms.find(r => { const h = findUser(r.host); return h && (h.role === 'agent' || isAdmin(h)); }) || rooms[0]; if (viral) return joinRoom(viral.id); toast('No active agency party yet!'); }
function handleBannerAction(idx) { const act = CAROUSEL_SLIDES[idx]?.action; if (act === 'task') return goScreen('task'); if (act === 'viralAgency') return openViralAgencyParty(); if (act === 'spin') return goScreen('spin'); if (act === 'invite') return goScreen('invite'); }
function mountBanner(el) { if (!el) return; if (!el.querySelector('.ban-track')) { el.innerHTML = bannerSlidesHTML(); bindBannerSwipe(el); } syncBannerEl(el); }
function bindBannerSwipe(el) {
  if (!el || el.dataset.bound) return; el.dataset.bound = '1'; let sx = 0, sy = 0, dx = 0, trk = false, drg = false, pid = null;
  el.addEventListener('pointerdown', e => { if (e.target.closest('[data-bdot]')) return; pid = e.pointerId; sx = e.clientX; sy = e.clientY; dx = 0; trk = true; drg = false; banPausedUntil = Date.now() + 4500; el.querySelector('.ban-track')?.classList.add('dragging'); });
  el.addEventListener('pointermove', e => { if (!trk || e.pointerId !== pid) return; dx = e.clientX - sx; if (!drg && Math.abs(e.clientY - sy) > Math.abs(dx) && Math.abs(e.clientY - sy) > 10) { trk = false; el.querySelector('.ban-track')?.classList.remove('dragging'); return syncBannerEl(el); } if (Math.abs(dx) > 6) { drg = true; const tr = el.querySelector('.ban-track'), w = el.offsetWidth || 320; if (tr) tr.style.transform = `translateX(${Math.max(-78, Math.min(3, -banI * 25 + (dx / w) * 25))}%)`; } });
  const end = e => { if (!trk || (pid !== null && e.pointerId !== pid)) return; trk = false; pid = null; el.querySelector('.ban-track')?.classList.remove('dragging'); if (Math.abs(dx) > 30) { banI = dx < 0 ? (banI + 1) % CAROUSEL_SLIDES.length : (banI + CAROUSEL_SLIDES.length - 1) % CAROUSEL_SLIDES.length; banPausedUntil = Date.now() + 4000; syncAllBanners(); } else { syncBannerEl(el); if (!drg) { const dot = e.target.closest('[data-bdot]'); if (dot) { banI = Number(dot.dataset.bdot) % CAROUSEL_SLIDES.length; banPausedUntil = Date.now() + 4000; syncAllBanners(); } else handleBannerAction(banI); } } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}

function render() {
  applyLanguage();
  const ov = $('#offlineOverlay'); if (ov) ov.hidden = navigator.onLine;
  if (!me) {
    if (pendingGoogleUser) { show('googleOnboardScreen'); return; }
    if (screen === 'legalDoc') { show('legalDocScreen'); return; }
    if (localStorage.getItem('lv_has_uid') === '1') return;
    ensureLoginVideo(); show('nameScreen'); return;
  }
  ensureTaskData();
  if (cur) {
    const r = room(cur);
    if (!r) { cur = null; leaveAgora(); }
    else if ((r.kicked || []).includes(me.uid)) {
      db.collection('rooms').doc(r.id).update({ kicked: firebase.firestore.FieldValue.arrayRemove(me.uid) }).catch(() => {});
      leaveAgora(); cur = null; mini = false; screen = 'lobby';
      toast('You were kicked from this room');
    }
  }
  paintMini();
  if ((screen === 'lobby' || screen === 'room') && cur && !mini) { renderRoom(); show('roomScreen'); renderLog(); return; }
  if (screen === 'momentCompose') { renderMomentCompose(); show('momentComposeScreen'); return; }
  if (screen === 'sysMsg') { renderSysMsgScreen(); show('sysMsgScreen'); return; }
  if (screen === 'officialNotif') { renderOfficialNotifScreen(); show('officialNotifScreen'); return; }
  if (screen === 'orderMsg') { renderOrderMsgScreen(); show('orderMsgScreen'); return; }
  if (screen === 'spin') { renderSpinScreen(); show('spinScreen'); return; }
  if (screen === 'globalRank') { renderGlobalRankScreen(); show('globalRankScreen'); return; }
  if (screen === 'transfer') { renderTransferScreen(); show('transferScreen'); return; }
  if (screen === 'momentInbox') { renderMomentInbox(); show('momentInboxScreen'); return; }
  if (screen === 'momentDetail') { renderMomentDetail(); show('momentDetailScreen'); return; }
  if (screen === 'support') { renderSupportChat(); show('supportScreen'); return; }
  if (screen === 'roomMusic') { renderRoomMusic(); show('roomMusicScreen'); return; }
  if (screen === 'roomBlock') { renderRoomBlock(); show('roomBlockScreen'); return; }
  if (screen === 'roomSeats') { renderRoomSeats(); show('roomSeatsScreen'); return; }
  if (screen === 'roomAdmin') { renderRoomAdminScreen(); show('roomAdminScreen'); return; }
  if (screen === 'userProfile') { renderUserProfile(); show('userProfileScreen'); return; }
  if (screen === 'report') { renderReportScreen(); show('reportScreen'); return; }
  if (screen === 'securityPin') { renderSecurityPinScreen(); show('securityPinScreen'); return; }
  if (screen === 'setAccPw') { show('setAccPwScreen'); return; }
  if (screen === 'invite') { renderInviteScreen(); show('inviteScreen'); return; }
  if (screen === 'connections') { renderConnections(); show('connectionsScreen'); return; }
  if (screen === 'search') { renderSearch(); show('searchScreen'); return; }
  if (screen === 'create') { show('createScreen'); return; }
  if (screen === 'settings') { renderSettings(); show('settingsScreen'); return; }
  if (screen === 'accountMgr') { renderAccountMgr(); show('accountMgrScreen'); return; }
  if (screen === 'msgSettings') { renderMsgSettings(); show('msgSettingsScreen'); return; }
  if (screen === 'privSettings') { renderPrivSettings(); show('privSettingsScreen'); return; }
  if (screen === 'blocked') { renderBlocked(); show('blockedScreen'); return; }
  if (screen === 'about') { renderAbout(); show('aboutScreen'); return; }
  if (screen === 'legalDoc') { show('legalDocScreen'); return; }
  if (screen === 'deleteAcc') { renderDeleteAcc(); show('deleteAccScreen'); return; }
  if (screen === 'store') { renderStore(); show('storeScreen'); return; }
  if (screen === 'vip') { renderVIP(); show('vipScreen'); return; }
  if (screen === 'agency') { renderAgencyScreen(); show('agencyScreen'); return; }
  if (screen === 'agencyHosts') { renderAgencyHostsScreen(); show('agencyHostsScreen'); return; }
  if (screen === 'agencySubs') { renderAgencySubsScreen(); show('agencySubsScreen'); return; }
  if (screen === 'agencyHostInc') { renderAgencyHostIncScreen(); show('agencyHostIncScreen'); return; }
  if (screen === 'agencySubInc') { renderAgencySubIncScreen(); show('agencySubIncScreen'); return; }
  if (screen === 'agencyOtherInc') { renderAgencyOtherIncScreen(); show('agencyOtherIncScreen'); return; }
  if (screen === 'agencyPolicy') { renderAgencyPolicy(); show('agencyPolicyScreen'); return; }
  if (screen === 'agencyDelete') { renderAgencyDeleteScreen(); show('agencyDeleteScreen'); return; }
  if (screen === 'roomSettings') { if (room(cur)?.host !== me.uid) { screen = 'room'; return render(); } renderRoomSettings(); show('roomSettingsScreen'); return; }
  if (screen === 'coinSeller') { if (!isSeller()) { screen = 'lobby'; return render(); } renderCoinSeller(); show('coinSellerScreen'); return; }
  if (screen === 'level') { renderLevelScreen(); show('levelScreen'); return; }
  if (screen === 'points') { renderPoints(); show('pointsScreen'); return; }
  if (screen === 'pointsDetail') { renderPointsDetail(); show('pointsDetailScreen'); return; }
  if (screen === 'task') { renderTask(); show('taskScreen'); return; }
  if (screen === 'policy') { renderPolicy(); show('policyScreen'); return; }
  if (screen === 'topics') { renderTopicsPage(); show('topicsScreen'); return; }
  if (screen === 'topicRoom') { renderTopicRoom(); show('topicRoomScreen'); return; }
  if (screen === 'dm') { renderDM(); show('dmScreen'); return; }
  if (screen === 'admin') { if (!isAdmin()) { screen = 'lobby'; return render(); } renderAdmin(); show('adminScreen'); return; }
  screen = 'lobby'; renderTabs(); show('lobby');
}

function renderTabs() {
  document.querySelectorAll('.tab').forEach(el => { el.hidden = el.id !== 'tab-' + tab; });
  $$('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const lb = $('#lobby');
  lb.classList.toggle('hero', tab === 'home'); lb.classList.toggle('mom-bg', tab === 'moment');
  lb.classList.toggle('prof', tab === 'profile'); lb.classList.toggle('game', tab === 'game');
  $('#fab').hidden = tab !== 'home';
  const pb = $('#pwaBanner');
  if (pb) pb.hidden = isAppShell();
  if (tab === 'home') renderHome(); if (tab === 'moment') renderMoment(); if (tab === 'inbox') renderInbox(); if (tab === 'game') renderGame(); if (tab === 'profile') renderProfile();
}

function renderHome() {
  $$('#homeSeg button').forEach(b => b.classList.toggle('on', b.dataset.h === homeTab));
  $('#tab-home').classList.toggle('follow', homeTab === 'follow');
  const dynCountries = [...COUNTRIES], seenC = new Set(dynCountries.map(c => c.code));
  if (detectedCountry && !seenC.has(detectedCountry)) { seenC.add(detectedCountry); dynCountries.splice(1, 0, { code: detectedCountry, name: detectedCountryName || countryName(detectedCountry), flag: countryFlagEmoji(detectedCountry) }); }
  rooms.forEach(r => { const rc = String(r.country || '').toUpperCase(); if (rc && !seenC.has(rc)) { seenC.add(rc); dynCountries.push({ code: rc, name: countryName(rc), flag: countryFlagEmoji(rc) }); } });
  $('#flags').innerHTML = dynCountries.map(c => `<button class="chip ${c.code === country ? 'on' : ''}" data-country="${c.code}">${c.code === 'ALL' ? t('all') : c.flag + ' ' + esc(c.name)}</button>`).join('');
  mountBanner($('#hban'));
  const list = rooms.filter(r => homeTab === 'follow' ? follows.includes(r.host) : (country === 'ALL' || String(r.country || '').toUpperCase() === country))
    .sort((a, b) => { const cb = activePeopleCount(b), ca = activePeopleCount(a); return cb !== ca ? cb - ca : (b.views || 0) - (a.views || 0); });
  const cards = list.map(roomCard);
  const gb = `<div class="gban" data-open="spin" role="button"><img src="${ASSETS_NEW.gameRankBan}" alt="Game Betting Rank"></div>`;
  const ib = `<div class="inv-home-ban" data-open="invite" role="button"><img src="${ASSETS_NEW.inviteBan}" alt="Invitation Event"></div>`;
  $('#roomList').innerHTML = homeTab === 'follow' ? (cards.join('') || `<p class="hint">${t('no_follow_rooms')}</p>`) : (list.length ? [...cards.slice(0, 2), gb, ...cards.slice(2, 4), ib, ...cards.slice(4)].join('') : `<p class="hint" style="background:rgba(255,255,255,.88);border-radius:16px">${t('no_rooms')}</p>${gb}${ib}`);
}

function fitRoomFrame(url) {
  if (!url) return '';
  if (url.includes('res.cloudinary.com/') && url.includes('/image/upload/') && !url.includes('e_trim')) {
    return url.replace('/image/upload/', '/image/upload/e_trim,f_auto,q_auto:eco,w_320,c_limit/');
  }
  return url;
}

function roomCard(r) {
  const seated = (r.seats || []).filter(Boolean), ppl = activePeopleCount(r), isMe = r.host === me.uid, f = follows.includes(r.host), tag = TAGS.includes(r.tag) ? r.tag : 'Chatting', img = optImg(r.cover || r.bg, 200);
  const hU = findUser(r.host), rFr = r.roomFrameImg || getActiveRoomFrameImg(hU);
  return `<div class="rc tg-${tag} ${rFr ? 'has-rframe' : ''}" ${rFr ? `style="background-image:url('${esc(fitRoomFrame(rFr))}')"` : ''} data-join="${r.id}" role="button"><div class="rcov" style="${img ? `background-image:url('${esc(img)}')` : ''}">${img ? '' : esc((r.name || '?')[0].toUpperCase())}</div><div class="rmid2"><b class="rtt">${r.pass ? '🔒 ' : ''}${flagOf(r.country)} ${esc(r.name)}</b><div class="rmeta"><span class="rtag">${tag}</span><span class="rav">${seated.slice(0, 6).map(s => avatarHTML(s.avatar, s.name)).join('')}<i class="cnt">${ppl}</i></span></div></div><span class="rhot"><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span> ${ppl}</span>${isMe ? '' : `<button class="rfol ${f ? 'on' : ''}" data-follow="${esc(r.host)}">${f ? '✓' : '+'}</button>`}</div>`;
}

function momentImgsHTML(m) {
  const imgs = (Array.isArray(m.imgs) && m.imgs.length) ? m.imgs.slice(0, 2) : (m.img ? [m.img] : []);
  if (!imgs.length) return '';
  if (imgs.length === 2) return `<div class="mimg-grid">${imgs.map(u => `<img data-mm-full="${esc(u)}" src="${esc(optImg(u, 420))}" alt="Moment">`).join('')}</div>`;
  return `<img class="mimg" data-mm-full="${esc(imgs[0])}" src="${esc(optImg(imgs[0], 640))}" alt="Moment">`;
}

function topicStripHTML() { return TOPICS.map(tp => `<button class="tpchip" data-topic-enter="${tp.id}"><span class="tpico"><img src="${tp.img}" alt=""></span><span><b>${esc(tp.title)}</b><small># Join</small></span></button>`).join(''); }
function renderMoment() {
  $$('#momentSeg button').forEach(b => b.classList.toggle('on', b.dataset.ms === momentTab)); $('#mTopics').innerHTML = topicStripHTML();
  const list = moments.filter(m => momentTab === 'all' || follows.includes(m.uid));
  $('#momentList').innerHTML = list.length ? list.map(m => {
    const tp = TOPICS.find(x => x.id === m.topicId) || TOPICS[1], liked = (m.likes || []).includes(me.uid);
    return `<div class="mcard"><div class="mhd">${avatarHTML(m.avatar, m.name, 'sm')}<div class="grow" data-open-up="${esc(m.uid)}" style="cursor:pointer"><b>${esc(m.name)}</b><small>${flagOf(m.country || 'ET')}</small></div><button class="m-more-btn" data-open-up="${esc(m.uid)}" aria-label="options">⋯</button></div><span class="mtag" data-topic-enter="${tp.id}"># ${esc(tp.title)} &gt;</span><p class="mtxt" data-open-moment="${m.id}">${esc(m.text)}</p>${momentImgsHTML(m)}<div class="mft"><span>${stamp(m.time).slice(5, 16)}</span><div class="macts"><button data-open-moment="${m.id}">💬 ${m.commentCount || 0}</button><button class="${liked ? 'liked' : ''}" data-like-moment="${m.id}">${liked ? '❤️' : '🤍'} ${(m.likes || []).length}</button><button data-share-moment="${m.id}">↗</button></div></div></div>`;
  }).join('') : '<p class="hint">No Moments yet — Tap ✏️ to post!</p>';
}
function renderMomentCompose() {
  const curTp = $('#mmTopic').value || TOPICS[0].id;
  $('#mmPreview').innerHTML = pendingMomentImgs.map((u, idx) => `<div class="mc-thumb"><img src="${esc(optImg(u, 240))}" alt="Moment"><button type="button" class="mc-rem" data-mc-rem="${idx}">✕</button></div>`).join('');
  const addBox = $('#mmAddBox'); if (addBox) addBox.hidden = pendingMomentImgs.length >= 2;
  const hint = $('#mmPhotoHint'); if (hint) hint.textContent = `${pendingMomentImgs.length} / 2 photos selected`;
  $('#mmTextCount').textContent = String(($('#mmText').value || '').length);
  $('#mmTopicPills').innerHTML = TOPICS.map(tp => `<button type="button" class="${tp.id === curTp ? 'on' : ''}" data-mc-tp="${tp.id}">#${esc(tp.title)}</button>`).join('');
}
function renderTopicsPage() { $('#topicsList').innerHTML = TOPICS.map(tp => `<div class="tprow-card"><div class="tprow-ico"><img src="${tp.img}" alt=""></div><div class="tprow-mid"><b>${esc(tp.title)}</b><p>${esc(tp.desc)}</p></div><button class="tp-ent" data-topic-enter="${tp.id}">Enter</button></div>`).join(''); }
function openTopicRoom(id) { activeTopicId = id; if (unsubTopic) { unsubTopic(); unsubTopic = null; } unsubTopic = db.collection('topicPosts').doc(id).collection('posts').orderBy('time', 'desc').limit(50).onSnapshot(s => { topicPostsMap[id] = s.docs.map(d => ({ id: d.id, ...d.data() })); if (screen === 'topicRoom' && activeTopicId === id) renderTopicRoom(); }); goScreen('topicRoom'); }
function renderTopicRoom() { const tp = TOPICS.find(x => x.id === activeTopicId) || TOPICS[0], posts = topicPostsMap[tp.id] || []; $('#trTitle').textContent = tp.title; $('#trDesc').innerHTML = `<b># ${esc(tp.title)}</b><small>${esc(tp.desc)}</small>`; $('#trFeed').innerHTML = posts.length ? posts.map(p => `<div class="mcard"><div class="mhd">${avatarHTML(p.avatar, p.name, 'sm')}<div class="grow"><b>${esc(p.name)}</b><small>${chatTime(p.time)}</small></div></div><p class="mtxt">${esc(p.text)}</p></div>`).join('') : '<p class="hint">Be the first to share!</p>'; }
function renderMomentInbox() { const mine = moments.filter(m => m.uid === myUidSafe()); $('#momentInboxBody').innerHTML = mine.length ? mine.map(m => `<div class="card row" style="cursor:pointer" data-open-moment="${m.id}"><div class="grow"><b>${esc(m.text || 'Photo Moment')}</b><small>💬 ${m.commentCount || 0} Comments · ❤️ ${(m.likes || []).length} Likes</small></div><span>›</span></div>`).join('') : '<p class="hint">No comments on your moments yet</p>'; }
function openMomentDetail(mId) { viewingMomentId = mId; goScreen('momentDetail'); }
async function renderMomentDetail() {
  const m = moments.find(x => x.id === viewingMomentId); if (!m) { $('#momentDetailBody').innerHTML = '<p class="hint">Post not found</p>'; return; }
  const tp = TOPICS.find(x => x.id === m.topicId) || TOPICS[1], liked = (m.likes || []).includes(me.uid), isFol = follows.includes(m.uid);
  const cSnap = await db.collection('moments').doc(m.id).collection('comments').orderBy('time', 'asc').get();
  const coms = cSnap.docs.map(d => d.data());
  $('#momentDetailBody').innerHTML = `<div class="mcard"><div class="mhd">${avatarHTML(m.avatar, m.name, 'sm')}<div class="grow" data-open-up="${esc(m.uid)}"><b>${esc(m.name)}</b><small>${flagOf(m.country || 'ET')}</small></div>${m.uid === me.uid ? '' : `<button class="mini ${isFol ? 'on' : ''}" data-follow="${esc(m.uid)}">${isFol ? '✓ Following' : 'Follow'}</button>`}</div><p class="mtxt">${esc(m.text)}</p>${momentImgsHTML(m)}<small>${stamp(m.time).slice(5, 16)}</small></div><div class="tprow-card" data-topic-enter="${tp.id}" style="cursor:pointer"><div class="tprow-ico"><img src="${tp.img}" alt=""></div><div class="tprow-mid"><b>${esc(tp.title)}</b><small>${esc(tp.desc)}</small></div><button class="tp-ent">Enter</button></div><div class="card"><b>Comment ${coms.length}</b><div style="margin-top:8px">${coms.map(c => `<div class="row" style="padding:8px 0;border-bottom:1px solid #f0f2f6;align-items:flex-start">${avatarHTML(c.avatar || '', c.name, 'sm')}<div class="grow"><b>${esc(c.name)}</b><p style="font-size:14px;margin:2px 0">${esc(c.text)}</p><small>${chatTime(c.time)}</small></div></div>`).join('') || '<small>No comments yet</small>'}</div></div>`;
  const lb = $('#mdLikeBtn'); if (lb) { lb.innerHTML = `${liked ? '❤️' : '🤍'} <span>${(m.likes || []).length}</span>`; lb.classList.toggle('liked', liked); }
}

function renderSysMsgScreen() {
  const list = [...(me.notifs || [])].sort((a, b) => (b.time || 0) - (a.time || 0));
  if (list.some(n => n.unread)) updMe({ notifs: list.map(n => ({ ...n, unread: false })) }).catch(() => {});
  $('#sysMsgBody').innerHTML = list.length ? list.map(n => `<div class="sys-ts">${stamp(n.time)}</div><div class="card"><b style="display:block;margin-bottom:4px">${esc(n.title)}</b><p style="font-size:13.5px;color:#4b5563;line-height:1.5">${esc(n.body)}</p>${n.leaveHostUid ? `<button class="btn ghostbtn" style="margin-top:10px;color:#1c1f24" data-rej-leave="${esc(n.leaveHostUid)}" data-nid="${esc(n.id)}">Reject</button>` : ''}</div>`).join('') : '<div class="center" style="padding:70px 20px"><div style="font-size:52px">🐘</div><p class="hint">No system messages yet</p></div>';
}
function renderOfficialNotifScreen() {
  $('#officialNotifBody').innerHTML = `<div class="scam-ban"><small style="color:#93c5fd">OFFICIAL ANNOUNCEMENT</small><h2 style="color:#fff;margin-top:4px">Beware of Scams</h2></div><div class="scam-rules"><p><b>1. Be wary of strangers:</b> Do not easily trust requests or demands from strangers. Confirm with your direct admins or official CS first.</p><br><p><b>2. Handle payment matters with care:</b> Do not accept private suspicious payments to prevent fraud.</p><br><p><b>3. Click on links with caution:</b> Avoid phishing links from unknown sources.</p><br><p><b>4. Confirm official messages:</b> Official support: <span style="color:#67e8f9">${esc(ADMIN_EMAIL)}</span></p><br><p><b>5. Timely Reporting:</b> Report any fraudulent behavior promptly on the platform.</p></div>`;
}
function renderOrderMsgScreen() {
  const mine = withdrawals.filter(w => w.uid === me.uid);
  $('#orderMsgBody').innerHTML = mine.length ? mine.map(w => `<div class="card"><div class="adm-top"><b>${esc(w.method)} (${esc(w.currency)})</b><span class="st-pill ${w.status === 'success' ? 'st-ok' : 'st-proc'}">${w.status}</span></div><small>${stamp(w.createdAt)} · Receipt: ${esc(w.id)}</small><div style="margin-top:6px;font-weight:600;color:#ff7a00">-${fmt(w.points)} ${DMND_HTML} ➜ ${Number(w.netLocal || 0).toFixed(2)} ${esc(w.currency)}</div></div>`).join('') : '<div class="center" style="padding:84px 20px"><div style="font-size:64px">🐘</div><p class="hint">No content yet</p></div>';
}

const GCOIN_WEEKLY_AMT = [100, 200, 300, 400, 500, 800, 1000];
function openDailySignModal(claimedAmt = 0) {
  const today = agencyDayKey(), dayIdx = Number(me.gcoinDayIdx || 0) % 7, gClaimed = me.gcoinLastDay === today;
  if (claimedAmt > 0) {
    $('#dailySignBody').innerHTML = `<h2 style="color:#fff">Sign in successfully</h2><small style="color:rgba(255,255,255,.9)">Collect more coins tomorrow</small><div class="dsign-inner"><div style="font-size:34px;font-weight:800;color:#7c3aed;margin:8px 0">🟣 + ${claimedAmt}</div><p style="font-size:12.5px;color:#4b5563;margin:8px 0">Gcoins can be used to Exchange for coins or Send gifts</p><div class="row"><button class="btn small" style="flex:1;background:#f59e0b" id="dsGoGiftBtn">Send Gift</button><button class="btn small" style="flex:1;background:#eab308" id="dsGoGameBtn">Play Games</button></div></div><button class="xbtn" data-close="dailySignModal" style="margin:10px auto 0">✕</button>`;
  } else {
    $('#dailySignBody').innerHTML = `<h2 style="color:#fff">Daily Sign-in</h2><small style="color:rgba(255,255,255,.9)">Use Gcoins to Exchange for coins · Send gift</small><div class="dsign-inner"><b style="display:block;text-align:left;font-size:14px">Consecutive Check-ins: <span style="color:#7c3aed">${dayIdx}</span> days</b><div class="dsign-grid">${GCOIN_WEEKLY_AMT.map((a, i) => `<div class="dsign-box ${i === 6 ? 'big' : ''} ${i < dayIdx || (i === dayIdx && gClaimed) ? 'done' : i === dayIdx ? 'now' : ''}">${(i < dayIdx || (i === dayIdx && gClaimed)) ? '<span class="dsign-get">GET</span>' : ''}<b style="color:#7c3aed">+ ${a}</b><div>🟣</div><small>Day ${i + 1}</small></div>`).join('')}</div>${gClaimed ? '<button class="btn ghostbtn" data-close="dailySignModal">Already Claimed Today ✓</button>' : `<button class="btn" id="dsClaimTodayBtn" style="background:linear-gradient(90deg,#8b5cf6,#ec4899)">Claim +${GCOIN_WEEKLY_AMT[dayIdx]} Gcoins</button>`}</div><button class="xbtn" data-close="dailySignModal" style="margin:10px auto 0">✕</button>`;
  }
  $('#dailySignModal').classList.add('show');
}/* Lusi v0.12.0 — APP.JS (PART 3/4) */

function openSupportSheet() {
  if (me && !isAdmin()) return openSupportChat();
  $('#msgList').innerHTML = `<div class="card center" style="display:flex;flex-direction:column;gap:10px"><h3>🎧 Lusi Customer Service</h3>${me ? `<button class="btn" id="supChatAdminBtn">💬 Open Support Chat</button>` : ''}<a class="btn teal-btn" href="${SUPPORT_TG}" target="_blank" style="text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px"><img class="ico-sm" src="${TELEGRAM_LOGO}" alt=""> Telegram (@maxvip78)</a><a class="btn pink-btn" href="${SUPPORT_WA}" target="_blank" style="text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px"><img class="ico-sm" src="${WHATSAPP_LOGO}" alt=""> WhatsApp (+251 977006155)</a></div>`;
  $('#msgSheet').classList.add('show');
}
function openSupportChat() {
  if (!me) return openSupportSheet();
  const adm = getAdminUser();
  if (isAdmin()) return openDM(adm.uid);
  const key = dmKey(me.uid, adm.uid);
  db.collection('dms').doc(key).set({ participants: [me.uid, adm.uid].sort(), [`unread.${me.uid}`]: 0 }, { merge: true }).catch(() => {});
  if (unsubSupMsgs) { unsubSupMsgs(); unsubSupMsgs = null; }
  unsubSupMsgs = db.collection('dms').doc(key).collection('messages').orderBy('time', 'asc').limitToLast(100).onSnapshot(s => {
    supportMsgs = s.docs.map(d => ({ id: d.id, ...d.data() }));
    if (screen === 'support') { renderSupportChat(); const l = $('#supLog'); if (l) l.scrollTop = l.scrollHeight; }
  });
  goScreen('support');
}
function renderSupportChat() {
  const msgs = supportMsgs || []; let lastTs = 0;
  $('#supLog').innerHTML = msgs.length ? msgs.map(m => {
    const isMe = m.from === me.uid; let dv = '';
    if (m.time - lastTs > 300000) { dv = `<div class="dm-ts">${stamp(m.time).slice(5, 16)}</div>`; lastTs = m.time; }
    const c = m.kind === 'img' ? `<img data-mm-full="${esc(m.img)}" src="${esc(optImg(m.img, 540))}">` : m.kind === 'voice' ? `<span class="dm-voice" data-play-voice="${esc(m.audio || '')}">▶ ${m.dur || 2}s 🔊</span>` : esc(m.text);
    return `${dv}<div class="dm-msg ${isMe ? 'me' : ''}">${avatarHTML(isMe ? me.avatar : PROFILE_ICONS.support, isMe ? me.name : 'Lusi Support', 'sm')}<div><div class="dm-bub">${c}</div>${isMe ? '<div class="dm-chk">✓</div>' : ''}</div></div>`;
  }).join('') : `<div class="card center" style="margin:24px auto"><img src="${PROFILE_ICONS.support}" style="width:58px;height:58px;margin:0 auto"><h3>Lusi Support</h3><p class="hint">Send text, photo screenshots, or voice messages directly to Admin!</p></div>`;
  $('#supEmojiBox').innerHTML = DM_EMOJIS.map(e => `<button data-sup-emo="${e}">${e}</button>`).join('');
}
async function sendSupportMsg(payload) {
  const adm = getAdminUser(), key = dmKey(me.uid, adm.uid), now = Date.now();
  const prev = payload.kind === 'img' ? '📷 Support Photo' : payload.kind === 'voice' ? `🎙️ Support Voice ${payload.dur || 2}s` : payload.text;
  supportMsgs = [...supportMsgs, { from: me.uid, to: adm.uid, time: now, ...payload }]; renderSupportChat();
  const l = $('#supLog'); if (l) l.scrollTop = l.scrollHeight;
  const ref = db.collection('dms').doc(key);
  await ref.set({ participants: [me.uid, adm.uid].sort(), lastMsg: prev, lastTime: now, [`unread.${adm.uid}`]: firebase.firestore.FieldValue.increment(1), [`unread.${me.uid}`]: 0 }, { merge: true });
  await ref.collection('messages').add({ from: me.uid, to: adm.uid, time: now, support: true, ...payload });
}

function renderInbox() {
  $$('#inPills button').forEach(b => b.classList.toggle('on', b.dataset.inf === inFilter));
  const lt = (me.notifs || [])[0], unN = (me.notifs || []).filter(n => n.unread).length;
  const sys = [
    ['System Message', 'mail', 'linear-gradient(135deg,#38bdf8,#0284c7)', lt ? lt.body : 'Welcome to Lusi', lt ? lt.time : me.joined, unN, 'data-open="sysMsg"'],
    ['Official Notification', 'bell', 'linear-gradient(135deg,#00c4a7,#009688)', 'Beware of Scams & Official Updates', 0, 0, 'data-open="officialNotif"'],
    ['Order Messages', 'doc', 'linear-gradient(135deg,#fb923c,#ea580c)', 'Withdrawals & Order records', 0, 0, 'data-open="orderMsg"'],
    ['Customer Service', 'head', 'linear-gradient(135deg,#10b981,#059669)', 'Lusi Support · Photo, Voice & Chat', 0, 0, 'data-open-support="1"']
  ].map(([n, k, g, sub, tm, un, attr]) => `<div class="irow" ${attr}><span class="sico" style="background:${g}">${ICONS[k]}</span><div class="imid"><b>${n}<i class="vb">✓</i></b><small>${esc(sub)}</small></div>${tm ? `<span class="itime">${stamp(tm).slice(5, 16)}</span>` : ''}${un > 0 ? `<i class="ubd">${un}</i>` : ''}</div>`).join('');
  const adm = getAdminUser(), pwd = withdrawals.filter(w => w.status === 'processing');
  const admWd = isAdmin() ? `<div class="irow adm-wd" data-open="admin"><span class="sico" style="background:linear-gradient(135deg,#ef4444,#b91c1c)">🧾</span><div class="imid"><b>Withdraw Message <span class="pin-tag">Admin Receipt Box</span></b><small>${pwd.length ? `⏳ ${pwd[0].fullName} (ID:${pwd[0].num}) · 📞${pwd[0].phone} · ${fmt(pwd[0].points)} 💎` : 'No pending receipts'}</small></div>${pwd.length ? `<i class="ubd">${pwd.length}</i>` : ''}</div>` : '';
  const admTh = dmThreads.find(th => (th.participants || []).includes(adm.uid)), admUn = (admTh?.unread?.[me.uid]) || 0;
  const pinAdm = !isAdmin() ? `<div class="irow adm-pin" data-dm-open="${esc(adm.uid)}">${avatarHTML(adm.avatar, adm.name, 'sm')}<div class="imid"><b>📌 ${esc(adm.name)} <span class="pin-tag">Official Coin Seller</span></b><small>${esc(admTh?.lastMsg || 'Tap to buy coins / send Binance receipt')}</small></div>${admTh?.lastTime ? `<span class="itime">${chatTime(admTh.lastTime)}</span>` : ''}${admUn > 0 ? `<i class="ubd">${admUn}</i>` : ''}</div>` : '';
  const rows = dmThreads.map(th => { const pid = (th.participants || []).find(p => p !== me.uid) || me.uid; if (!isAdmin() && pid === adm.uid) return null; if ((me.blocked || []).includes(pid)) return null; const pr = findUser(pid) || { uid: pid, name: 'User', avatar: '' }; return { uid: pid, name: pr.name, avatar: pr.avatar || '', last: th.lastMsg || '', time: th.lastTime || Date.now(), unread: th.unread?.[me.uid] || 0 }; }).filter(c => c && (inFilter === 'all' || c.unread > 0)).map(c => `<div class="irow" data-dm-open="${esc(c.uid)}">${avatarHTML(c.avatar, c.name, 'sm')}<div class="imid"><b>${esc(c.name)}</b><small>${esc(c.last)}</small></div><span class="itime">${chatTime(c.time)}</span>${c.unread > 0 ? `<i class="ubd">${c.unread}</i>` : ''}</div>`).join('');
  $('#inList').innerHTML = sys + admWd + pinAdm + rows;
}

function openDM(pid) {
  if (!pid || pid === me.uid) return toast('Cannot chat with yourself');
  const peer = findUser(pid) || (pid === ADMIN_UID ? getAdminUser() : null); if (!peer) return toast('User not found');
  activePeerUid = pid; const key = dmKey(me.uid, pid);
  db.collection('dms').doc(key).set({ participants: [me.uid, pid].sort(), [`unread.${me.uid}`]: 0 }, { merge: true }).catch(() => {});
  if (unsubDmMsgs) { unsubDmMsgs(); unsubDmMsgs = null; }
  unsubDmMsgs = db.collection('dms').doc(key).collection('messages').orderBy('time', 'asc').limitToLast(100).onSnapshot(s => { activeDmMsgs = s.docs.map(d => ({ id: d.id, ...d.data() })); if (screen === 'dm' && activePeerUid === pid) { renderDM(); const l = $('#dmLog'); if (l) l.scrollTop = l.scrollHeight; } });
  if (cur && !mini) { mini = true; backStack.push('room'); } else if (screen !== 'dm') backStack.push(screen);
  screen = 'dm'; render();
}
function renderDM() {
  const peer = findUser(activePeerUid) || getAdminUser(), msgs = activeDmMsgs || [], onl = isUserOnline(peer);
  const intScore = Math.max(1, msgs.length);
  $('#dmTitle').textContent = `${peer.name} ˄`;
  $('#dmStatus').innerHTML = onl ? '<i style="color:#22c55e">●</i> Online' : '<i style="color:#9ca3af">●</i> Offline';
  $('#dmIntVal').textContent = String(intScore);
  $('#dmIn').placeholder = `Sending to ${peer.name}`;
  const waBar = (isSeller(peer) && peer.phone) ? `<div style="margin-top:4px;display:flex;align-items:center;gap:6px"><a href="https://wa.me/${String(peer.phone).replace(/\D/g, '')}" target="_blank" style="padding:2px 9px;border-radius:10px;background:#ecfdf5;border:1px solid #86efac;color:#15803d;font-size:11px;font-weight:600;text-decoration:none">📱 WhatsApp: ${esc(peer.phone)}</a><button class="copy" data-copy-num="${esc(peer.phone)}">Copy</button></div>` : '';
  $('#dmPeerRow').innerHTML = `${avatarHTML(peer.avatar, peer.name, 'sm', getActiveFrameImg(peer))}<div class="dm-peer-info"><b>${esc(peer.name)} ${getAgencyBadgesHTML(peer)}</b><div class="dm-peer-sub">${idBadgeHTML(peer)}<button class="copy" data-copy-num="${peer.num || ''}">📋</button><span>${flagOf(peer.country || 'ET')}</span>${ageTagHTML(peer)}</div>${waBar}</div><button class="dm-prof-btn" data-open-up="${esc(peer.uid)}">Profile ›</button>`;
  const albEl = $('#dmAlbumRow'), alb = (isSeller(peer) && Array.isArray(peer.album)) ? peer.album.filter(Boolean).slice(0, 4) : [];
  if (alb.length) { albEl.hidden = false; albEl.innerHTML = alb.map(u => `<img data-mm-full="${esc(u)}" src="${esc(optImg(u, 220))}" alt="Album">`).join(''); } else albEl.hidden = true;
  const pr = rooms.find(r => r.host === peer.uid || (r.seats || []).some(s => s && s.uid === peer.uid)), inv = $('#dmInviteRow');
  if (pr) { inv.hidden = false; inv.innerHTML = `<span>🎙️ In <b>${esc(pr.name)}</b></span><button data-join="${pr.id}">Join ›</button>`; } else inv.hidden = true;
  let lastTs = 0;
  $('#dmLog').innerHTML = msgs.length ? msgs.map(m => {
    const isMe = m.from === me.uid; let dv = '';
    if (m.time - lastTs > 300000) { dv = `<div class="dm-ts">${stamp(m.time).slice(5, 16)}</div>`; lastTs = m.time; }
    if (m.kind === 'transfer') {
      return `${dv}<div class="dm-msg ${isMe ? 'me' : ''}">${avatarHTML(isMe ? me.avatar : peer.avatar, isMe ? me.name : peer.name, 'sm')}<div class="dm-tr-card"><div class="dm-tr-top"><div class="dm-tr-ico">⇄</div><div><div class="dm-tr-amt">${fmt(m.coins)}</div><div class="dm-tr-sub">${isMe ? 'You initiated a transfer' : 'Coins received!'}</div></div></div><div class="dm-tr-foot">Transfer to ${m.method === 'coinseller' ? 'Coinseller wallet' : 'user wallet'}</div></div></div>`;
    }
    const c = m.kind === 'img' ? `<img data-mm-full="${esc(m.img)}" src="${esc(optImg(m.img, 540))}">` : m.kind === 'voice' ? `<span class="dm-voice" data-play-voice="${esc(m.audio || '')}">▶ ${m.dur || 2}s 🔊</span>` : m.kind === 'gift' ? `<div>🎁 Sent <b>${esc(m.giftName)}</b> ${m.giftIco || ''} (🪙 ${fmt(m.coins)})</div>` : esc(m.text);
    return `${dv}<div class="dm-msg ${isMe ? 'me' : ''}">${avatarHTML(isMe ? me.avatar : peer.avatar, isMe ? me.name : peer.name, 'sm')}<div><div class="dm-bub">${c}</div>${isMe ? '<div class="dm-chk">✓</div>' : ''}</div></div>`;
  }).join('') : `<p class="hint">Say hello to ${esc(peer.name)} 👋</p>`;
  $('#dmQuickChips').innerHTML = DM_QUICK.map(q => `<button data-dm-quick="${esc(q)}">${esc(q)}</button>`).join('');
  $('#dmEmojiBox').innerHTML = DM_EMOJIS.map(e => `<button data-dm-emo="${e}">${e}</button>`).join('');
}
async function sendDM(payload) {
  if (!activePeerUid) return;
  const key = dmKey(me.uid, activePeerUid), now = Date.now(), prev = payload.kind === 'img' ? '📷 Photo' : payload.kind === 'voice' ? `🎙️ Voice ${payload.dur || 2}s` : payload.kind === 'transfer' ? `🪙 Transfer ${fmt(payload.coins)}` : payload.kind === 'gift' ? `🎁 ${payload.giftName}` : payload.text;
  activeDmMsgs = [...activeDmMsgs, { from: me.uid, to: activePeerUid, time: now, ...payload }]; renderDM();
  const l = $('#dmLog'); if (l) l.scrollTop = l.scrollHeight;
  const ref = db.collection('dms').doc(key);
  await ref.set({ participants: [me.uid, activePeerUid].sort(), lastMsg: prev, lastTime: now, [`unread.${activePeerUid}`]: firebase.firestore.FieldValue.increment(1), [`unread.${me.uid}`]: 0 }, { merge: true });
  await ref.collection('messages').add({ from: me.uid, to: activePeerUid, time: now, ...payload });
}
function openIntimacyModal() {
  const peer = findUser(activePeerUid) || getAdminUser(), score = Math.max(1, (activeDmMsgs || []).length), lv = score >= 1000 ? 5 : score >= 500 ? 4 : score >= 200 ? 3 : score >= 50 ? 2 : 1;
  $('#intimacyBody').innerHTML = `<div class="sheetHd"><button class="cs-q dark-q" data-pm="Intimacy represents relationship closeness. Upgrading unlocks CP & exclusive gifts!">?</button><b>💗 Intimacy Level</b><button class="xbtn" data-close="intimacyModal">✕</button></div><div class="int-hearts">${[1, 2, 3, 4, 5].map(i => `<span style="opacity:${i <= lv ? 1 : .3}">💗<small style="display:inline;font-size:10px">${i}</small></span>`).join('')}</div><div class="lv-pbar"><i style="width:${Math.min(100, Math.round((score / 50) * 100))}%"></i></div><small class="center" style="margin-top:4px">${esc(me.name)} ❤️ ${esc(peer.name)} · ${score} Intimacy</small><div class="card" style="margin:6px 0"><div class="row"><span style="font-size:24px">🎁</span><div class="grow"><b>Send intimacy gifts</b><small>+1 / 100 Coins</small></div><button class="mini on" id="intSendGiftBtn">Go</button></div></div><div class="card" style="margin:0"><div class="row"><span style="font-size:24px">💬</span><div class="grow"><b>Send private messages</b><small>+1 / message</small></div><button class="mini" data-close="intimacyModal">Go</button></div></div><button class="btn pink-btn" data-open-cp="${esc(peer.uid)}">💖 Bind CP Relationship</button>`;
  $('#intimacyModal').classList.add('show');
}

function openFullTransfer() { trUnitsStr = ''; trMethod = 'user'; goScreen('transfer'); }
function renderTransferScreen() {
  const peer = findUser(activePeerUid) || getAdminUser();
  const units = Number(trUnitsStr || 0), totalCoins = units * 1000, myTier = sellerTierOf(me);
  $('#transferScreenBody').innerHTML = `<div class="tr-target"><div style="font-size:13px;font-weight:600;margin-bottom:8px">⇄ Transfer to</div><div class="row">${avatarHTML(peer.avatar, peer.name, 'sm')}<div><b style="color:#fff">${esc(peer.name)}</b><small style="color:rgba(255,255,255,.9)">Lusi ID: ${peer.num || '10000'}</small></div></div></div><div class="card"><div class="row" style="justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #f0f2f6"><div><small>Balance:</small><b style="font-size:20px;color:#ff6b00">🪙 ${fmt(coins())}</b></div><button class="mini" data-open-recharge="1">Recharge &gt;</button></div><div style="font-size:13px;font-weight:600;margin:10px 0 6px"><span style="color:#ef4444">*</span> Sales Method</div><div class="row"><button class="mini ${trMethod === 'user' ? 'on' : ''}" data-tr-meth="user">User (Min 1)</button>${(myTier === 'senior' || isAdmin()) ? `<button class="mini ${trMethod === 'coinseller' ? 'on' : ''}" data-tr-meth="coinseller">Coinseller (Min 100)</button>` : ''}</div><div style="font-size:13px;font-weight:600;margin:12px 0 6px"><span style="color:#ef4444">*</span> Transfer Amount</div><div class="tr-amt-box"><span style="font-size:16px;font-weight:600;color:${trUnitsStr ? '#1c1f24' : '#9ca3af'}">${trUnitsStr || (trMethod === 'coinseller' ? 'Min 100 (100,000 Coins)' : 'Enter multiple of 1')}</span><b>X 1000 🪙</b></div><div style="margin-top:8px;font-size:13px;color:#6b7280">Total amount: <b style="color:#ff6b00">🪙 ${fmt(totalCoins)}</b></div></div><div class="tr-keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map(k => `<button class="tr-kp-btn ${k === 'C' || k === '⌫' ? 'del' : ''}" data-tr-kp="${k}">${k}</button>`).join('')}</div><button class="btn" id="trSubmitGoBtn">Send Coins</button>`;
}
function submitTransferCoins() {
  const peer = findUser(activePeerUid) || getAdminUser();
  const units = Number(trUnitsStr || 0), totalCoins = units * 1000;
  if (!units || units < 1) return toast('Enter amount');
  const myTier = sellerTierOf(me), peerTier = sellerTierOf(peer);
  if (trMethod === 'coinseller') {
    if (myTier !== 'senior' && !isAdmin()) return toast('Senior Seller only!');
    if (units < 100) return toast('Coinseller minimum is 100 (100,000 Coins)!');
  } else if (myTier === 'standard' && peerTier === 'senior') return toast('Seller cannot transfer directly to Senior Seller!');
  const useSellerBal = isSeller() && sellerCoins() >= totalCoins;
  if (!useSellerBal && coins() < totalCoins) return toast('Insufficient Coins!');
  requireSecurityPin(async () => {
    const field = useSellerBal ? 'sellerCoins' : 'coins';
    await updMe({ [field]: firebase.firestore.FieldValue.increment(-totalCoins), seller30d: firebase.firestore.FieldValue.increment(totalCoins) });
    await db.collection('users').doc(peer.uid).update({ [trMethod === 'coinseller' ? 'sellerCoins' : 'coins']: firebase.firestore.FieldValue.increment(totalCoins) });
    propagateAgencyVolume(me.uid, totalCoins, false);
    await sendDM({ kind: 'transfer', coins: totalCoins, method: trMethod });
    playSFX('coin'); goBack(); toast(`✓ Sent ${fmt(totalCoins)} 🪙!`);
  });
}

const BET_STEPS = [50, 100, 200, 500, 1000, 2500, 5000, 10000];
function renderGame() {
  const av = avatarHTML(me.avatar, me.name, '', getActiveFrameImg(me)); $('#gAv').innerHTML = av;
  $('#gAcc').innerHTML = `<div class="gpic">${av}</div><div class="gmi"><div class="gnm"><span class="nm2">${esc(me.name)}</span><span class="gvip">G-VIP <u data-open="vip">VIP</u></span></div><div class="gbal"><span class="bpill bpp"><i>${DMND_HTML}</i><span>${cfmt(points())}</span><button data-open="points">⇄</button></span><span class="bpill bgd"><i>🪙</i><span>${cfmt(coins())}</span><button data-open-recharge="1">+</button></span></div></div>`;
  const sq = gameWins.length ? gameWins.slice(0, 3) : [{ userName: 'Hanu🌺', game: 'Garo Gems', mult: '10x' }, { userName: 'Teshe', game: 'Jungle Delight', mult: '12x' }];
  $('#gSquareList').innerHTML = sq.map(w => { const g = GAMES.find(x => x.n === w.game) || GAMES[0]; return `<div class="gsc-row"><span class="gi"><img src="${esc(g.img)}"></span><p><b>${esc(w.userName)}</b> won <em>${esc(w.mult)}</em> in ${esc(g.n)}!</p><button data-play-game="${esc(g.n)}">Play</button></div>`; }).join('');
  $('#gGrid').innerHTML = GAMES.map(g => `<button class="gt" data-play-game="${esc(g.n)}"><span class="gimg"><img class="greal" src="${esc(g.img)}"><b class="rib lv">PLAY</b></span><span class="gn">${esc(g.n)}</span></button>`).join('');
}
function syncGameAudio() { const bgm = $('#gameBgmPlayer'), spn = $('#gameSpinPlayer'); if (!bgm) return; if (!msgPrefs.sound || !$('#gamePlayModal').classList.contains('show')) { bgm.pause(); if (spn) spn.pause(); } else { const src = GAME_SOUNDS[activeGameName]; if (src) { if (bgm.getAttribute('data-g') !== activeGameName) { bgm.src = src; bgm.setAttribute('data-g', activeGameName); } bgm.volume = 0.55; bgm.play().catch(() => {}); } } }
function playSpinSound() { if (!msgPrefs.sound) return; const spn = $('#gameSpinPlayer'); if (!spn) return; if (!spn.src) spn.src = GAME_SOUNDS.spin; spn.volume = 0.85; spn.currentTime = 0; spn.play().catch(() => {}); }
function closeGamePlayModal() { gameAuto = false; clearTimeout(gameAutoTimer); $('#gpDropdown').hidden = true; $('#gamePlayModal').classList.remove('show'); const bgm = $('#gameBgmPlayer'), spn = $('#gameSpinPlayer'); if (bgm) { bgm.pause(); bgm.currentTime = 0; } if (spn) { spn.pause(); spn.currentTime = 0; } }
function openCoinGame(name) {
  activeGameName = name === 'Jungle Delight' ? 'Jungle Delight' : 'Garo Gems'; jungleFreeSpins = 0; gameAuto = false; clearTimeout(gameAutoTimer);
  $('#roomGamesSheet').classList.remove('show'); $('#gpDropdown').hidden = true;
  const g = GAMES.find(x => x.n === activeGameName) || GAMES[0];
  $('#gpTitle').textContent = `🎰 ${activeGameName}`; $('#gpCoins').textContent = `🪙 ${fmt(coins())}`; $('#gpStage').innerHTML = ''; $('#gpLoading').hidden = false;
  $('#gpLoadScreen').style.backgroundImage = `url('${g.loadImg}')`; $('#gpLoadIcon').src = g.img;
  $('#gamePlayModal .gp-box').style.backgroundImage = `linear-gradient(rgba(10,7,4,.74),rgba(10,7,4,.84)),url('${g.bgImg}')`;
  $('#gamePlayModal').classList.add('show'); syncGameAudio();
  let pct = 1; const iv = setInterval(() => { pct = Math.min(100, pct + 25); $('#gpLoadFill').style.width = pct + '%'; $('#gpLoadPct').textContent = pct < 55 ? `load base config... ${pct}%` : `load game... ${pct}%`; if (pct >= 100) { clearInterval(iv); $('#gpLoading').hidden = true; renderGameStage(0, ''); syncGameAudio(); } }, 65);
}
function renderGameStage(lastWin = 0, msg = '') {
  $('#gpTitle').textContent = `🎰 ${activeGameName}`; $('#gpCoins').textContent = `🪙 ${fmt(coins())}`;
  const isGaro = activeGameName === 'Garo Gems', totCost = isGaro ? (garoEx ? Math.round(activeBet * 1.5) : activeBet) : activeBet;
  const ctrl = `<div class="gp-ctrl"><button class="gp-auto-btn ${gameAuto ? 'on' : ''}" id="gpAutoBtn" title="Auto Spin">⟳</button><div class="gp-bet-box"><button class="gp-pm" id="gpBetDec">−</button><div class="gp-bet-mid"><small>${isGaro ? 'TOTAL BET' : (jungleFreeSpins ? `FREE: ${jungleFreeSpins}` : 'TOTAL BET')}</small><b>${fmt(totCost)}</b></div><button class="gp-pm" id="gpBetInc">+</button><button class="gp-turbo ${gameTurbo ? 'on' : ''}" id="gpTurboBtn">⚡</button></div><button class="gp-spin-btn" id="gpSpinBtn">${jungleFreeSpins ? 'FREE' : 'SPIN'}</button></div>`;
  if (isGaro) {
    const cols = [0, 1, 2].map(c => `<div class="reel-col" id="rc_${c}">${[0, 1, 2].map(r => `<div class="slot-cell"><img src="${GARO_SYMBOLS[(c * 3 + r) % GARO_SYMBOLS.length]}"></div>`).join('')}</div>`).join('');
    const spCol = `<div class="reel-col spec" id="rc_3"><div class="slot-cell">1x</div><div class="slot-cell" style="border-color:#fde047;background:rgba(180,83,9,.6)">10x</div><div class="slot-cell">3x</div></div>`;
    $('#gpStage').innerHTML = `<div class="garo-wheel-peek">🎡 Win multiplier points (top 15x)</div><div class="garo-exbar"><button class="ex-btn ${garoEx ? 'on' : ''}" id="garoExBtn">EX Extra Bets: ${garoEx ? 'ON' : 'OFF'}</button><small style="color:#fde047">${garoEx ? '1x removed!' : '1.5x Bet Mode'}</small></div><div class="slot-4">${cols}${spCol}</div><div class="gp-win-strip" id="gpRes">${esc(msg || (lastWin ? fmt(lastWin) : '0'))}</div>${ctrl}`;
  } else {
    const cols = [0, 1, 2, 3, 4].map(c => `<div class="reel-col" id="rc_${c}">${[0, 1, 2].map(r => `<div class="slot-cell"><img src="${JUNGLE_FRUITS[(c + r) % JUNGLE_FRUITS.length]}"></div>`).join('')}</div>`).join('');
    $('#gpStage').innerHTML = `<div class="slot-5">${cols}</div><div class="gp-win-strip" id="gpRes">${esc(msg || (lastWin ? fmt(lastWin) : (jungleFreeSpins ? `🌟 FREE SPINS: ${jungleFreeSpins}` : '0')))}</div>${ctrl}`;
  }
}
function recordGameWin(gName, winAmt, mult) {
  if (winAmt > 0) {
    inflightCoinDelta += winAmt;
    db.collection('users').doc(me.uid).update({ coins: firebase.firestore.FieldValue.increment(winAmt) }).finally(() => { inflightCoinDelta -= winAmt; });
    playSFX('win');
    if (mult >= 4) { db.collection('gameWins').add({ uid: me.uid, userName: me.name, game: gName, mult: `${mult}x`, win: winAmt, time: Date.now() }).catch(() => {}); if (cur) db.collection('rooms').doc(cur).update({ lastLucky: { name: me.name, text: `won ${mult}x (${fmt(winAmt)} 🪙) in ${gName}!` } }).catch(() => {}); }
  }
  const gc = $('#gpCoins'); if (gc) gc.textContent = `🪙 ${fmt(coins())}`;
}
function spinTwoGames() {
  const isGaro = activeGameName === 'Garo Gems', cost = isGaro ? (garoEx ? Math.round(activeBet * 1.5) : activeBet) : (jungleFreeSpins > 0 ? 0 : activeBet);
  if (cost > 0 && coins() < cost) { gameAuto = false; clearTimeout(gameAutoTimer); $('#gpAutoBtn')?.classList.remove('on'); toast('Insufficient coins!'); return openRechargeModal(); }
  const btn = $('#gpSpinBtn'); if (btn) { btn.disabled = true; btn.textContent = 'SPIN...'; }
  if (cost > 0) {
    inflightCoinDelta -= cost; db.collection('users').doc(me.uid).update({ coins: firebase.firestore.FieldValue.increment(-cost) }).finally(() => { inflightCoinDelta += cost; });
    const adminShare = Math.round(cost * 0.75), admUid = getAdminUser().uid;
    if (!isAdmin() && adminShare > 0) db.collection('users').doc(admUid).update({ coins: firebase.firestore.FieldValue.increment(adminShare) }).catch(() => {});
    if (cur) { const r = room(cur); const gc = { ...(r?.gameContributors || {}) }; gc[me.uid] = { uid: me.uid, name: me.name, avatar: me.avatar || '', amt: (gc[me.uid]?.amt || 0) + cost }; updRoom(cur, { gamePot: firebase.firestore.FieldValue.increment(cost), gameContributors: gc }).catch(() => {}); trackRoomBombBonus(cur, cost); }
  } else if (jungleFreeSpins > 0) jungleFreeSpins--;
  const gc = $('#gpCoins'); if (gc) gc.textContent = `🪙 ${fmt(coins())}`; playSpinSound();
  const nCols = isGaro ? 4 : 5, durBase = gameTurbo ? 120 : 280, durStep = gameTurbo ? 55 : 135;
  for (let c = 0; c < nCols; c++) $(`#rc_${c}`)?.classList.add('spinning');
  const roll = Math.random(); let mult = 0, specM = 1;
  if (isGaro) {
    const multPool = garoEx ? [2, 3, 5, 10, 15] : [1, 2, 3, 5, 10, 15], grid = [0, 1, 2].map(() => [0, 1, 2].map(() => GARO_SYMBOLS[Math.floor(Math.random() * GARO_SYMBOLS.length)])); let base = 0;
    if (garoEx) {
      if (roll < 0.005) { const s = GARO_SYMBOLS[0]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 5; specM = 3; }
      else if (roll < 0.045) { const s = GARO_SYMBOLS[2]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 2.5; specM = 2; }
      else if (roll < 0.195) { const s = GARO_SYMBOLS[3]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 1; specM = 3; }
      else if (roll < 0.415) { const s = GARO_SYMBOLS[4]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 1; specM = 2; }
      else { if (grid[0][1] === grid[1][1] && grid[1][1] === grid[2][1]) grid[2][1] = GARO_SYMBOLS[(GARO_SYMBOLS.indexOf(grid[2][1]) + 1) % GARO_SYMBOLS.length]; specM = multPool[Math.floor(Math.random() * multPool.length)]; }
    } else {
      if (roll < 0.004) { const s = GARO_SYMBOLS[0]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 5; specM = 2; }
      else if (roll < 0.029) { const s = GARO_SYMBOLS[2]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 2; specM = 2; }
      else if (roll < 0.129) { const s = GARO_SYMBOLS[3]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 1; specM = 2; }
      else if (roll < 0.569) { const s = GARO_SYMBOLS[4]; grid[0][1] = grid[1][1] = grid[2][1] = s; base = 1; specM = 1; }
      else { if (grid[0][1] === grid[1][1] && grid[1][1] === grid[2][1]) grid[2][1] = GARO_SYMBOLS[(GARO_SYMBOLS.indexOf(grid[2][1]) + 1) % GARO_SYMBOLS.length]; specM = multPool[Math.floor(Math.random() * multPool.length)]; }
    }
    mult = base * specM;
    for (let c = 0; c < 4; c++) setTimeout(() => { const col = $(`#rc_${c}`); if (!col) return; col.classList.remove('spinning'); col.querySelectorAll('.slot-cell').forEach((cell, r) => { cell.innerHTML = c < 3 ? `<img src="${grid[c][r]}">` : (r === 1 ? `${specM}x` : `${multPool[(r + 1) % multPool.length]}x`); }); }, durBase + c * durStep);
    setTimeout(() => { const win = Math.round(activeBet * mult); recordGameWin('Garo Gems', win, mult); const re = $('#gpRes'); if (re) re.textContent = win > 0 ? `🎉 +${fmt(win)} (${base}x×${specM}x)` : '0'; if (btn) { btn.disabled = false; btn.textContent = 'SPIN'; } if (gameAuto && $('#gamePlayModal').classList.contains('show')) gameAutoTimer = setTimeout(spinTwoGames, 360); }, durBase + 3 * durStep + 100);
  } else {
    const grid = [0, 1, 2, 3, 4].map(() => [0, 1, 2].map(() => JUNGLE_FRUITS[Math.floor(Math.random() * JUNGLE_FRUITS.length)]));
    if (roll < 0.004) { const s = JUNGLE_FRUITS[0]; for (let c = 0; c < 5; c++) grid[c][1] = s; mult = 12; }
    else if (roll < 0.026) { const s = JUNGLE_FRUITS[1]; for (let c = 0; c < 4; c++) grid[c][1] = s; mult = 5; }
    else if (roll < 0.146) { const s = JUNGLE_FRUITS[2]; for (let c = 0; c < 3; c++) grid[c][1] = s; mult = 2; }
    else if (roll < 0.526) { const s = JUNGLE_FRUITS[3]; for (let c = 0; c < 3; c++) grid[c][1] = s; mult = 1; }
    else { if (grid[0][1] === grid[1][1] && grid[1][1] === grid[2][1]) grid[2][1] = JUNGLE_FRUITS[4]; }
    if (roll > 0.975 && jungleFreeSpins === 0) jungleFreeSpins += 2;
    for (let c = 0; c < 5; c++) setTimeout(() => { const col = $(`#rc_${c}`); if (!col) return; col.classList.remove('spinning'); col.querySelectorAll('.slot-cell').forEach((cell, r) => { cell.innerHTML = `<img src="${grid[c][r]}">`; }); }, durBase + c * durStep);
    setTimeout(() => { const win = Math.round(activeBet * mult); recordGameWin('Jungle Delight', win, mult); const re = $('#gpRes'); if (re) re.textContent = win > 0 ? `🎉 +${fmt(win)} (${mult}x)` : (jungleFreeSpins ? `🌟 +2 FREE SPINS (${jungleFreeSpins})` : '0'); if (btn) { btn.disabled = false; btn.textContent = jungleFreeSpins ? 'FREE' : 'SPIN'; } if (gameAuto && $('#gamePlayModal').classList.contains('show')) gameAutoTimer = setTimeout(spinTwoGames, 360); }, durBase + 4 * durStep + 100);
  }
}
function openGameRules() { const g = GAMES.find(x => x.n === activeGameName) || GAMES[0]; $('#gameRuleBody').innerHTML = `<div class="sheetHd"><b>${esc(g.n)} Rules</b><button class="xbtn" data-close="gameRuleModal">✕</button></div><img src="${esc(g.tableImg)}" style="width:100%;border-radius:14px">`; $('#gameRuleModal').classList.add('show'); }

function renderSpinScreen() {
  $('#spinCoinsPill').textContent = `🪙 ${fmt(coins())}`;
  $$('#spinStakesRow button').forEach(b => b.classList.toggle('on', Number(b.dataset.stake) === spinStake));
  const sg = $('#spinGamesGrid'); if (sg) sg.innerHTML = GAMES.map(g => `<button class="gt" data-play-game="${esc(g.n)}"><span class="gimg"><img class="greal" src="${esc(g.img)}"><b class="rib lv">PLAY</b></span><span class="gn">${esc(g.n)}</span></button>`).join('');
}
function rollWheelReward(stake) {
  const r = Math.random();
  if (r < 0.00015) {
    const dv = Math.round(stake * 40);
    return { seg: 0, type: 'diamonds', val: dv, msg: `💎 Jackpot! +${fmt(dv)} Diamonds!` };
  }
  if (r < 0.035) {
    const cheap = STORE_ITEMS.filter(x => x.cat === 'Frame').slice(0, 4);
    const f = cheap[Math.floor(Math.random() * cheap.length)];
    return { seg: 1, type: 'frame', item: f, days: 7, msg: `🖼️ Frame: ${f.name} (7d)!` };
  }
  if (r < 0.065) {
    const ths = STORE_ITEMS.filter(x => x.cat === 'Theme').slice(0, 6);
    const th = ths[Math.floor(Math.random() * ths.length)];
    return { seg: 2, type: 'theme', item: th, days: 7, msg: `🏰 Room BG: ${th.name} (7d)!` };
  }
  if (r < 0.18) {
    const mult = Math.random() < 0.25 ? 2.5 : 1.5;
    const v = Math.max(10, Math.round((stake * mult) / 10) * 10);
    return { seg: 3, type: 'coins', val: v, msg: `🪙 Win! +${fmt(v)} Coins!` };
  }
  if (r < 0.62) {
    const v = Math.max(10, Math.round((stake * (0.4 + Math.random() * 0.5)) / 10) * 10);
    return { seg: 4, type: 'coins', val: v, msg: `🎁 +${fmt(v)} Coins!` };
  }
  const gv = Math.max(20, Math.round((stake * (0.6 + Math.random() * 0.8)) / 10) * 10);
  return { seg: 5, type: 'gcoin', val: gv, msg: `🟣 G-Coin +${fmt(gv)}!` };
}
async function executeSpinWheel() {
  if (isWheelSpinning) return;
  if (coins() < spinStake) { toast('Insufficient coins!'); return openRechargeModal(); }
  isWheelSpinning = true; $('#spinResBox').hidden = true;
  inflightCoinDelta -= spinStake;
  updMe({ coins: firebase.firestore.FieldValue.increment(-spinStake), wealthXP: firebase.firestore.FieldValue.increment(spinStake) }).finally(() => { inflightCoinDelta += spinStake; });
  if (cur) { const r = room(cur); const gc = { ...(r?.gameContributors || {}) }; gc[me.uid] = { uid: me.uid, name: me.name, avatar: me.avatar || '', amt: (gc[me.uid]?.amt || 0) + spinStake }; updRoom(cur, { gamePot: firebase.firestore.FieldValue.increment(spinStake), gameContributors: gc }).catch(() => {}); trackRoomBombBonus(cur, spinStake); }
  $('#spinCoinsPill').textContent = `🪙 ${fmt(coins())}`;
  const out = rollWheelReward(spinStake);
  spinWheelDeg += 1800 + out.seg * 60 + Math.floor(Math.random() * 20 - 10);
  $('#spinWheelImg').style.transform = `rotate(${spinWheelDeg}deg)`;
  setTimeout(async () => {
    const inc = firebase.firestore.FieldValue.increment;
    if (out.type === 'diamonds') await updMe({ points: inc(out.val) });
    else if (out.type === 'coins') await updMe({ coins: inc(out.val) });
    else if (out.type === 'gcoin') await updMe({ gCoins: inc(out.val) });
    else if (out.type === 'frame') await updMe({ backpack: firebase.firestore.FieldValue.arrayUnion(out.item.id), equippedFrame: out.item.id, frameExpiry: Date.now() + out.days * 86400000 });
    else if (out.type === 'theme') await updMe({ backpack: firebase.firestore.FieldValue.arrayUnion(out.item.id), activeThemeBg: out.item.img });
    $('#spinCoinsPill').textContent = `🪙 ${fmt(coins())}`;
    $('#spinResBox').textContent = out.msg; $('#spinResBox').hidden = false;
    playSFX('win'); isWheelSpinning = false;
  }, 4300);
}

function renderGlobalRankScreen() {
  $$('#globalRankSwitch button').forEach(b => b.classList.toggle('on', b.dataset.grk === grkTab));
  const field = grkTab === 'coin' ? 'wealthXP' : 'charmXP';
  const sorted = [...usersCache].sort((a, b) => Number(b[field] || 0) - Number(a[field] || 0)).slice(0, 25);
  const pod = (u, idx, cls) => u ? `<div class="rk-pod ${cls}" data-open-up="${esc(u.uid)}"><div class="pod-shield-wrap ${cls}"><img class="pod-shield-bg" src="${GLOBAL_RANK_FRAMES[idx]}" alt=""><div class="pod-shield-av">${avatarHTML(u.avatar, u.name, 'sm')}</div></div><b>${esc(u.name)}</b><small style="color:#ffd54f">${grkTab === 'coin' ? '🪙' : '💎'} ${k1(u[field] || 0)}</small></div>` : '<div class="rk-pod">—</div>';
  $('#globalRankBody').innerHTML = `<div class="rk-podium">${pod(sorted[1], 1, '')}${pod(sorted[0], 0, 'p1')}${pod(sorted[2], 2, '')}</div>${sorted.slice(3).map((u, i) => `<div class="rk-row" data-open-up="${esc(u.uid)}"><b>${i + 4}</b>${avatarHTML(u.avatar, u.name, 'sm', getActiveFrameImg(u))}<b class="grow">${esc(u.name)}</b><span style="color:#ffd54f">${grkTab === 'coin' ? '🪙' : '💎'} ${k1(u[field] || 0)}</span></div>`).join('')}`;
}

function getConnections(u) { const flg = u?.follows || [], flr = u?.followers || []; return { followers: flr, following: flg, friends: flg.filter(id => flr.includes(id)) }; }
function openUserProfile(uid) { viewingProfileUid = uid; upTab = 'Profile'; $('#userCardSheet').classList.remove('show'); goScreen('userProfile'); }
function renderUserProfile() {
  const u = findUser(viewingProfileUid) || me, isMe = u.uid === me.uid, isFol = follows.includes(u.uid), c = getConnections(u), wLv = calcLevel(u.wealthXP || 0).lv, cLv = calcLevel(u.charmXP || 0).lv, uR = rooms.find(r => r.host === u.uid), uMoms = moments.filter(m => m.uid === u.uid), fr = getActiveFrameImg(u);
  $('#upBody').innerHTML = `<div class="up-hero" style="${u.avatar ? `background-image:url('${esc(optImg(u.avatar, 640))}')` : ''}"><div class="up-bar"><button class="ghost" data-back>‹</button><div class="row">${isAdmin() ? `<button class="mini on" data-adm-jump-uid="${esc(u.num)}">⚙️ Edit</button>` : ''}<button class="ghost" data-open-uopt="${esc(u.uid)}">⋯</button></div></div></div><div class="up-card"><div class="up-av">${avatarHTML(u.avatar, u.name, 'big', fr)}</div><h2 style="text-align:left;margin-top:8px">${esc(u.name)} ${presenceBadgeHTML(u)}</h2><div class="uid">${idBadgeHTML(u)} <button class="copy" data-copy-num="${u.num}">📋</button> ${flagOf(u.country || 'ET')} ${ageTagHTML(u)}</div><div class="chips">${getAgencyBadgesHTML(u)}${vipImgHTML(u)}</div><div class="pstats" style="margin-top:12px"><div data-open-conn="${esc(u.uid)}" data-ct="followers"><b>${c.followers.length}</b><small>${t('followers')}</small></div><div data-open-conn="${esc(u.uid)}" data-ct="following"><b>${c.following.length}</b><small>${t('following')}</small></div><div data-open-conn="${esc(u.uid)}" data-ct="friends"><b>${c.friends.length}</b><small>${t('friends')}</small></div></div><div class="up-lvls"><div class="up-lbox ch"><span><img class="ico-sm" src="${ASSETS_NEW.hostLevelLogo}" alt=""> Host Lv.${cLv}</span></div><div class="up-lbox"><span><img class="ico-sm" src="${ASSETS_NEW.wealthLevelLogo}" alt=""> Wealth Lv.${wLv}</span></div></div><div class="pd-tabs">${['Profile', 'Moment', 'Relationships'].map(tb => `<button class="${upTab === tb ? 'on' : ''}" data-uptab="${tb}">${tb}</button>`).join('')}</div>${upTab === 'Profile' ? `${uR ? `<div class="card row" style="margin-top:10px"><div class="rcov" style="background-image:url('${esc(optImg(uR.cover || '', 200))}')"></div><div class="grow"><b>${esc(uR.name)}</b><small>${uR.tag}</small></div><button class="mini on" data-join="${uR.id}">Enter</button></div>` : ''}<div class="card" style="margin-top:10px"><b>Bio</b><p class="hint" style="text-align:left;padding:6px 0">${esc(u.bio || 'No bio yet')}</p></div><div class="card" style="margin-top:10px"><b>Gift Wall (${(u.giftWall || []).length})</b><div style="font-size:24px;margin-top:6px">${(u.giftWall || []).join(' ') || '<small>No gifts</small>'}</div></div>` : upTab === 'Moment' ? (uMoms.map(m => `<div class="mcard" style="margin-top:10px"><p class="mtxt">${esc(m.text)}</p>${momentImgsHTML(m)}</div>`).join('') || '<p class="hint">No Moments</p>') : `<div class="card center" style="margin-top:10px;background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff">${u.cpUid ? `💖 CP with ${esc(findUser(u.cpUid)?.name || 'Partner')}<small style="color:rgba(255,255,255,.9);margin-top:4px">6-Month Bond Active</small>${isMe ? `<button class="mini" style="margin-top:8px" id="unbindCpBtn">Break CP (30,000 🪙)</button>` : ''}` : 'No CP Relationship yet'}</div>`}</div>${!isMe ? `<div class="up-foot"><button class="btn ${isFol ? 'ghostbtn' : ''}" data-follow="${esc(u.uid)}">${isFol ? '✓ Followed' : '+ Follow'}</button><button class="btn teal-btn" data-dm-open="${esc(u.uid)}">💬 Chat</button></div>` : ''}`;
}
function openReportScreen(uid) { reportTargetUid = uid; reportReasons = []; pendingReportImg = ''; $('#userOptSheet').classList.remove('show'); goScreen('report'); }
function renderReportScreen() {
  const list = ['Pornography / Violence', 'Political sensitivity', 'Copyright Infringement', 'Child sexual exploitation', 'Advertising / Hunting', 'Fraud', 'Insulting/Defamation'];
  $('#reportBody').innerHTML = `<small style="color:#6b7280">Reason for reporting</small><div class="card slist">${list.map(r => `<div class="rep-item" data-rep-reason="${esc(r)}"><span>${esc(r)}</span><span class="rep-chk ${reportReasons.includes(r) ? 'on' : ''}">${reportReasons.includes(r) ? '✓' : ''}</span></div>`).join('')}</div><small style="color:#6b7280">Reporting Content</small><div class="card"><textarea id="repDescIn" class="mm-ta" placeholder="Enter a description of the reported information"></textarea><div class="row" style="margin-top:8px">${pendingReportImg ? `<img src="${esc(optImg(pendingReportImg, 160))}" style="width:74px;height:74px;border-radius:12px;object-fit:cover">` : ''}<label class="mc-add-box" style="width:74px;height:74px">+<input type="file" id="repPhotoIn" accept="image/*" hidden></label></div></div><button class="btn teal-btn" id="repSubmitBtn">Submit</button>`;
}

function openConnections(uid, ct = 'following') { connTargetUid = uid || me.uid; connTab = ct; goScreen('connections'); }
function renderConnections() {
  const u = findUser(connTargetUid) || me, c = getConnections(u); $$('#connTabs button').forEach(b => b.classList.toggle('on', b.dataset.cn === connTab));
  const ids = c[connTab] || []; $('#connList').innerHTML = ids.length ? ids.map(id => { const p = findUser(id) || { uid: id, num: '—', name: 'User', avatar: '' }; return `<div class="card row">${avatarHTML(p.avatar, p.name, 'sm', getActiveFrameImg(p))}<div class="grow" data-open-up="${esc(p.uid)}" style="cursor:pointer"><b>${esc(p.name)}</b><small>ID:${p.num}</small></div><button class="mini" data-dm-open="${esc(p.uid)}">💬</button></div>`; }).join('') : `<p class="hint">No ${connTab}</p>`;
}
function renderProfile() {
  const adm = isAdmin(), c = getConnections(me), wLv = calcLevel(me.wealthXP || 0).lv, cLv = calcLevel(me.charmXP || 0).lv, fr = getActiveFrameImg(me);
  const bdg = getAgencyBadgesHTML(me) + ageTagHTML(me) + vipImgHTML(me) + `<span class="tag t-wealth" data-open="level"><img style="width:12px;height:12px" src="${ASSETS_NEW.wealthLevelLogo}" alt=""> Lv.${wLv}</span><span class="tag t-charm" data-open="level"><img style="width:12px;height:12px" src="${ASSETS_NEW.hostLevelLogo}" alt=""> Lv.${cLv}</span>`;
  const tileImg = u => `<span class="ico-tile"><img src="${u}" alt=""></span>`;
  const menu = [
    [tileImg(PROFILE_ICONS.recharge), t('recharge'), 'data-open-recharge="1"'],
    [tileImg(PROFILE_ICONS.store), t('store'), 'data-open="store"'],
    [tileImg(PROFILE_ICONS.invite), t('invitation'), 'data-open="invite"'],
    ['🎒', t('backpack'), 'data-open-backpack="1"'],
    [tileImg(PROFILE_ICONS.spin), 'Lucky Spin', 'data-open="spin"'],
    [tileImg(PROFILE_ICONS.level), t('level'), 'data-open="level"'],
    [tileImg(PROFILE_ICONS.task), t('task'), 'data-open="task"'],
    [tileImg(VIP_ME_ICON), 'VIP Club', 'data-open="vip"']
  ];
  const serv = [
    [tileImg(PROFILE_ICONS.agency), t('agency'), 'data-open="agency"'],
    ...(isSeller() ? [[tileImg(PROFILE_ICONS.coinSeller), t('coin_seller'), 'data-open="coinSeller"']] : []),
    [tileImg(PROFILE_ICONS.support), t('support'), 'data-open-support="1"'],
    [tileImg(PROFILE_ICONS.setting), t('setting'), 'data-act="settings"']
  ];
  $('#profileBox').innerHTML = `<div class="pf ${adm ? 'pf-admin' : ''}"><div class="ph"><div class="pav" data-act="edit">${avatarHTML(me.avatar, me.name, '', fr)}</div><div class="pinfo"><div class="pnm">${esc(me.name)}</div><div class="chips">${bdg}</div><div class="uid">${idBadgeHTML(me)} <button class="copy" data-act="copy">📋</button> ${flagOf(me.country || 'ET')}</div></div><button class="pgo" data-act="edit">›</button></div><div class="pstats"><div data-open-conn="${esc(me.uid)}" data-ct="followers"><b>${c.followers.length}</b><small>${t('followers')}</small></div><div data-open-conn="${esc(me.uid)}" data-ct="following"><b>${c.following.length}</b><small>${t('following')}</small></div><div data-open-conn="${esc(me.uid)}" data-ct="friends"><b>${c.friends.length}</b><small>${t('friends')}</small></div></div><div class="vip"><div><b>${adm ? '👑 Admin &amp; Senior Seller' : (me.vipLevel ? `💎 ${me.vipLevel} Active` : 'VIP Club')}</b><small>${adm ? '100% Gift Diamonds &amp; 75% Game Vault' : 'Unlock VIP1–VIP7 Frame + G-Coin Convert'}</small></div><button ${adm ? 'data-open="coinSeller"' : 'data-open="vip"'}>${adm ? 'Coin Seller' : 'VIP Club'}</button></div><div class="pcard wcard wrow"><div data-open-recharge="1" style="cursor:pointer"><small>${t('coins')}</small><b><i>🪙</i>${cfmt(coins())}</b></div><div class="pts" data-open="points"><div class="wbtn-row"><small>${t('diamonds')}</small><button class="pwbtn" data-open="points">${t('withdraw')}</button></div><b><i>${DMND_HTML}</i>${cfmt(points())}</b></div></div><div class="pcard mgrid">${menu.map(([i, n, a]) => `<button class="mi" ${a}><span class="ico">${i}</span><small>${esc(n)}</small></button>`).join('')}</div><div class="ann" id="profAnn" role="region"></div><div class="pcard mgrid ${serv.length === 3 ? 'serv-3' : 'serv-4'}">${serv.map(([i, n, a]) => `<button class="mi" ${a}><span class="ico">${i}</span><small>${esc(n)}</small></button>`).join('')}</div></div>`;
  mountBanner($('#profAnn'));
}

function openRechargeModal() {
  const pk = COIN_PACKAGES.map(([c, br]) => `<div class="rc-pack"><b>🪙 ${c}</b><span>${br}</span></div>`).join('');
  const cOpts = COUNTRIES.filter(c => c.code !== 'ALL').map(c => `<option value="${c.code}" ${c.code === rcSellerCountry ? 'selected' : ''}>${c.flag} ${esc(c.name)}</option>`).join('');
  const allSellers = usersCache.filter(u => isAdmin(u) || isSeller(u));
  const filtered = allSellers.filter(u => rcSellerCountry === 'ALL' || String(u.country || 'ET').toUpperCase() === rcSellerCountry);
  const sellers = (filtered.length ? filtered : allSellers).sort((a, b) => { const rA = isAdmin(a) ? 3 : sellerTierOf(a) === 'senior' ? 2 : 1, rB = isAdmin(b) ? 3 : sellerTierOf(b) === 'senior' ? 2 : 1; return rB !== rA ? rB - rA : Number(b.seller30d || 0) - Number(a.seller30d || 0); });
  const selCards = sellers.map((s, idx) => {
    const tier = isAdmin(s) || sellerTierOf(s) === 'senior' ? 'Senior Seller' : 'Seller', cls = tier === 'Senior Seller' ? (idx === 0 ? 'top1' : idx === 1 ? 'top2' : idx === 2 ? 'top3' : '') : '';
    const waUrl = isAdmin(s) ? SUPPORT_WA : (s.phone ? `https://wa.me/${String(s.phone).replace(/\D/g, '')}` : SUPPORT_WA);
    const payLogos = (isAdmin(s) || s.country === 'ET') ? ['CBE', 'TELEBIRR', 'AWASH', 'COOP', 'ABYSSINIA', 'EBIRR', 'BINANCE', 'USDT'] : ['BINANCE', 'USDT'];
    return `<div class="rc-sel-card ${cls}"><div class="row">${avatarHTML(s.avatar, s.name, 'sm', getActiveFrameImg(s))}<div class="grow"><b>${flagOf(s.country || 'ET')} ${esc(s.name)}</b><div class="row" style="gap:6px;margin-top:2px"><small>ID:${s.num}</small>${tier === 'Senior Seller' ? `<img class="tag-png" src="${ROLE_TAGS.seniorSeller}">` : `<img class="tag-png" src="${ROLE_TAGS.seller}">`}</div></div>${tier === 'Senior Seller' && idx < 3 ? `<span class="rc-sel-badge">🏆 TOP ${idx + 1}</span>` : ''}</div><small>Recent 30d Sales: <b>${cfmt(Number(s.seller30d || 100000000))}+</b></small><div class="rc-sel-pays">${payLogos.map(k => `<img src="${PAY_LOGOS[k]}" alt="${k}">`).join('')}</div><div class="rc-sel-btns"><a class="rc-wa-btn" href="${waUrl}" target="_blank">📱 WhatsApp</a><button class="rc-chat-btn" data-dm-open="${esc(s.uid)}">💬 Chat</button></div></div>`;
  }).join('');
  $('#rechargeBody').innerHTML = `<div class="sheetHd"><b>Recharge Center</b><button class="xbtn" data-close="rechargeModal">✕</button></div><div class="rc-hero"><h3>🪙 ${fmt(coins())} Coins</h3><small>Official Lusi Coin Packs &amp; Trusted Coin Sellers</small></div><div class="rc-grid">${pk}</div><div class="rc-sel-hdr"><b>Recommended Sellers</b><select id="rcCountrySel" style="padding:4px 8px;border-radius:12px;border:1px solid #e4e7ee;background:#fff;font:inherit;font-size:12.5px"><option value="ALL">🌍 All</option>${cOpts}</select></div>${selCards || '<p class="hint">No sellers in this region yet</p>'}<div class="row" style="margin-top:4px"><button class="btn small teal-btn" style="flex:1" data-open-binance="Seller ($200)" data-usd="200">⭐ Seller ($200)</button><button class="btn small pink-btn" style="flex:1" data-open-binance="Senior Seller ($500)" data-usd="500">👑 Senior Seller ($500)</button></div>${isSeller() ? `<button class="btn" id="rcAdminPanelBtn">🪙 Open Coin Seller Console</button>` : ''}`;
  $('#rechargeModal').classList.add('show');
}
function openBinancePayModal(label = 'Senior Seller Upgrade ($500)', usd = 500) {
  binancePackLabel = label; binanceUsdAmt = usd; $('#rechargeModal').classList.remove('show');
  $('#binancePayBody').innerHTML = `<div class="sheetHd"><b>Payment · ${esc(csPayMethod)}</b><button class="xbtn" data-close="binancePayModal">✕</button></div><div class="card center" style="margin:0"><b style="color:#ff7a00">${esc(binancePackLabel)} — $${fmt(binanceUsdAmt)} USDT</b><small style="margin-top:4px">Pay via CBE / Telebirr / Abyssinia / Awash / Binance UID / USDT (TRC20) &amp; send screenshot to Admin</small></div><div class="qr-box"><img src="${BINANCE_QR_URL}" alt="Binance QR"></div><div class="rc-pays"><div class="rc-payrow"><span><b>Binance UID:</b> ${BINANCE_UID}</span><button class="copy" data-copy-num="${BINANCE_UID}">📋</button></div><div class="rc-payrow" style="border:0;padding-bottom:0"><span style="word-break:break-all;font-size:12px"><b>TRC20:</b> ${USDT_TRC20}</span><button class="copy" data-copy-num="${USDT_TRC20}">📋</button></div></div><button class="btn" id="bpSendScreenBtn">📤 I Paid — Send Screenshot to Admin (5m)</button>`;
  $('#binancePayModal').classList.add('show');
}

function renderCoinSeller() {
  if (!isSeller()) return;
  const st = sellerTierOf(me), rateTxt = st === 'senior' ? 'Senior Seller (1$ = 10K)' : 'Seller (1$ = 9.9K)';
  $('#csHead').innerHTML = `${avatarHTML(me.avatar, me.name, 'sm', getActiveFrameImg(me))}<div class="cs-head-mid"><b>⚡ ${esc(me.name)} ⚡ <span class="st-pill st-ok">${rateTxt}</span></b><span class="cs-id">ID:${me.num}</span></div><button class="cs-lvpill" data-open="level">Lv.${calcLevel(me.wealthXP || 0).lv}</button>`;
  $('#csBalBox').innerHTML = `<div><small>Coin Seller Balance (Play: 🪙 ${cfmt(coins())})</small><b>${cfmt(sellerCoins())}</b></div><div class="cs-bal-ico">🪙</div>`;
  $$('#csTabs button').forEach(b => b.classList.toggle('on', b.dataset.cs === csTab));
  if (csTab === 'transfer') {
    const raw = Number($('#csAmtIn')?.value || 0), canSellSeller = isAdmin() || st === 'senior';
    const pb = csCheckedUser ? `<div class="cs-peer">${avatarHTML(csCheckedUser.avatar, csCheckedUser.name, 'sm')}<span>${esc(csCheckedUser.name)} (ID:${csCheckedUser.num}) ✅</span></div>` : csCheckedErr ? `<div class="cs-peer err">❌ ${esc(csCheckedErr)}</div>` : '';
    $('#csBody').innerHTML = `<div class="cs-card"><div class="cs-radio"><span>Sales Method:</span><label><input type="radio" name="csm" value="User" ${csSalesMethod === 'User' ? 'checked' : ''} data-cs-meth="User"> User</label>${canSellSeller ? `<label><input type="radio" name="csm" value="Coinseller" ${csSalesMethod === 'Coinseller' ? 'checked' : ''} data-cs-meth="Coinseller"> Coinseller</label>` : ''}</div><div class="cs-checkrow"><input id="csUidIn" inputmode="numeric" placeholder="User ID" value="${esc(csCheckedUser ? csCheckedUser.num : '')}"><button class="cs-checkbtn" id="csCheckBtn">Check</button></div>${pb}<div class="cs-amtrow"><div class="cs-amtbox"><input id="csAmtIn" type="number" inputmode="numeric" placeholder="${csSalesMethod === 'Coinseller' ? 'Min 100' : 'e.g. 50'}" value="${raw || ''}"><span>×1,000 🪙</span></div><b id="csPreview" style="color:#ff7a00">= ${fmt(raw * 1000)} 🪙</b></div><button class="cs-btn" id="csTransferGo">Transfer (${csSalesMethod})</button></div><div class="cs-card" style="margin-top:10px"><b>📱 Required Seller WhatsApp Number</b><div class="cs-checkrow"><input id="csWaNumIn" inputmode="tel" placeholder="e.g. 251912345678" value="${esc(me.phone || '')}"><button class="cs-checkbtn" id="csWaSaveBtn">Save</button></div></div>`;
  } else if (csTab === 'recharge') {
    const packs = [[1980000, '$200', 'Seller'], [5000000, '$500', 'Senior Seller'], [990000, '$100', ''], [9900000, '$1000', '']];
    $('#csBody').innerHTML = `<div class="cs-card"><div class="pt-row" id="csPickPayBtn" style="margin:0;padding:8px 4px"><span>Payment Method</span><b style="color:#ff7a00">${esc(csPayMethod)} ›</b></div><div class="cs-pgrid">${packs.map(([a, u, r]) => `<button class="cs-popt ${csPresetRecharge === a ? 'on' : ''}" data-cs-rpack="${a}">${r ? `<em class="cs-srib">${r}</em>` : ''}<b>🪙 ${cfmt(a)}</b><small>${u}</small></button>`).join('')}</div><button class="cs-btn" id="csRechargeGo">${isAdmin() ? 'Credit Admin Seller Balance' : `Pay via ${esc(csPayMethod)} ›`}</button></div>`;
  } else {
    const pctRate = st === 'senior' ? 100 : 99;
    $('#csBody').innerHTML = `<div class="cs-card"><div>My Diamonds: <b style="color:#0284c7">${DMND_HTML} ${fmt(points())}</b> <small style="display:inline">(${pctRate}% Rate)</small></div><div class="cs-pgrid"><div class="cs-popt"><input id="csCustomEx" type="number" inputmode="numeric" placeholder="Min 100K" style="width:100%;border:0;background:none;text-align:center;font:inherit;font-weight:600;color:#1c1f24;outline:0"><small>Custom</small></div>${[[1000000, '1M'], [10000000, '10M'], [30000000, '30M', 'Senior']].map(([c, l, r]) => `<button class="cs-popt ${csPresetExchange === c ? 'on' : ''}" data-cs-epack="${c}">${r ? `<em class="cs-srib">${r}</em>` : ''}<b>🪙 ${cfmt(Math.round(c * pctRate / 100))}</b><small>${DMND_HTML} ${l}</small></button>`).join('')}</div><button class="cs-btn" id="csExchangeGo">Exchange Diamonds ➜ Seller Coins</button></div>`;
  }
}

function renderLevelScreen() {
  $('#levelScreen').classList.toggle('charm', lvTab === 'charm'); $$('#lvTabs button').forEach(b => b.classList.toggle('on', b.dataset.lv === lvTab));
  const info = calcLevel(lvTab === 'wealth' ? (me.wealthXP || 0) : (me.charmXP || 0));
  $('#lvBody').innerHTML = `<div class="lv-hero"><div><h2>Lv.${info.lv} <small style="display:inline;color:#ff7a00">/ 132</small></h2><p>${lvTab === 'wealth' ? 'Wealth' : 'Host'} XP <b>${fmt(info.xp)}</b></p><div class="lv-pbar"><i style="width:${info.pct}%"></i></div><small>Need ${fmt(info.need)} for Lv.${Math.min(132, info.lv + 1)}</small></div><div class="lv-crest"><img style="width:52px;height:52px" src="${lvTab === 'wealth' ? ASSETS_NEW.wealthLevelLogo : ASSETS_NEW.hostLevelLogo}" alt=""></div></div>${[2, 3, 4, 5, 6, 10, 20, 40, 80, 132].map(lv => `<div class="lv-card"><div><b>${info.lv >= lv ? '🔓' : '🔒'} Lv.${lv} (${fmt(levelThreshold(lv))})</b><small>${lv === 5 && lvTab === 'wealth' ? 'Unlocks Room Creation &amp; AGENCY!' : 'Higher Rank &amp; Prestige'}</small></div></div>`).join('')}`;
}

function isSpecialIdTaken(val) { const k = String(val); return (claimedSpecialIds[k] && claimedSpecialIds[k].uid !== me.uid) || usersCache.some(u => u.uid !== me.uid && Number(u.num) === Number(val)); }
function renderStore() {
  $$('#storeTabs button').forEach(b => b.classList.toggle('on', b.dataset.st === stTab));
  if (stTab === 'VIPFrames') { $('#storeBody').innerHTML = `<div class="st-grid">${VIP_LEVELS.filter(v => v.frameImg).map(v => `<div class="st-item"><div class="st-prev"><img src="${esc(v.frameImg)}"></div><b>${v.lv} Frame</b><small>Auto-equipped with ${v.lv}</small><button class="mini on" data-open="vip">Get ${v.lv}</button></div>`).join('')}</div>`; return; }
  const items = STORE_ITEMS.filter(x => x.cat === stTab && (x.cat !== 'Special ID' || !isSpecialIdTaken(x.val))), isWide = stTab === 'Room Frame' || stTab === 'ChatBubble';
  $('#storeBody').innerHTML = items.length ? `<div class="st-grid">${items.map(it => { const owned = (me.backpack || []).includes(it.id) || (it.cat === 'Special ID' && Number(me.num) === Number(it.val)); return `<div class="st-item"><div class="st-prev ${isWide ? 'wide' : ''}">${it.img ? `<img src="${esc(it.img)}">` : it.ico}</div><b>${esc(it.name)}</b><small>${it.cat === 'Special ID' ? `🪙 ${fmt(it.p7)}` : `From 🪙 ${fmt(it.p7)} / 7d`}</small><button class="mini ${owned ? 'on' : ''}" data-open-store-buy="${it.id}">${owned ? 'Use / Extend' : 'Buy'}</button></div>`; }).join('')}</div>` : '<p class="hint">All items claimed!</p>';
}
function openStoreBuyModal(id) {
  const it = STORE_ITEMS.find(x => x.id === id); if (!it) return; storeBuyItemObj = it;
  const isSid = it.cat === 'Special ID', pr = isSid ? it.p7 : (storeBuyDays === 30 ? it.p30 : storeBuyDays === 15 ? it.p15 : it.p7);
  $('#storeBuyBody').innerHTML = `<div class="sheetHd"><b>${esc(it.name)}</b><button class="xbtn" data-close="storeBuyModal">✕</button></div>${it.cat === 'Frame' ? `<div class="sb-prev-ring">${avatarHTML(me.avatar, me.name, '', it.img)}</div>` : `<div class="center"><img src="${esc(it.img)}" style="width:140px;max-height:120px;object-fit:contain;border-radius:14px"></div>`}${isSid ? '<p class="center" style="color:#ff7a00">Unique Permanent Special ID</p>' : `<div class="pills">${[7, 15, 30].map(d => `<button class="${storeBuyDays === d ? 'on' : ''}" data-sbuy-d="${d}">${d} Days</button>`).join('')}</div>`}<label class="row" style="justify-content:space-between;padding:6px 0"><span>Gift to Friend</span><input type="checkbox" id="sbGiftChk" style="width:20px;height:20px"></label><input id="sbGiftUid" class="sin" placeholder="Friend User ID" hidden><button class="btn teal-btn" id="storeBuyConfirm">${isSid ? `Buy Special ID (🪙 ${fmt(pr)})` : `Buy ${storeBuyDays} Days (🪙 ${fmt(pr)})`}</button>`;
  $('#sbGiftChk').onchange = () => { $('#sbGiftUid').hidden = !$('#sbGiftChk').checked; };
  $('#storeBuyModal').classList.add('show');
}
function openBackpack() {
  $('#giftSheet')?.classList.remove('show');
  const owned = (me.backpack || []).map(id => STORE_ITEMS.find(x => x.id === id)).filter(Boolean);
  $('#backpackBody').innerHTML = owned.length ? `<div class="st-grid">${owned.map(it => { const eq = (it.cat === 'Frame' && me.equippedFrame === it.id) || (it.cat === 'Theme' && me.activeThemeBg === it.img) || (it.cat === 'Room Frame' && me.equippedRoomFrame === it.id) || (it.cat === 'ChatBubble' && me.equippedBubble === it.id) || (it.cat === 'Entry' && me.equippedEntry === it.video) || (it.cat === 'Special ID' && Number(me.num) === Number(it.val)); return `<div class="st-item"><div class="st-prev">${it.img ? `<img src="${esc(it.img)}">` : it.ico}</div><b>${esc(it.name)}</b><small>${esc(it.cat)}</small><button class="mini on" data-equip-item="${it.id}">${eq ? 'Equipped ✓' : 'Use'}</button></div>`; }).join('')}</div>` : '<p class="hint">Backpack empty!</p>';
  $('#backpackModal').classList.add('show');
}
function renderVIP() { const cv = VIP_LEVELS[vipIdx] || VIP_LEVELS[1]; $('#vipBody').innerHTML = `<div class="vip-hero"><div><h2>${cv.lv}</h2>${VIP_TAG_IMAGES[cv.lv] ? `<span class="vip-pill-tag" style="margin-top:4px"><img class="vip-img-tag" src="${VIP_TAG_IMAGES[cv.lv]}"><span>${cv.lv.replace('VIP', 'VIP ')}</span></span>` : ''}<small style="margin-top:4px;color:rgba(255,226,173,.85)">${me.vipLevel === cv.lv ? 'Active VIP + Frame Equipped ✓' : 'Includes VIP Frame + Daily Coins'}</small></div>${cv.frameImg ? `<img src="${cv.frameImg}" style="width:54px;height:54px;object-fit:contain">` : '<span style="font-size:44px">💎</span>'}</div><div class="vip-sw">${VIP_LEVELS.map((v, i) => `<button class="${i === vipIdx ? 'on' : ''}" data-vip-tab="${i}">${v.lv}</button>`).join('')}</div><div class="vip-pgrid">${VIP_PRIV_ICONS.slice(0, cv.privs).map(([ic, nm]) => `<div class="vip-p"><span>${ic}</span><b>${nm}</b></div>`).join('')}</div><div class="vip-foot"><div><b>🪙 ${fmt(cv.price)} / ${cv.days}d</b><small>Claim ${fmt(cv.daily)} coins daily</small></div>${me.vipLevel === cv.lv ? `<button class="btn small" id="vipClaimDailyBtn">Claim Daily</button>` : `<button class="btn small" data-buy-vip="${vipIdx}">Purchase</button>`}</div>`; }

function hasDownlineRecruits(uid) { return usersCache.some(u => u.agentId === uid); }
function getDownlineSubAgencies(rootUid) {
  const subs = [], seen = new Set([rootUid]); let frontier = [rootUid];
  for (let depth = 1; depth <= 12 && frontier.length; depth++) {
    const next = [];
    usersCache.forEach(u => { if (!seen.has(u.uid) && frontier.includes(u.agentId) && (u.role === 'agent' || isAdmin(u) || hasDownlineRecruits(u.uid))) { seen.add(u.uid); subs.push({ ...u, depth }); next.push(u.uid); } });
    frontier = next;
  }
  return subs;
}
function isAncestor(targetUid, startUid) { const seen = new Set(); let c = findUser(startUid); while (c && c.agentId && !seen.has(c.agentId)) { if (c.agentId === targetUid) return true; seen.add(c.agentId); c = findUser(c.agentId); } return false; }

async function propagateAgencyVolume(startUid, amt, isGiftDiamond = true, creditedVolSet = new Set()) {
  if (!startUid || amt <= 0) return 0;
  const today = agencyDayKey(), admUid = getAdminUser().uid, visited = new Set([startUid]);
  let curr = findUser(startUid), prevRate = 0, totalCommPaid = 0;
  const pool30 = amt - Math.round(amt * 0.70);
  if (curr && !isAdmin(curr) && !creditedVolSet.has(curr.uid)) {
    creditedVolSet.add(curr.uid);
    db.collection('users').doc(curr.uid).update({ [`agencyDailyMap.${today}.host`]: firebase.firestore.FieldValue.increment(amt), host30dPts: firebase.firestore.FieldValue.increment(amt), charmXP: firebase.firestore.FieldValue.increment(Math.round(amt * 0.25)) }).catch(() => {});
  }
  for (let depth = 1; depth <= 12; depth++) {
    const agUid = curr?.agentId; if (!agUid || agUid === admUid || visited.has(agUid)) break;
    visited.add(agUid);
    const ag = findUser(agUid); if (!ag || isAdmin(ag)) break;
    const stats = getAgencyStats(ag), tierRate = agentTierOf(stats.total30d).rate, field = depth === 1 ? 'host' : 'sub';
    let commGain = 0;
    if (isGiftDiamond) { const diffPct = depth === 1 ? tierRate : Math.max(0, tierRate - prevRate); commGain = Math.min(Math.max(0, pool30 - totalCommPaid), Math.round(amt * (diffPct / 100))); totalCommPaid += commGain; }
    const upd = {};
    if (!creditedVolSet.has(agUid)) {
      creditedVolSet.add(agUid);
      upd[`agencyDailyMap.${today}.${field}`] = firebase.firestore.FieldValue.increment(amt);
      upd.host30dPts = firebase.firestore.FieldValue.increment(amt);
      upd.charmXP = firebase.firestore.FieldValue.increment(Math.round(amt * 0.35));
    }
    if (commGain > 0) { upd.points = firebase.firestore.FieldValue.increment(commGain); upd[`agencyDailyMap.${today}.comm`] = firebase.firestore.FieldValue.increment(commGain); }
    if (Object.keys(upd).length) db.collection('users').doc(agUid).update(upd).catch(() => {});
    prevRate = Math.max(prevRate, tierRate); curr = ag;
  }
  return totalCommPaid;
}

function renderAgencyScreen() {
  const st = getAgencyStats(me), tier = agentTierOf(st.total30d), nextIdx = AGENCY_TIERS.findIndex(t => t.lv === tier.lv) - 1, nextTier = nextIdx >= 0 ? AGENCY_TIERS[nextIdx] : null, needNext = nextTier ? Math.max(0, nextTier.req - st.total30d) : 0, pctBar = nextTier ? Math.min(100, Math.round((st.total30d / nextTier.req) * 100)) : 100;
  const myHosts = usersCache.filter(u => u.agentId === me.uid && u.role !== 'agent' && !isAdmin(u) && !hasDownlineRecruits(u.uid)), mySubAgs = getDownlineSubAgencies(me.uid), myRate = isAdmin() ? 20 : tier.rate;
  const leaveHostRow = (!isAdmin() && me.agentId && me.agentId !== ADMIN_UID) ? `<button class="strow" id="agRequestLeaveBtn"><span class="si">🚪</span><span class="st">${me.leaveAgencyReq ? 'Leave Requested (7d Auto)' : 'Leave Current Agency'}</span><i>›</i></button>` : '';
  $('#agencyBody').innerHTML = `<div class="card"><div class="row">${avatarHTML(me.avatar, me.name, 'sm', getActiveFrameImg(me))}<div class="grow"><b>${esc(me.agencyName || me.name)} <button class="copy" id="agEditNameBtn" title="Edit Name">✏️</button></b><small>ID:${me.num} <button class="copy" data-copy-num="${me.num}">📋</button></small></div><img class="tag-png" src="${myRate >= 8 ? ROLE_TAGS.agencyHigh : ROLE_TAGS.agencyLow}"></div><div class="ag-btns"><button class="ag-btn-host" id="openInvHostBtn">Invite Host</button><button class="ag-btn-ag" id="openInvAgBtn">Invite Agency</button></div><div class="ag-tag-bar" id="agOpenTagModal"><span>Agency Tag</span><span class="agtag-pill agtag-${myRate}">⚡ ${esc(me.agencyTag || 'Set Tag')} ›</span></div><div class="ag-prog-box"><div class="row" style="justify-content:space-between"><small>My Income Today (Resets 21:30 EAT)</small><b style="color:#16a34a">${DMND_HTML} ${fmt(st.todayIncome)}</b></div><div class="row" style="justify-content:space-between;margin-top:4px"><small>Past 30 Days Volume (Rate: <b>${myRate}%</b>)</small><b>${DMND_HTML} ${fmt(st.total30d)}</b></div><div class="lv-pbar" style="margin-top:8px"><i style="width:${pctBar}%"></i></div><small style="margin-top:5px">${nextTier ? `Still need <b>${DMND_HTML} ${fmt(needNext)}</b> to reach Tier ${nextTier.lv} (${nextTier.rate}%)` : '👑 Maximum Tier S (20%) Reached!'}</small></div></div><div class="card"><b style="display:block;margin-bottom:8px">Overview</b><div class="ag-grid"><div class="ag-stat"><small>Host Points Today</small><b>${DMND_HTML} ${fmt(st.hostToday)}</b></div><div class="ag-stat"><small>My Hosts Points (Past 30 Days)</small><b>${DMND_HTML} ${fmt(st.host30d)}</b></div><div class="ag-stat"><small>Sub-agent Host Points Today</small><b>${DMND_HTML} ${fmt(st.subToday)}</b></div><div class="ag-stat"><small>Sub-agent Host Points (Past 30 Days)</small><b>${DMND_HTML} ${fmt(st.sub30d)}</b></div><div class="ag-stat" data-open="agencyHosts"><small>Host Number ›</small><b>${myHosts.length}</b></div><div class="ag-stat" data-open="agencySubs"><small>Sub-agency Number ›</small><b>${mySubAgs.length}</b></div></div></div><div class="card slist"><button class="strow" data-open="agencyHostInc"><span class="si">🎙️</span><span class="st">Host Income</span><i>›</i></button><button class="strow" data-open="agencySubInc"><span class="si">💲</span><span class="st">Sub-agency Income</span><i>›</i></button><button class="strow" data-open="agencyOtherInc"><span class="si">⋯</span><span class="st">Other income</span><i>›</i></button>${leaveHostRow}</div><div class="card ag-contact" id="agOpenAdminContact" style="cursor:pointer"><div><b>Contact Admin</b><small>WhatsApp &amp; Telegram</small></div><div class="ag-social-btns"><a class="ag-soc-btn" href="${SUPPORT_TG}" target="_blank"><img src="${TELEGRAM_LOGO}" alt="TG"></a><a class="ag-soc-btn" href="${SUPPORT_WA}" target="_blank"><img src="${WHATSAPP_LOGO}" alt="WA"></a></div></div>`;
}
function renderAgencyHostsScreen() {
  const q = agHostSearch.trim().toLowerCase(), list = usersCache.filter(u => u.agentId === me.uid && u.role !== 'agent' && !isAdmin(u) && !hasDownlineRecruits(u.uid)).filter(u => !q || String(u.num).includes(q) || (u.name || '').toLowerCase().includes(q));
  $('#agencyHostsBody').innerHTML = `<div class="cs-checkrow"><input id="agHostSearchIn" placeholder="Enter user ID or nickname" value="${esc(agHostSearch)}"><button class="cs-checkbtn" id="agHostSearchGo">Search</button></div>${list.map(h => { const lv = getHostTierInfo((h.taskData?.giftHistory || []).reduce((s, g) => s + g.pts, 0)).curTier.lv; return `<div class="card"><div class="row">${avatarHTML(h.avatar, h.name, 'sm', getActiveFrameImg(h))}<div class="grow"><b>${esc(h.name)} <span class="ag-lv-pill">${lv}</span></b><small>ID:${h.num} <button class="copy" data-copy-num="${h.num}">📋</button></small></div><button class="mini on" style="background:#00bfa5" data-dm-open="${esc(h.uid)}">💬 Chat</button></div><small style="margin-top:8px">Last Logintime : ${stamp(h.lastSeen || h.joined || Date.now())}</small></div>`; }).join('') || '<p class="hint">No hosts found</p>'}`;
}
function renderAgencySubsScreen() {
  const q = agSubSearch.trim().toLowerCase(), list = getDownlineSubAgencies(me.uid).filter(a => !q || String(a.num).includes(q) || (a.name || '').toLowerCase().includes(q));
  $('#agencySubsBody').innerHTML = `<div class="cs-checkrow"><input id="agSubSearchIn" placeholder="Enter user ID or nickname" value="${esc(agSubSearch)}"><button class="cs-checkbtn" id="agSubSearchGo">Search</button></div>${list.map(a => { const tLv = agentTierOf(getAgencyStats(a).total30d).lv; return `<div class="card"><div class="row">${avatarHTML(a.avatar, a.name, 'sm', getActiveFrameImg(a))}<div class="grow"><b>${esc(a.agencyName || a.name)} <span class="ag-lv-pill">${tLv}</span></b><small>ID:${a.num} <button class="copy" data-copy-num="${a.num}">📋</button></small></div><button class="mini on" style="background:#00bfa5" data-dm-open="${esc(a.uid)}">💬 Chat</button></div><small style="margin-top:8px">Last Logintime : ${stamp(a.lastSeen || a.joined || Date.now())}</small></div>`; }).join('') || '<p class="hint">No sub-agencies found</p>'}`;
}
function renderAgencyHostIncScreen() {
  const q = agHostIncSearch.trim().toLowerCase(), hosts = usersCache.filter(u => u.agentId === me.uid && !isAdmin(u)).filter(u => !q || String(u.num).includes(q) || (u.name || '').toLowerCase().includes(q));
  const myRate = (isAdmin() ? 20 : agentTierOf(getAgencyStats(me).total30d).rate) / 100; let totGift = 0;
  const rows = hosts.map((h, i) => { const pts = Number(h.host30dPts || 0); totGift += pts; const mins = Math.floor(((h.taskData?.micSec || 0) / 60)), lv = getHostTierInfo((h.taskData?.giftHistory || []).reduce((s, g) => s + g.pts, 0)).curTier.lv; return `<tr><td>${i + 1}</td><td style="text-align:left"><b>${esc(h.name)}</b><small>ID:${h.num}</small></td><td>${lv}</td><td>${mins} mins</td><td>${DMND_HTML} ${fmt(pts)}</td><td><button class="copy" style="color:#f97316;font-weight:600" data-ag-rem-host="${esc(h.uid)}">Remove</button></td></tr>`; });
  $('#agencyHostIncBody').innerHTML = `<div class="cs-checkrow"><input id="agHostIncSearchIn" placeholder="Enter User ID" value="${esc(agHostIncSearch)}"><button class="cs-checkbtn" id="agHostIncSearchGo">Search</button></div><div class="ag-inc-card"><div class="ag-date-row"><span class="ag-date-pill">Last ${agRangeDays} Days</span><button class="ag-date-pill" id="openCalBtn">📅 ${agDatePicked || 'Select Date'} ▾</button></div><div class="row" style="justify-content:space-around"><div><b>${DMND_HTML} ${fmt(totGift)}</b><small>Gift Income</small></div><div><b>${DMND_HTML} ${fmt(Math.round(totGift * myRate))}</b><small>Commission</small></div></div></div><div class="ag-table-wrap"><table class="ag-table"><thead><tr><th>Rank</th><th>Host</th><th>Level</th><th>Live Duration</th><th>Point Income</th><th>operation</th></tr></thead><tbody>${rows.join('') || '<tr><td colspan="6">No data</td></tr>'}</tbody></table></div>`;
}
function renderAgencySubIncScreen() {
  const q = agSubIncSearch.trim().toLowerCase(), myRate = isAdmin() ? 20 : agentTierOf(getAgencyStats(me).total30d).rate, subs = getDownlineSubAgencies(me.uid).filter(a => !q || String(a.num).includes(q) || (a.name || '').toLowerCase().includes(q));
  let totComm = 0; const rows = subs.map((a, i) => { const vol = getAgencyStats(a).total30d, subRate = agentTierOf(vol).rate, hostCnt = usersCache.filter(u => u.agentId === a.uid).length, subComm = Math.round(vol * (subRate / 100)), myDiff = Math.max(0, (myRate - subRate) / 100), myComm = Math.round(vol * myDiff); totComm += myComm; return `<tr><td>${i + 1}</td><td style="text-align:left"><b>${esc(a.agencyName || a.name)}</b><small>ID:${a.num}</small></td><td>${hostCnt}</td><td>${DMND_HTML} ${fmt(vol)}</td><td>${(subRate / 100).toFixed(2)}</td><td>${DMND_HTML} ${fmt(subComm)}</td><td>${DMND_HTML} ${fmt(myComm)}</td></tr>`; });
  $('#agencySubIncBody').innerHTML = `<div class="cs-checkrow"><input id="agSubIncSearchIn" placeholder="Enter User ID" value="${esc(agSubIncSearch)}"><button class="cs-checkbtn" id="agSubIncSearchGo">Search</button></div><div class="ag-inc-card"><div class="ag-date-row"><span class="ag-date-pill">Last 29 Days</span><button class="ag-date-pill" id="openCalBtn">📅 ${agDatePicked || 'Date selection'} ▾</button></div><div><b style="font-size:22px">${DMND_HTML} ${fmt(totComm)}</b><small>Commission</small></div></div><b style="margin-top:4px">Last 30 Days Data</b><div class="ag-table-wrap"><table class="ag-table"><thead><tr><th>Rank</th><th>Sub-agency</th><th>Host Number</th><th>Recent 30d Income</th><th>Rate</th><th>Commission</th><th>My Commission</th></tr></thead><tbody>${rows.join('') || '<tr><td colspan="7">No sub-agencies</td></tr>'}</tbody></table></div>`;
}
function renderAgencyOtherIncScreen() { $('#agencyOtherIncBody').innerHTML = `<div class="row" style="justify-content:space-between"><select id="agOtherSel" class="sin" style="width:auto;min-width:130px"><option value="ALL" ${agOtherFilter === 'ALL' ? 'selected' : ''}>ALL</option><option value="game" ${agOtherFilter === 'game' ? 'selected' : ''}>game agent ranking reward</option></select><button class="ag-date-pill" id="openCalBtn">📅 ${agDatePicked || dayKey()} ▾</button></div><div class="center" style="padding:80px 20px"><div style="font-size:58px">📄</div><p class="hint">no data</p></div>`; }
function openCalendarModal() { const now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, days = new Date(y, m, 0).getDate(); $('#calendarBody').innerHTML = `<div class="sheetHd"><b>Calendar · ${y}/${two(m)}</b><button class="xbtn" data-close="calendarModal">✕</button></div><div class="cal-grid">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<small>${d}</small>`).join('')}${Array.from({ length: days }, (_, i) => { const ds = `${y}-${two(m)}-${two(i + 1)}`; return `<button class="cal-day ${agDatePicked === ds ? 'on' : ''}" data-pick-cal="${ds}">${i + 1}</button>`; }).join('')}</div>`; $('#calendarModal').classList.add('show'); }

function openAgInviteModal(mode = 'host') { agInviteMode = mode; agCheckedUser = null; $('#agInvModalTitle').textContent = mode === 'agency' ? 'Invite Agency' : 'Invite Host'; $('#agInvUidIn').value = ''; $('#agInvCheckRes').innerHTML = ''; $('#agInvSendBtn').hidden = true; $('#agInvCodeLbl').textContent = me.num; $('#agInviteModal').classList.add('show'); }
async function checkAgInviteUser() {
  const val = ($('#agInvUidIn')?.value || '').trim(); if (!val) return toast('Enter User ID');
  let u = findUserByNum(val); if (!u) { const s = await db.collection('users').where('num', '==', Number(val)).limit(1).get(); if (!s.empty) u = { uid: s.docs[0].id, ...s.docs[0].data() }; }
  if (!u) { agCheckedUser = null; $('#agInvSendBtn').hidden = true; $('#agInvCheckRes').innerHTML = '<div class="cs-peer err">❌ User ID not found!</div>'; return; }
  if (u.uid === me.uid || isAdmin(u)) { agCheckedUser = null; $('#agInvSendBtn').hidden = true; $('#agInvCheckRes').innerHTML = '<div class="cs-peer err">❌ Cannot invite this user</div>'; return; }
  if (isAncestor(u.uid, me.uid)) { agCheckedUser = null; $('#agInvSendBtn').hidden = true; $('#agInvCheckRes').innerHTML = '<div class="cs-peer err">❌ This user is already above you!</div>'; return; }
  const admUid = getAdminUser().uid;
  if (u.agentId && u.agentId !== admUid && u.agentId !== ADMIN_UID && u.agentId !== me.uid) { const ex = findUser(u.agentId); $('#agInvCheckRes').innerHTML = `<div class="cs-peer err">⚠️ ${esc(u.name)} already belongs to Agency (${esc(ex?.agencyName || ex?.name || 'Registered')})!</div>`; $('#agInvSendBtn').hidden = true; return; }
  const willSub = u.role === 'agent' || hasDownlineRecruits(u.uid) || agInviteMode === 'agency';
  agCheckedUser = u; $('#agInvCheckRes').innerHTML = `<div class="cs-peer">${avatarHTML(u.avatar, u.name, 'sm')}<span>${esc(u.name)} (ID:${u.num}) ✅ Ready (${willSub ? 'Sub-Agency' : 'Host'})</span></div>`; $('#agInvSendBtn').hidden = false;
}
async function sendAgInvite() {
  if (!agCheckedUser) return toast('Check User ID first');
  const willSub = agCheckedUser.role === 'agent' || hasDownlineRecruits(agCheckedUser.uid) || agInviteMode === 'agency';
  const inv = { kind: willSub ? 'agency' : 'host', agentUid: me.uid, agentNum: me.num, agencyName: me.agencyName || me.name, agencyTag: me.agencyTag || '', time: Date.now() };
  await db.collection('users').doc(agCheckedUser.uid).update({ pendingAgencyInvite: inv });
  await pushSystemNotif(agCheckedUser.uid, willSub ? '🏢 Sub-Agency Agreement' : '📜 Host Agreement', `${inv.agencyName} (ID:${inv.agentNum}) sent you an Agreement!`);
  $('#agInviteModal').classList.remove('show'); toast(`✓ Agreement sent to ${agCheckedUser.name}!`);
}
function openAgTagModal() { const mKey = monthKey(), edits = me.agTagMonth === mKey ? Number(me.agTagEdits || 0) : 0, myRate = isAdmin() ? 20 : agentTierOf(getAgencyStats(me).total30d).rate; $('#agTagPreview').innerHTML = `<span class="agtag-pill agtag-${myRate}">⚡ ${esc(me.agencyTag || 'Preview')}</span>`; $('#agTagIn').value = me.agencyTag || ''; $('#agTagRem').textContent = `Tag can be modified twice per month. Remaining modifications this month: ${Math.max(0, 2 - edits)}`; $('#agTagShowChk').checked = me.showAgencyTag !== false; $('#agTagModal').classList.add('show'); }
function openHostInvitePopup(inv) { if (!inv) return; $('#hostInvTitle').textContent = inv.kind === 'agency' ? '🏢 Sub-Agency Agreement' : '📜 Host Agreement'; $('#hostInviteBody').innerHTML = `<p><b>${esc(inv.agencyName)}</b> (ID:${esc(inv.agentNum)}) invited you to join under them as a <b>${inv.kind === 'agency' ? 'Sub-Agency' : 'Host'}</b>.</p><p style="margin-top:8px;color:#ff7a00">Tap <b>Agree &amp; Join</b> to join directly under them, or <b>Reject</b> to decline.</p>`; $('#hostInviteModal').classList.add('show'); }

function renderAgencyPolicy() {
  $('#agencyPolicyBody').innerHTML = `<div class="pol-sec"><div class="pol-h">Agency Commission</div><p style="font-size:13px;margin-bottom:10px;line-height:1.5">Agency Commission = Commission Rate × Total Gift Income of All Hosts (excluding platform rewards like rankings, tasks, etc.)</p><table class="pol-table"><tr><th>Level</th><th>Points Target (Last 30 Days)</th><th>Commission Rate</th></tr>${AGENCY_TIERS.slice().reverse().map(a => `<tr><td><b>${a.lv}</b></td><td>${a.req ? fmt(a.req) + '+' : '0–2M'}</td><td class="red">${a.rate}%</td></tr>`).join('')}</table><small>• 10,000 Points = 1 USD (M = million)<br>• Note 1: Total Valid Income = Your agency income + Each tier of your sub-agencies income.<br>• Note 2: Agency commissions will be credited in real-time when the host receives a gift.<br>• Note 3: The minimum withdrawal amount is 10 USD (multiples of 10).</small></div><div class="pol-sec"><div class="pol-h">Sub-Agency Commission</div><p style="font-size:12.5px;line-height:1.5;margin-bottom:8px">The main agency can earn commissions from each tier of sub-agencies (T1, T2, ..., T12), up to 16% difference.</p><div class="ag-tree-box"><div class="ag-tree-node"><b>🔴 Agency A (10M)</b><span>Valid: 230M</span><span>Rate: 20%</span></div><div style="display:flex;flex-direction:column;gap:6px"><div class="ag-tree-node"><b>🔵 Agency B (20M)</b><span>Valid: 70M</span><span>Rate: 16%</span></div><div class="ag-tree-node"><b>🔵 Agency C (70M)</b><span>Valid: 150M</span><span>Rate: 20%</span></div></div><div style="display:flex;flex-direction:column;gap:4px"><div class="ag-tree-node"><b>🟠 D (20M)</b><span>12%</span></div><div class="ag-tree-node"><b>🟠 E (30M)</b><span>12%</span></div><div class="ag-tree-node"><b>🟠 F (80M)</b><span>16%</span></div></div></div><p style="font-size:12px;line-height:1.55;margin-top:10px;color:#374151"><b>Sub-agency Commission = (Main rate − Sub rate) × Sub Valid Income</b><br>• Agency A from B = (20% − 16%) × 70M = <b style="color:#f97316">2.8M ($280 USD)</b><br>• Agency A from C = (20% − 20%) × 150M = <b style="color:#f97316">0</b><br>• Agency B from D &amp; E = (16% − 12%) × (20M+30M) = <b style="color:#f97316">2M ($200 USD)</b><br>• Agency C from F = (20% − 16%) × 80M = <b style="color:#f97316">3.2M ($320 USD)</b></p></div>${!isAdmin() ? `<button class="btn logout-btn" data-open="agencyDelete">Delete Agency</button>` : ''}`;
}
function renderAgencyDeleteScreen() {
  const lv = agentTierOf(getAgencyStats(me).total30d).lv;
  $('#agencyDeleteBody').innerHTML = `<div class="center"><div style="font-size:48px">⚠️</div><h3 style="margin-top:6px">Are you sure to Disband your Agency<br>(${esc(me.agencyName || me.name)} ID:${me.num})</h3></div><div class="card" style="font-size:13px;line-height:1.6"><b>Risk warning for Agent dissolution</b><p style="margin-top:8px">🔴 <b>Permanent dissolution with no recovery</b><br>Once dissolved, you cannot become an agent again.</p><p style="margin-top:6px">🔴 <b>All agent data will be permanently lost</b></p><p style="margin-top:6px">🔴 <b>Coin Seller Center will be inaccessible</b></p><p style="margin-top:6px">🔴 <b>Level D can dissolve immediately; Level above D requires admin approval.</b> Your level: <b>${lv}</b></p></div><div class="card"><b>Contact Admin</b><div class="ca-row"><div class="ca-left"><img src="${WHATSAPP_LOGO}"><div><b>WhatsApp</b><small>251977006155</small></div></div><a class="ca-btn" href="${SUPPORT_WA}" target="_blank">Contact</a></div><div class="ca-row"><div class="ca-left"><img src="${TELEGRAM_LOGO}"><div><b>Telegram</b><small>@maxvip78</small></div></div><a class="ca-btn" href="${SUPPORT_TG}" target="_blank">Contact</a></div></div><button class="btn logout-btn" id="confirmDeleteAgencyBtn">Delete Agency</button>`;
}
/* Lusi v0.12.0 — APP.JS (PART 4/4) */

const curObj = () => CURRENCIES.find(c => c.code === selCurCode) || CURRENCIES[0];
const methodObj = () => curObj().methods.find(m => m.id === selMethodId) || null;
function renderPoints() {
  $('#ptBal').textContent = fmt(points()); $('#ptFrozen').textContent = hideFrozen ? '***' : fmt(me.frozenPoints || 0); $('#ptEye').textContent = hideFrozen ? '🙈' : '👁️';
  $$('#ptTabs button').forEach(b => b.classList.toggle('on', b.dataset.pt === ptTab));
  $('#ptCashBox').hidden = ptTab !== 'cash'; $('#ptExchBox').hidden = ptTab !== 'exchange'; $('#ptTrxBox').hidden = ptTab !== 'transfer';
  if (ptTab === 'cash') {
    const giftE = Number(me.giftDiamondsEarned || 0), hasAg = !!(me.agentId || me.role === 'agent' || isAdmin()), unl = isAdmin() || (giftE >= 55000 && hasAg);
    const key = `${unl ? 1 : 0}|${selCurCode}|${selMethodId}`;
    if (wdRenderedKey === key && $('#ptCashBox').children.length > 0) {
      if (unl) updateWithdrawCalc();
      return;
    }
    wdRenderedKey = key;
    if (!unl) { $('#ptCashBox').innerHTML = `<div class="wd-req-card"><b>Withdrawal Requirements</b><div class="wd-req-row"><span>${hasAg ? '✅' : '🔒'} Join Agent</span><b>${hasAg ? 'Joined ✓' : 'Platform Admin'}</b></div><div class="wd-req-row"><span>${giftE >= 55000 ? '✅' : '🔒'} Gift Diamonds</span><b style="color:#0284c7">${fmt(giftE)} / 55,000 ${DMND_HTML}</b></div><small class="center">Earn 55,000 Diamonds from gifts to unlock Withdraw</small></div>`; return; }
    const c = curObj(), m = methodObj();
    $('#ptCashBox').innerHTML = `<button class="pt-row" id="ptCurrencyRow"><span>${t('cur_type')}</span><span class="pt-val">${c.logoKey ? `<span class="pm-logo sm">${logoHTML(c.logoKey)}</span>` : c.flag} ${esc(c.name)} ›</span></button><button class="pt-row" id="ptMethodRow"><span>${t('pay_method')}</span><span class="pt-val">${m ? esc(m.name) + ' ›' : 'Select Bank / Method ›'}</span></button><div class="pt-qcard"><div class="pt-qt">Withdraw Diamonds (Min 100,000 ${DMND_HTML})</div><div class="pt-qin"><span class="hbadge sm dmnd-badge"><img src="${DIAMOND_ICON_URL}" alt="💎"></span><input id="wdQtyIn" type="number" inputmode="numeric" placeholder="Min 100000 (Multiple 100K)" value="${esc(wdDraft.qty)}"><button type="button" id="ptAllBtn">All</button></div><div class="pt-err" id="ptErr"></div><div class="pt-rate"><b id="ptRateLeft"></b><small id="ptRateRight"></small></div><div class="pt-fee" id="ptFeeInfo" hidden></div></div>${m ? `<div class="pt-acard" id="ptAccFields"><b>Account info</b>${m.fields.includes('fullName') ? `<input id="wdNameIn" data-af="fullName" placeholder="Full Name" value="${esc(wdDraft.fullName)}">` : ''}${m.fields.includes('phone') ? `<input id="wdPhoneIn" data-af="phone" inputmode="tel" placeholder="Phone Number" value="${esc(wdDraft.phone)}">` : ''}${m.fields.includes('account') || m.fields.includes('binance') || m.fields.includes('wallet') ? `<input id="wdAccIn" data-af="account" placeholder="Account / Binance / Wallet ID" value="${esc(wdDraft.account)}">` : ''}</div>` : ''}<button class="btn pt-wbtn" id="ptWithdrawBtn">${t('withdraw')}</button>`;
    $('#ptCurrencyRow').onclick = openCurrencySheet; $('#ptMethodRow').onclick = openPayMethodSheet;
    $('#wdQtyIn').oninput = e => { wdDraft.qty = e.target.value; updateWithdrawCalc(); };
    if ($('#wdNameIn')) $('#wdNameIn').oninput = e => { wdDraft.fullName = e.target.value; };
    if ($('#wdPhoneIn')) $('#wdPhoneIn').oninput = e => { wdDraft.phone = e.target.value; };
    if ($('#wdAccIn')) $('#wdAccIn').oninput = e => { wdDraft.account = e.target.value; };
    $('#ptAllBtn').onclick = () => { const mx = Math.floor(points() / 100000) * 100000; wdDraft.qty = mx > 0 ? String(mx) : ''; $('#wdQtyIn').value = wdDraft.qty; updateWithdrawCalc(); };
    $('#ptWithdrawBtn').onclick = submitWithdraw; updateWithdrawCalc();
  }
}
function updateWithdrawCalc() {
  const c = curObj(), m = methodObj(), qty = Number(wdDraft.qty || 0), ok = qty >= 100000 && qty % 100000 === 0, err = $('#ptErr');
  if (!err) return;
  err.textContent = !qty ? 'Min 100,000 Diamonds' : !ok ? 'Multiple of 100000' : qty > points() ? 'Insufficient Diamonds' : '✓ Valid';
  err.style.color = ok && qty <= points() ? '#16a34a' : '#ef4444';
  const gross = (qty / 10000) * c.rate; $('#ptRateLeft').textContent = `${c.unit}:${gross.toFixed(2)}`; $('#ptRateRight').textContent = `${c.rate}${c.unit} = 1$ = 10000💎`;
  const fEl = $('#ptFeeInfo'); if (m && qty > 0) { const fee = gross * (m.feePct / 100) + (m.feeFixed || 0) * c.rate; fEl.hidden = false; fEl.textContent = `Receive: ${Math.max(0, gross - fee).toFixed(2)} ${c.unit}`; } else if (fEl) fEl.hidden = true;
}
function openCurrencySheet() { $('#currencyList').innerHTML = CURRENCIES.map(c => `<button class="cur-row" data-pick-cur="${c.code}"><span class="cur-ico">${c.logoKey ? logoHTML(c.logoKey, c.flag) : c.flag}</span><span class="grow"><b>${esc(c.name)}</b></span><span class="cur-tag">${esc(c.unit)}</span></button>`).join(''); $('#currencySheet').classList.add('show'); }
function openPayMethodSheet() { $('#payMethodList').innerHTML = curObj().methods.map(m => `<button class="pm-opt" data-pick-method="${esc(m.id)}"><div class="pm-opt-info"><b>${esc(m.name)}</b><small>Fee:${m.feePct}%</small></div><span class="pm-logo">${logoHTML(m.logoKey, m.logo)}</span></button>`).join(''); $('#payMethodSheet').classList.add('show'); }
function submitWithdraw() {
  const c = curObj(), m = methodObj(); if (!m) { toast('Select Bank / Method'); return openPayMethodSheet(); }
  const qty = Number(wdDraft.qty || 0); if (!qty || qty < 100000 || qty % 100000 !== 0 || qty > points()) return toast('Invalid Diamond amount');
  const vals = {}; let miss = false; $$('#ptAccFields input').forEach(i => { const v = i.value.trim(); if (!v) miss = true; vals[i.dataset.af] = v; }); if (miss) return toast('Fill all fields');
  requireSecurityPin(async () => {
    const admUid = getAdminUser().uid, usd = qty / 10000, gross = usd * c.rate, fee = gross * (m.feePct / 100) + (m.feeFixed || 0) * c.rate, netLocal = Math.max(0, gross - fee), netUsd = netLocal / c.rate, wId = 'W' + Date.now().toString(36).toUpperCase();
    const w = { id: wId, uid: me.uid, num: me.num, userName: me.name, userAvatar: me.avatar || '', currency: c.unit, method: m.name, points: qty, usd, grossLocal: gross, feeLocal: fee, netLocal, netUsd, fullName: vals.fullName || me.name, phone: vals.phone || '—', account: vals.account || vals.phone || '—', status: 'processing', createdAt: Date.now() };
    await Promise.all([
      db.collection('users').doc(me.uid).update({ points: firebase.firestore.FieldValue.increment(-qty), frozenPoints: firebase.firestore.FieldValue.increment(qty), pointLog: [{ id: wId, type: 'cash', title: `Withdraw (${m.name})`, amt: -qty, time: Date.now() }, ...(me.pointLog || [])].slice(0, 80) }),
      !isAdmin() ? db.collection('users').doc(admUid).update({ points: firebase.firestore.FieldValue.increment(qty) }).catch(() => {}) : Promise.resolve(),
      db.collection('withdrawals').doc(wId).set(w),
      pushSystemNotif(admUid, '🧾 New Withdraw Message', `Name: ${w.fullName} | Profile: ${me.name} | ID: ${me.num} | Phone: ${w.phone} | Diamonds: 💎 ${fmt(qty)} | ${w.netLocal.toFixed(2)} ${c.unit} (${m.name}: ${w.account})`)
    ]);
    wdDraft = { qty: '', fullName: '', phone: '', account: '' }; wdRenderedKey = '';
    $('#wsBody').innerHTML = `<div class="center" style="font-size:44px">⏳</div><h2>ጥያቄዎ በፍጥነት ተልኳል!</h2><p class="hint" style="color:#ff7a00;font-weight:600">መረጃዎ ከነፕሮፋይልዎ ለAdmin በቅጽበት ደርሷል — እባክዎ <b>10 ደቂቃ ይጠብቁ</b>፤ ብርዎ ወደ አካውንትዎ ይገባል!</p><button class="btn teal-btn" data-close="withdrawStatusModal">እሺ / OK</button>`;
    $('#withdrawStatusModal').classList.add('show');
  });
}
function renderPointsDetail() { $$('#pdTabs button').forEach(b => b.classList.toggle('on', b.dataset.pd === pdTab)); const all = [...withdrawals.filter(w => w.uid === me.uid).map(w => ({ type: 'cash', title: `Cash out · ${w.method}`, sub: `${w.fullName} (${w.account})`, amt: -w.points, time: w.createdAt })), ...(me.pointLog || []).filter(l => l.type !== 'cash').map(l => ({ type: l.type, title: l.title, sub: 'Diamond Record', amt: l.amt, time: l.time }))].sort((a, b) => b.time - a.time).filter(x => pdTab === 'all' || x.type === pdTab); $('#pdDate').textContent = `📅 ${dayKey()}`; $('#pdList').innerHTML = all.length ? all.map(x => `<div class="pd-item"><div><b>${esc(x.title)}</b><small>${esc(x.sub)} · ${stamp(x.time)}</small></div><div class="pd-amt">${x.amt >= 0 ? '+' : ''}${fmt(x.amt)} ${DMND_HTML}</div></div>`).join('') : '<p class="hint">no data</p>'; }

function renderAdmin() {
  if (!isAdmin()) return;
  $$('#admTabs button').forEach(b => b.classList.toggle('on', b.dataset.af === admTab));
  const proc = withdrawals.filter(w => w.status === 'processing'), succ = withdrawals.filter(w => w.status === 'success');
  $('#admSummary').innerHTML = `<div><b>${proc.length}</b><small>Withdraw Msg</small></div><div><b>${usersCache.length}</b><small>Users</small></div><div><b>$${succ.reduce((s, w) => s + Number(w.netUsd || 0), 0).toFixed(2)}</b><small>Paid</small></div>`;
  if (admTab === 'users') {
    const u = admEditingUser, cOpts = COUNTRIES.filter(c => c.code !== 'ALL').map(c => `<option value="${c.code}" ${u && u.country === c.code ? 'selected' : ''}>${c.flag} ${esc(c.name)}</option>`).join('');
    $('#admList').innerHTML = `<div class="card adm-cred"><b>⚙️ Admin Super User Editor</b><div class="cs-checkrow" style="margin-top:8px"><input id="admEditUidIn" inputmode="numeric" placeholder="Enter User ID" value="${u ? esc(u.num) : ''}"><button class="cs-checkbtn" id="admEditFindBtn">Check</button></div>${u ? `<div class="cs-peer" style="margin-top:8px">${avatarHTML(u.avatar, u.name, 'sm', getActiveFrameImg(u))}<span>${esc(u.name)} (ID:${u.num}) · ${flagOf(u.country || 'ET')}</span></div><label style="font-size:12px">Country Flag<select id="admEditCountry" class="sin">${cOpts}</select></label><label style="font-size:12px">Coin Seller Tier<select id="admEditSellerTier" class="sin"><option value="" ${!u.sellerTier ? 'selected' : ''}>None</option><option value="beginner" ${u.sellerTier === 'beginner' ? 'selected' : ''}>Seller (Basic)</option><option value="standard" ${u.sellerTier === 'standard' ? 'selected' : ''}>Seller ($200)</option><option value="senior" ${u.sellerTier === 'senior' ? 'selected' : ''}>Senior Seller ($500)</option></select></label><label style="font-size:12px">Role &amp; VIP<div class="row"><select id="admEditRole" class="sin"><option value="host" ${u.role === 'host' ? 'selected' : ''}>Host</option><option value="agent" ${u.role === 'agent' ? 'selected' : ''}>Agency</option></select><select id="admEditVip" class="sin"><option value="">No VIP</option>${VIP_LEVELS.map(v => `<option value="${v.lv}" ${u.vipLevel === v.lv ? 'selected' : ''}>${v.lv}</option>`).join('')}</select></div></label><div class="row"><input id="admEditAddCoins" type="number" inputmode="numeric" placeholder="+ Play Coins" class="sin"><input id="admEditAddSellerCoins" type="number" inputmode="numeric" placeholder="+ Seller Coins" class="sin"></div><div class="row"><input id="admEditAddPts" type="number" inputmode="numeric" placeholder="+ Diamonds" class="sin"><input id="admEditPhone" placeholder="Seller WhatsApp Phone *" value="${esc(u.phone || '')}" class="sin"></div><button class="btn teal-btn" id="admEditSaveBtn">✅ Save User Changes</button>` : '<p class="hint">Enter a User ID above and tap Check</p>'}</div>`;
    return;
  }
  if (admTab === 'agencies') { $('#admList').innerHTML = agencyRequests.length ? agencyRequests.map(a => `<div class="adm-card"><div class="adm-top"><b>💼 ${esc(a.agencyName)} (ID:${a.num})</b><span class="st-pill ${a.status === 'approved' ? 'st-ok' : 'st-proc'}">${a.status}</span></div><small>${esc(a.userName)} · ${esc(a.contact)}</small>${a.status === 'pending' ? `<button class="btn teal-btn" data-approve-ag="${a.id}">✅ Approve Agency</button>` : ''}</div>`).join('') : '<p class="hint">No requests</p>'; return; }
  const list = withdrawals.filter(w => w.status === admTab);
  $('#admList').innerHTML = list.length ? list.map(w => { const u = findUser(w.uid); return `<div class="adm-card"><div class="adm-top"><div class="row" data-open-up="${esc(w.uid)}" style="cursor:pointer">${avatarHTML(w.userAvatar || u?.avatar || '', w.fullName, 'sm', getActiveFrameImg(u))}<div><b>${esc(w.fullName)}</b><small>ID: ${esc(w.num)}</small></div></div><span class="st-pill ${w.status === 'success' ? 'st-ok' : 'st-proc'}">${w.status}</span></div><div class="adm-grid"><div><span>Entered Name</span><b>${esc(w.fullName)}</b></div><div><span>User ID</span><b>${esc(w.num)} <button class="copy" data-copy-num="${esc(w.num)}">📋</button></b></div><div><span>Phone Number</span><b>${esc(w.phone)} <button class="copy" data-copy-num="${esc(w.phone)}">📋</button></b></div><div><span>Diamonds</span><b>${DMND_HTML} ${fmt(w.points)}</b></div><div><span>Payment Method</span><b>${esc(w.method)} (${esc(w.currency)})</b></div><div><span>Account / Wallet</span><b>${esc(w.account)} <button class="copy" data-copy-num="${esc(w.account)}">📋</button></b></div></div><div class="adm-money">Payout: ${Number(w.netLocal || 0).toFixed(2)} ${esc(w.currency)} ($${Number(w.netUsd || 0).toFixed(2)}) · Receipt: ${w.id}</div>${w.status === 'processing' ? `<button class="btn teal-btn" data-adm-approve="${w.id}">✅ Success (Paid)</button>` : ''}</div>`; }).join('') : '<p class="hint">No items</p>';
}
async function adminApprove(wid) { if (!isAdmin()) return; const w = withdrawals.find(x => x.id === wid); if (!w || w.status === 'success') return; await db.collection('withdrawals').doc(wid).update({ status: 'success', paidAt: Date.now() }); await db.collection('users').doc(w.uid).update({ frozenPoints: firebase.firestore.FieldValue.increment(-w.points) }).catch(() => {}); await pushSystemNotif(w.uid, 'Withdrawal Success ✓', `Your ${fmt(w.points)} 💎 withdrawal has been paid!`); toast('✅ Marked Success!'); }
async function adminSaveUserEdit() {
  if (!isAdmin() || !admEditingUser) return;
  const cCode = $('#admEditCountry').value, sTier = $('#admEditSellerTier').value, role = $('#admEditRole').value, vip = $('#admEditVip').value, ph = ($('#admEditPhone').value || '').trim();
  if ((sTier === 'standard' || sTier === 'senior') && !ph) return toast('Enter Seller WhatsApp Phone Number!');
  const addC = Number($('#admEditAddCoins').value || 0), addSC = Number($('#admEditAddSellerCoins').value || 0), addP = Number($('#admEditAddPts').value || 0);
  const upd = { country: cCode, countryName: countryName(cCode), countryLockedByAdmin: true, sellerTier: sTier, role, vipLevel: vip, phone: ph };
  if (addC) upd.coins = firebase.firestore.FieldValue.increment(addC);
  if (addSC) upd.sellerCoins = firebase.firestore.FieldValue.increment(addSC);
  if (addP) upd.points = firebase.firestore.FieldValue.increment(addP);
  await db.collection('users').doc(admEditingUser.uid).update(upd);
  const sn = await db.collection('users').doc(admEditingUser.uid).get(); admEditingUser = { uid: sn.id, ...sn.data() };
  toast('✅ User Updated!'); renderAdmin();
}

function getHostTierInfo(g6) { let idx = HOST_TIERS.findIndex(t => g6 >= t.req); if (idx < 0) idx = HOST_TIERS.length - 1; return { curTier: HOST_TIERS[idx], nextTier: idx > 0 ? HOST_TIERS[idx - 1] : null }; }
async function awardTaskPoints(pts, label) { const td = ensureTaskData(); td.todayEarnedPts += pts; td.weekEarnedPts += pts; await db.collection('users').doc(me.uid).update({ points: firebase.firestore.FieldValue.increment(pts), taskData: td, pointLog: [{ id: Math.random().toString(36).slice(2, 8), type: 'income', title: label, amt: pts, time: Date.now() }, ...(me.pointLog || [])].slice(0, 80) }); }
function openGcoinExModal() { const vipNum = Number(String(me.vipLevel || '').replace(/\D/g, '')) || 0, canEx = vipNum >= 3 || (vipNum >= 1 && !me.gcoinVipUsedOnce); $('#gcoinExBody').innerHTML = `<div class="sheetHd"><b>Gcoins Exchange</b><button class="xbtn" data-close="gcoinExModal">✕</button></div><div class="card center" style="margin:0;background:#f7f8fb"><div style="font-size:14px">Total Gcoins: <b style="color:#7c3aed;font-size:17px">🟣 ${fmt(gCoins())}</b></div><div style="margin:10px 0;padding:12px;border-radius:14px;background:#fff"><small>Exchange Rate:</small><b style="font-size:17px">🟣 10,000 = 🪙 10,000</b><small style="margin-top:6px;color:#ff7a00">Unlimited exchange after get VIP3 (VIP1–2: 1 time)</small></div>${canEx ? `<div class="row"><input id="gcoinModalIn" type="number" class="sin" value="10000" placeholder="Min 10000"><button class="btn" id="gcoinModalConvGo">Exchange</button></div>` : `<button class="btn" id="gcoinGoVipBtn">Get VIP</button>`}</div>`; $('#gcoinExModal').classList.add('show'); }

function renderTask() {
  const td = ensureTaskData(); $('#tkTodayCoins').textContent = fmt(td.todayEarnedCoins); $('#tkTodayPts').textContent = fmt(td.todayEarnedPts); $('#tkWeekCoins').textContent = fmt(td.weekEarnedCoins); $('#tkWeekPts').textContent = fmt(td.weekEarnedPts);
  updateTaskClock(); $$('#tkTabs button').forEach(b => b.classList.toggle('on', b.dataset.tk === tkTab));
  if (tkTab === 'host') {
    if (!me.faceVerified) { $('#tkBody').innerHTML = `<div class="tk-auth-card"><div style="font-size:36px">🪪</div><div class="grow"><b style="font-size:15px">Authentication</b><small style="color:#6b7280;margin-top:2px">After authentication, you can become host and earn more as a host</small></div><button class="tk-go" id="openFaceAuthBtn" style="background:#facc15;color:#422006">Verify</button></div><div class="card center" style="margin-top:10px;opacity:.72"><b>🔒 Host Tasks Locked</b><small style="margin-top:4px">Complete Face Verification above to unlock Hourly Salary &amp; Daily Host Tasks.</small></div>`; return; }
    const g6 = (td.giftHistory || []).reduce((s, g) => s + g.pts, 0), { curTier, nextTier } = getHostTierInfo(g6), mins = Math.floor((td.micSec || 0) / 60), cMins = Math.floor((td.crownSec || 0) / 60), cPts = Number(td.crownGiftPts || 0), is7d = (Date.now() - (me.joined || Date.now())) < 7 * 86400000, hrReward = g6 >= 24000 ? curTier.rate : 250;
    const micCard = is7d ? (() => { const s1 = td.claim30 ? 'done' : mins >= 30 ? 'claim' : 'go', s2 = td.claim60 ? 'done' : mins >= 60 ? 'claim' : 'go'; return `<div class="tk-mhead"><div class="tk-mico">🎙️</div><div class="tk-minfo"><b>Step 1: Sit 30 Mins (Week 1)</b><div class="tk-chk ${mins >= 30 ? '' : 'dim'}"><i>✔</i> ${Math.min(mins, 30)}/30 mins · ${DMND_HTML} 2,000</div></div><button class="tk-go ${s1}" ${s1 === 'claim' ? 'id="tkClaim30"' : s1 === 'go' ? 'data-go-party="1"' : ''}>${s1 === 'claim' ? 'Claim' : s1 === 'done' ? 'Done' : 'Go'}</button></div><div class="tk-mhead" style="margin-top:12px;padding-top:12px;border-top:1px solid #eef0f5"><div class="tk-mico">👑</div><div class="tk-minfo"><b>Step 2: Sit 60 Mins (Week 1)</b><div class="tk-chk ${mins >= 60 ? '' : 'dim'}"><i>✔</i> ${Math.min(mins, 60)}/60 mins · ${DMND_HTML} 4,000</div></div><button class="tk-go ${s2}" ${s2 === 'claim' ? 'id="tkClaim60"' : s2 === 'go' ? 'data-go-party="1"' : ''}>${s2 === 'claim' ? 'Claim' : s2 === 'done' ? 'Done' : 'Go'}</button></div>`; })() : (() => { const s60 = td.claim60 ? 'done' : mins >= 60 ? 'claim' : 'go'; return `<div class="tk-mhead"><div class="tk-mico">🎙️</div><div class="tk-minfo"><b>On mic for 1 hour (${Math.min(mins, 60)}/60 mins)</b><div class="tk-chk ${mins >= 60 ? '' : 'dim'}"><i>✔</i> ${DMND_HTML} ${fmt(hrReward)} Reward</div></div><button class="tk-go ${s60}" ${s60 === 'claim' ? 'id="tkClaim60"' : s60 === 'go' ? 'data-go-party="1"' : ''}>${s60 === 'claim' ? 'Claim' : s60 === 'done' ? 'Done' : 'Go'}</button></div>`; })();
    const crownReady = !td.claimCrown && cMins >= 60 && cPts >= 150, crownSt = td.claimCrown ? 'done' : crownReady ? 'claim' : 'go', nextReq = nextTier ? Math.max(0, nextTier.req - g6) : 0;
    $('#tkBody').innerHTML = `<div class="tk-card" style="margin-bottom:10px"><div class="row"><span class="grow"><b>🤖 Face Verification:</b> <span class="st-pill st-ok">Verified ✓</span></span></div></div><div class="tk-card">${micCard}<div class="tk-split"><div><small>Already Claimed</small><b>${DMND_HTML} ${fmt(td.todayEarnedPts)}</b></div><div><small>Upgrade Reward (7d)</small><b style="color:#ff7a00">${DMND_HTML} ${fmt(nextTier ? nextTier.rate : hrReward)}/h</b></div></div><div class="row" style="justify-content:space-between;margin-top:10px"><small>Gift Income (Last 7 days): <b style="color:#16a34a">${DMND_HTML} ${fmt(g6)}</b></small><small>Hourly: <b>${DMND_HTML} ${fmt(is7d ? 2000 : hrReward)}/h</b></small></div><div class="tk-tiers">${[250, 600, 1200, 3000, 5000, 13500, 18000, 27000, 43000].map(v => `<span class="tk-tchip ${hrReward >= v ? 'on' : ''}">💎 ${v >= 1000 ? (v / 1000) + 'K' : v}/h</span>`).join('')}</div><div class="tk-upgf" style="margin-top:10px"><small>${nextTier ? `Still need ${DMND_HTML} ${fmt(nextReq)} for ${fmt(nextTier.rate)}/h` : 'Max Tier!'}</small><button class="tk-rules" data-open="policy">Rules ›</button></div></div><div class="tk-card" style="margin-top:10px"><div class="tk-sec-h">Daily Tasks</div><div class="tk-drow"><div class="tk-dico">👑</div><div class="tk-dmid"><b>Join Party &amp; Crowned for 1 hour</b><small>${Math.min(cPts, 150)}/150 💎 · ${Math.min(cMins, 60)}/60 mins · ${DMND_HTML} 500</small></div><button class="tk-go ${crownSt}" ${crownReady ? 'id="tkClaimCrown"' : td.claimCrown ? '' : 'data-go-party="1"'}>${td.claimCrown ? 'Done' : crownReady ? 'Claim' : 'Go'}</button></div>${DAILY_HOST_TASKS.map(tk => { const val = Number((td.dailyCounts || {})[tk.id] || 0), done = !!(td.dailyClaimed || {})[tk.id], ready = !done && val >= tk.target; return `<div class="tk-drow"><div class="tk-dico">${tk.ico}</div><div class="tk-dmid"><b>${esc(tk.title)}</b><small>(${Math.min(val, tk.target)}/${tk.target}) · ${DMND_HTML} ${fmt(tk.reward)}</small></div><button class="tk-go ${done ? 'done' : ready ? 'claim' : ''}" ${ready ? `data-claim-daily="${tk.id}"` : done ? '' : 'data-go-party="1"'}>${done ? 'Done' : ready ? 'Claim' : 'Go'}</button></div>`; }).join('')}</div>`;
  } else if (tkTab === 'tasks') {
    const today = agencyDayKey(), dayIdx = Number(me.gcoinDayIdx || 0) % 7, gClaimedToday = me.gcoinLastDay === today, vipNum = Number(String(me.vipLevel || '').replace(/\D/g, '')) || 0;
    const ut = [{ id: 'checkin', ico: '📅', title: 'Daily Check-in', desc: 'Free daily Diamonds', pts: 100, ready: true }, { id: 'mic15', ico: '🎤', title: 'Sit 15 mins', desc: `${Math.floor((td.micSec || 0) / 60)}/15 mins`, pts: 200, ready: (td.micSec || 0) >= 900 }];
    $('#tkBody').innerHTML = `<div class="gcoin-hero"><div class="row" style="justify-content:space-between"><div><b style="font-size:16px">🟣 G-Coin 7-Day Welcome Gift</b><small style="color:rgba(255,255,255,.9)">Balance: <b>${fmt(gCoins())} G-Coin</b></small></div><button class="tk-go ${gClaimedToday ? 'done' : 'claim'}" id="claimGCoinBtn">${gClaimedToday ? 'Claimed' : `Claim +${GCOIN_WEEKLY_AMT[dayIdx]}`}</button></div><div class="gcoin-days">${GCOIN_WEEKLY_AMT.map((a, i) => `<div class="gc-day ${i < dayIdx || (i === dayIdx && gClaimedToday) ? 'done' : i === dayIdx ? 'now' : ''}"><div>Day ${i + 1}</div><b>+${a}</b></div>`).join('')}</div></div><div class="tk-card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><b>Convert G-Coin ➜ Coins</b><button class="mini on" id="openGcoinExSheetBtn">Gcoins Exchange ›</button></div><small style="margin:4px 0 8px">${vipNum >= 3 ? '✅ VIP 3+ Active: Unlimited conversions!' : vipNum >= 1 ? (me.gcoinVipUsedOnce ? '🔒 VIP 1/2 1-time limit used. Upgrade to VIP 3!' : '✅ VIP 1/2: 1-time conversion available') : '🔒 Requires VIP 1–2 (1x) or VIP 3+ (Unlimited)'}</small><div class="row"><input id="gcoinConvIn" type="number" class="sin" value="10000" placeholder="Min 10000"><button class="tk-go" id="gcoinConvBtn">Convert</button></div></div><div class="tk-card"><div class="tk-sec-h">User Tasks</div>${ut.map(u => { const done = !!(td.userTaskClaimed || {})[u.id]; return `<div class="tk-drow"><div class="tk-dico">${u.ico}</div><div class="tk-dmid"><b>${u.title}</b><small>${u.desc} · ${DMND_HTML} ${u.pts}</small></div><button class="tk-go ${done ? 'done' : u.ready ? 'claim' : ''}" ${!done && u.ready ? `data-claim-utask="${u.id}"` : done ? '' : 'data-go-party="1"'}>${done ? 'Done' : u.ready ? 'Claim' : 'Go'}</button></div>`; }).join('')}</div>`;
  } else {
    $('#tkBody').innerHTML = `<div class="tk-card"><div class="tk-drow"><div class="tk-dico">👑</div><div class="tk-dmid"><b>VIP Daily Rewards</b><small>Unlock with VIP · Up to 350,000 Coins/day</small></div><button class="tk-go" data-open="vip">Go</button></div><div class="tk-drow"><div class="tk-dico">🎡</div><div class="tk-dmid"><b>Lucky Spin Event</b><small>Win Avatar Frames, Room Themes, Coins &amp; G-Coins!</small></div><button class="tk-go" data-open="spin">Play</button></div><div class="tk-drow"><div class="tk-dico">💌</div><div class="tk-dmid"><b>Invite Friends</b><small>Friend passes Face Auth &amp; Party Task ➜ +500 Coins to you!</small></div><button class="tk-go" data-open="invite">Invite</button></div></div>`;
  }
}
function updateTaskClock() { const el = $('#tkClock'); if (!el) return; const n = new Date(), end = new Date(n); end.setHours(21, 30, 0, 0); if (end <= n) end.setDate(end.getDate() + 1); const d = Math.max(0, Math.floor((end - n) / 1000)); el.textContent = `🕒 ${two(Math.floor(d / 3600))}:${two(Math.floor((d % 3600) / 60))}:${two(d % 60)} (21:30 Reset)`; }
function renderPolicy() { const rows = [['S', '50,000,000', '180,000/h'], ['A', '20,000,000', '90,000/h'], ['B', '10,000,000', '75,000/h'], ['C', '7,000,000', '54,000/h'], ['D', '4,000,000', '43,000/h'], ['E', '2,000,000', '27,000/h'], ['F', '1,200,000', '18,000/h'], ['G', '900,000', '13,500/h'], ['H', '300,000', '5,000/h'], ['I', '150,000', '3,000/h'], ['J', '50,000', '1,200/h'], ['K', '24,000', '600/h'], ['L', 'No Target', '250/h']]; $('#policyBody').innerHTML = `<div class="pol-sec"><div class="pol-h">New Host First Week Base Salary</div><table class="pol-table"><tr><th>Active Mic</th><th>1 Hour</th><th>2 Hour</th><th>3 Hour</th></tr><tr><td>Base Salary (Pts)</td><td class="red">2000</td><td class="red">2000</td><td class="red">1000</td></tr><tr><td colspan="4">Max 2 hours/day, 7 days. Total maximum reward 35,000 points.</td></tr></table><small>• Note 1: 7-day validity countdown begins from registration date.<br>• Note 2: Multiple accounts/IPs disqualify base salary.<br>• Note 3: If last 7 days income &gt; 150,000 points, upgrades to Ordinary Host Hourly Reward.</small></div><div class="pol-sec"><div class="pol-h">Ordinary Host Equally Reward</div><table class="pol-table"><tr><th>Lv</th><th>Income Req</th><th>Hourly</th><th>Daily Max</th></tr>${rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="red">${r[2]}</td><td>2 Hours</td></tr>`).join('')}</table></div>`; }
const updMe = d => db.collection('users').doc(me.uid).update(d);
const updRoom = (id, d) => db.collection('rooms').doc(id).update(d);

function requireSecurityPin(cb) { if (!me.secPin) return cb(); openSecurityPin('verify', cb); }
function openSecurityPin(mode = 'verify', cb = null) { secPinMode = mode; secPinBuf = ''; secPinCb = cb; goScreen('securityPin'); }
function renderSecurityPinScreen() {
  const titles = { verify: 'Enter Security Password', oldCheck: 'Enter Old Security Password', setNew: 'Enter New Security Password', setup: 'Set 6-Digit Security Password' };
  $('#secPinPageTitle').textContent = titles[secPinMode] || 'Security Password';
  $('#secPinBody').innerHTML = `<h3 class="center" style="margin-top:12px">${titles[secPinMode] || 'Security Password'}</h3><div class="pin-boxes">${[0, 1, 2, 3, 4, 5].map(i => `<div class="pin-box ${i === secPinBuf.length ? 'on' : ''}">${secPinBuf[i] ? '●' : ''}</div>`).join('')}</div>${(secPinMode === 'oldCheck' || secPinMode === 'verify') ? `<div class="center"><button class="mini" id="secPinForgotBtn" style="background:none;border:0;text-decoration:underline;color:#6b7280">Forgot Password (Face Auth)</button></div>` : ''}<button class="btn teal-btn" id="secPinSubmitBtn" style="margin:10px auto;max-width:390px">${secPinMode === 'oldCheck' ? 'Next' : 'Confirm'}</button><div class="pin-keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map(k => `<button type="button" class="pin-kp-btn ${k === 'C' || k === '⌫' ? 'del' : ''}" data-pin-kp="${k}">${k}</button>`).join('')}</div>`;
}

function renderSearch() { const q = searchQ.replace(/\D/g, ''), hits = q ? usersCache.filter(u => String(u.num).includes(q)) : []; $('#sRes').innerHTML = !q ? '<p class="hint">Enter User ID</p>' : hits.length ? hits.map(u => `<div class="card row">${avatarHTML(u.avatar, u.name, 'sm', getActiveFrameImg(u))}<div class="grow" data-open-up="${esc(u.uid)}" style="cursor:pointer"><b>${esc(u.name)}</b><small>ID ${u.num} · ${flagOf(u.country || 'ET')}</small></div>${u.uid === me.uid ? '' : `<button class="mini" data-dm-open="${esc(u.uid)}">💬</button><button class="mini ${follows.includes(u.uid) ? 'on' : ''}" data-follow="${esc(u.uid)}">${follows.includes(u.uid) ? '✓' : '+ Follow'}</button>`}</div>`).join('') : '<p class="hint">No results</p>'; }
function renderSettings() { const canSell = isSeller(), adm = isAdmin(), pend = withdrawals.filter(w => w.status === 'processing').length; $('#admSetCoinSeller').hidden = !canSell; $('#admSetWithdraw').hidden = !adm; const b = $('#admBadge'); b.textContent = String(pend); b.hidden = !adm || pend === 0; if ($('#aboutVerLbl')) $('#aboutVerLbl').textContent = 'v' + APP_VERSION; if ($('#aboutUsVer')) $('#aboutUsVer').textContent = 'v' + APP_VERSION; applyLanguage(); }
function renderAccountMgr() { $('#accMgrBody').innerHTML = `<div class="card slist"><button class="strow" id="accResetPwBtn"><div><b>Account Password</b><small>Set or update password for Email &amp; ID login</small></div><span class="sv">Set ›</span></button><button class="strow" id="accSetPinBtn"><div><b>Security Password</b><small>6-digit PIN for payments, exchange &amp; transfers</small></div><span class="sv">${me.secPin ? 'Change ›' : 'Set ›'}</span></button><div class="strow"><div><b>Mail</b><small>${esc(me.email || '—')}</small></div><span class="sv" id="accResetMailBtn" style="color:#00a896">Reset ›</span></div></div>`; }
function renderMsgSettings() { $('#msgSetBody').innerHTML = `<div class="card slist">${[['banner', 'Top Message Banner'], ['sound', 'Sounds (Gift / Game / Msg)'], ['vibe', 'Vibration']].map(([k, l]) => `<div class="strow"><span class="st">${l}</span><label class="tgl"><input type="checkbox" class="msg-pref" data-mpref="${k}" ${msgPrefs[k] ? 'checked' : ''}><i></i></label></div>`).join('')}</div>`; }
function renderPrivSettings() { $('#privSetBody').innerHTML = `<div class="card slist"><div class="strow"><div><b>Mystery man on rank</b><small>Hide name on ranking</small></div><label class="tgl"><input type="checkbox" id="privMystery" ${me.mystery ? 'checked' : ''}><i></i></label></div></div>`; }
function renderBlocked() { const ls = (me.blocked || []).map(uid => findUser(uid) || { uid, name: 'User', num: '—', avatar: '' }); $('#blockedBody').innerHTML = ls.length ? ls.map(u => `<div class="card row">${avatarHTML(u.avatar, u.name, 'sm')}<div class="grow"><b>${esc(u.name)}</b><small>ID:${u.num}</small></div><button class="mini on" data-unblock="${esc(u.uid)}">Unblock</button></div>`).join('') : '<p class="hint">No blocked users</p>'; }
function renderAbout() { $('#aboutBody').innerHTML = `<div class="card center"><img src="${optImg('https://res.cloudinary.com/ticeqh1h/image/upload/v1798006910/gr68cerui91ginihgd8s.jpg', 160)}" style="width:74px;height:74px;border-radius:18px;object-fit:cover;margin:0 auto"><h3 style="margin-top:8px">Lusi v${APP_VERSION}</h3></div><div class="card slist">${[['privacy', 'Privacy Policy'], ['terms', 'User Service Terms'], ['host', 'Host Agreement'], ['child', 'Child Safety Policy'], ['recharge', 'User Recharge Agreement']].map(([k, n]) => `<button class="strow" data-legal="${k}"><span class="st">${n}</span><i>›</i></button>`).join('')}</div>`; }
function openLegalDoc(k) { const docs = { privacy: ['Privacy Policy', 'Lusi collects profile info (name, email, ID, photo, age) for voice rooms, chat, and rewards. Support: ' + ADMIN_EMAIL], terms: ['User Service Terms', 'Users must be 18+, follow community rules, avoid fraud, and protect account security.'], host: ['Host Agreement', 'Hosts earn Diamonds from gifts and daily tasks. One face verification per person.'], child: ['Child Safety Policy', 'Zero-tolerance for child exploitation. Users under 18 are strictly prohibited.'], recharge: ['User Recharge Agreement', 'Coins are virtual items for gifts, store themes, and games. Confirm User ID before purchasing.'] }; const [title, body] = docs[k] || docs.privacy; $('#legalDocTitle').textContent = title; $('#legalDocBody').innerHTML = `<p>${esc(body)}</p>`; goScreen('legalDoc'); }
function renderDeleteAcc() { $('#deleteAccBody').innerHTML = `<div class="card center"><div style="font-size:44px">⚠️</div><h3>Delete Account (${esc(me.name)} ID:${me.num})</h3><p class="hint">Permanent deletion erases all Coins, Diamonds &amp; Badges.</p><button class="btn logout-btn" id="delAccGo">Confirm Delete Account</button></div>`; }

function renderInviteScreen() {
  const refUrl = `${location.origin}/download?ref=${me.num}`;
  const invRows = invitationsList.map(inv => {
    const done = !!inv.rewardPaid;
    return `<div class="row" style="padding:8px 0;border-bottom:1px solid #f0f2f6">${avatarHTML(inv.invitedAvatar, inv.invitedName, 'sm')}<div class="grow"><b>${esc(inv.invitedName)}</b><small>ID:${inv.invitedNum} · Host</small></div><span class="st-pill ${done ? 'st-ok' : 'st-proc'}">${done ? '+500 🪙 Credited' : 'Pending Face + Party'}</span></div>`;
  }).join('');
  $('#inviteScreenBody').innerHTML = `<div class="card"><h3 style="text-align:left;color:#ff7a00;margin-bottom:6px">💌 Invite Friends &amp; Earn 500 🪙</h3><small>Invited friends join as your Hosts. When they pass <b>Face Verification</b> &amp; start a <b>Party Task</b>, you receive <b>+500 Coins</b>!</small><div class="inv-code-box" style="margin-top:10px"><div><small>Your Invitation Code</small><b style="font-size:20px;color:#ff7a00">${me.num}</b></div><button class="mini on" data-copy-num="${me.num}">Copy Code</button></div><div class="inv-code-box" style="margin-top:8px"><div class="grow" style="min-width:0"><small>Direct App Download Link</small><b style="font-size:11.5px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(refUrl)}</b></div><button class="mini on" data-copy-num="${esc(refUrl)}">Copy Link</button></div><div class="ag-grid" style="margin-top:10px"><div class="ag-stat"><small>Friends Invited</small><b>${Math.max(me.inviteCount || 0, invitationsList.length)}</b></div><div class="ag-stat"><small>Coins Earned</small><b>🪙 ${fmt(me.inviteCoins || 0)}</b></div></div><button class="btn" id="invShareBtn" style="margin-top:10px">📤 Invite Friends Now</button></div><div class="card"><b>Invited Friends (${invitationsList.length})</b>${invRows || '<p class="hint">Share your link above!</p>'}</div>${!me.invitedBy ? `<div class="card"><b>Enter Inviter Code</b><div class="row" style="margin-top:8px"><input id="invCodeIn" class="sin" inputmode="numeric" placeholder="Friend ID"><button class="btn small" id="invApplyBtn">Bind</button></div></div>` : `<div class="card center"><small>Invited by ID: <b>${esc(me.invitedBy)}</b> ✓</small></div>`}`;
}
function openCPModal(pid) { const p = findUser(pid) || { uid: pid, name: 'Friend', avatar: '' }; $('#cpBody').innerHTML = `<div class="sheetHd"><b>💖 CP Relationship</b><button class="xbtn" data-close="cpModal">✕</button></div><div class="row center" style="justify-content:center;gap:18px;padding:10px 0">${avatarHTML(me.avatar, me.name, 'big', getActiveFrameImg(me))}<span style="font-size:32px">💘</span>${avatarHTML(p.avatar, p.name, 'big', getActiveFrameImg(p))}</div><p class="center"><b>${esc(me.name)}</b> ❤️ <b>${esc(p.name)}</b><br><small>Duration: 6 Months · Cost: 🪙 20,000 (Early break: 🪙 30,000)</small></p><button class="btn pink-btn" data-send-cp="${esc(p.uid)}">Bind CP (20,000 🪙)</button>`; $('#cpModal').classList.add('show'); }
function openShareModal() { shareTab = 'recent'; shareSearchQ = ''; renderShareModal(); $('#shareModal').classList.add('show'); }
function renderShareModal() { const c = getConnections(me); let pool = []; if (shareTab === 'recent') pool = dmThreads.map(th => findUser((th.participants || []).find(p => p !== me.uid))).filter(Boolean); else if (shareTab === 'friends') pool = c.friends.map(id => findUser(id)).filter(Boolean); else if (shareTab === 'following') pool = c.following.map(id => findUser(id)).filter(Boolean); else pool = c.followers.map(id => findUser(id)).filter(Boolean); const q = shareSearchQ.trim().toLowerCase(); if (q) pool = usersCache.filter(u => u.uid !== me.uid && (String(u.num).includes(q) || (u.name || '').toLowerCase().includes(q))); $('#shareBody').innerHTML = `<div class="pd-tabs" style="margin:-8px 0 6px;grid-template-columns:repeat(4,1fr)">${[['recent', 'Recent Chat'], ['friends', 'Friends'], ['following', 'Following'], ['followed', 'Followed']].map(([k, l]) => `<button class="${shareTab === k ? 'on' : ''}" data-shtab="${k}">${l}</button>`).join('')}</div><input id="shareSearchIn" class="sin" placeholder="🔍 Enter user ID or nickname" value="${esc(shareSearchQ)}" style="margin-bottom:6px"><div style="max-height:38vh;overflow-y:auto">${pool.slice(0, 20).map(u => `<div class="row" style="padding:7px 0">${avatarHTML(u.avatar, u.name, 'sm')}<b class="grow">${esc(u.name)}</b><button class="mini on" style="background:#00bfa5" data-share-dm="${esc(u.uid)}">Share</button></div>`).join('') || '<p class="hint">No users found</p>'}</div><div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid #eef0f5"><button class="btn small teal-btn" style="flex:1" id="shareCopyBtn">🔗 Copy Link</button><button class="btn small ghostbtn" style="flex:1" id="shareNativeBtn">⋯ Other</button></div>`; }

const FACE_STEPS = ['1. Look straight at the camera', '2. Turn your head to the RIGHT 👉', '3. Turn your head to the LEFT 👈', '4. Hold steady & blink slightly 👀'];
function stopFaceCam() { clearInterval(faceLoopIv); faceLoopIv = null; if (faceStream) { faceStream.getTracks().forEach(x => x.stop()); faceStream = null; } }
function updateFaceStepper(stepIdx) { $('#faStep1')?.classList.toggle('on', true); $('#faStep2')?.classList.toggle('on', stepIdx >= 1); $('#faStep3')?.classList.toggle('on', stepIdx >= 3); }
function sampleFaceSkin() {
  const v = $('#faceVideo'); if (!v || !v.videoWidth) return null;
  const c = document.createElement('canvas'); c.width = 48; c.height = 48; const ctx = c.getContext('2d'); ctx.drawImage(v, 0, 0, 48, 48);
  const px = ctx.getImageData(0, 0, 48, 48).data;
  let tot = 0, skinSum = 0, skinX = 0;
  for (let y = 6; y < 42; y++) {
    for (let x = 6; x < 42; x++) {
      const idx = (y * 48 + x) * 4, r = px[idx], g = px[idx + 1], b = px[idx + 2];
      const lum = (r + g + b) / 3; tot += lum;
      if (r > 55 && g > 35 && b > 20 && r >= g && r > b) { skinSum += 1; skinX += x; }
    }
  }
  const avg = tot / (36 * 36), cx = skinSum > 25 ? skinX / skinSum : 24;
  return { avg, cx, hasFace: skinSum > 25 };
}
function failFaceAuth(msg = '❌ Authentication Failed! Please follow instructions & retry.') {
  playBeepAlert();
  faceFailCount = 0; faceStep = 0; faceTurnOk = false; updateFaceStepper(0);
  const ring = $('#faceRingEl'), al = $('#faceAlertBox');
  if (ring) ring.className = 'face-ring err';
  if (al) { al.className = 'fa-alert'; al.textContent = msg; }
  $('#faceProgress').textContent = 'Step 1/4';
  $('#faceNextBtn').textContent = 'Retry from Step 1';
}
function startFaceMonitor() {
  clearInterval(faceLoopIv);
  faceLoopIv = setInterval(() => {
    const s = sampleFaceSkin(), ring = $('#faceRingEl'), al = $('#faceAlertBox'); if (!s || !ring || !al) return;
    if (s.avg < 28 || !s.hasFace) {
      faceTurnOk = false; ring.className = 'face-ring err'; al.className = 'fa-alert';
      al.textContent = '❌ Face covered / too dark! Show your face clearly';
      playBeepAlert();
      return;
    }
    const deltaRight = faceBaseCx - s.cx;
    if (faceStep === 0) {
      faceBaseCx = faceBaseCx * 0.7 + s.cx * 0.3;
      faceTurnOk = true; ring.className = 'face-ring ok'; al.className = 'fa-alert ok'; al.textContent = '🤖 ' + FACE_STEPS[0];
    } else if (faceStep === 1) {
      if (deltaRight <= -1.4) {
        faceTurnOk = false; ring.className = 'face-ring err'; al.className = 'fa-alert';
        al.textContent = '❌ Wrong side! Turn RIGHT 👉';
        playBeepAlert();
      } else if (deltaRight >= 1.3) {
        faceTurnOk = true; ring.className = 'face-ring ok'; al.className = 'fa-alert ok';
        al.textContent = '✅ RIGHT Turn Detected! Tap Next';
      } else {
        faceTurnOk = false; ring.className = 'face-ring'; al.className = 'fa-alert';
        al.textContent = '🤖 Turn your head RIGHT 👉';
      }
    } else if (faceStep === 2) {
      if (deltaRight >= 1.4) {
        faceTurnOk = false; ring.className = 'face-ring err'; al.className = 'fa-alert';
        al.textContent = '❌ Wrong side! Turn LEFT 👈';
        playBeepAlert();
      } else if (deltaRight <= -1.3) {
        faceTurnOk = true; ring.className = 'face-ring ok'; al.className = 'fa-alert ok';
        al.textContent = '✅ LEFT Turn Detected! Tap Next';
      } else {
        faceTurnOk = false; ring.className = 'face-ring'; al.className = 'fa-alert';
        al.textContent = '🤖 Turn your head LEFT 👈';
      }
    } else {
      faceTurnOk = true; ring.className = 'face-ring ok'; al.className = 'fa-alert ok'; al.textContent = '✅ Ready! Tap Verify Finish';
    }
  }, 240);
}
async function openFaceAuth(cb) {
  if (!me.avatar) { toast('Upload a real profile photo first!'); return openProfile(''); }
  faceStep = 0; faceFailCount = 0; faceTurnOk = false; faceCb = cb || null; updateFaceStepper(0);
  $('#faceRingEl').className = 'face-ring'; $('#faceAlertBox').className = 'fa-alert ok'; $('#faceAlertBox').textContent = '🤖 ' + FACE_STEPS[0];
  $('#faceProgress').textContent = 'Step 1/4'; $('#faceNextBtn').textContent = 'Start auth'; $('#faceAuthModal').classList.add('show');
  try { faceStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }); const v = $('#faceVideo'); v.srcObject = faceStream; await v.play(); const b = sampleFaceSkin(); if (b) faceBaseCx = b.cx; startFaceMonitor(); } catch { $('#faceAlertBox').className = 'fa-alert'; $('#faceAlertBox').textContent = '❌ Allow Camera permission to verify face'; }
}
async function completeFaceAuth() {
  let sig = 'sig_' + me.uid, url = me.avatar;
  try {
    const v = $('#faceVideo');
    if (v && v.videoWidth) {
      const c = document.createElement('canvas'); c.width = 160; c.height = 160; c.getContext('2d').drawImage(v, 0, 0, 160, 160);
      const sm = document.createElement('canvas'); sm.width = 8; sm.height = 8; sm.getContext('2d').drawImage(c, 0, 0, 8, 8);
      const px = sm.getContext('2d').getImageData(0, 0, 8, 8).data, g = []; let sum = 0;
      for (let i = 0; i < px.length; i += 4) { const lv = Math.round((px[i] + px[i + 1] + px[i + 2]) / 3); sum += lv; g.push(lv); }
      const avg = sum / g.length; sig = g.map(x => (x >= avg ? '1' : '0')).join('');
      const dup = await db.collection('users').where('faceSig', '==', sig).limit(1).get();
      if (!dup.empty && dup.docs[0].id !== me.uid) { const orig = dup.docs[0].data(); stopFaceCam(); $('#faceRingEl').className = 'face-ring err'; $('#faceAlertBox').className = 'fa-alert'; $('#faceAlertBox').textContent = `❌ Face already verified on "${orig.name}" (ID:${orig.num})!`; playBeepAlert(); return toast(`❌ Already verified on ID:${orig.num}`); }
      const regRef = db.collection('faceRegistry').doc(sig), regSnap = await regRef.get();
      if (regSnap.exists && regSnap.data().uid !== me.uid) { const rOrig = regSnap.data(); stopFaceCam(); $('#faceRingEl').className = 'face-ring err'; $('#faceAlertBox').className = 'fa-alert'; $('#faceAlertBox').textContent = `❌ Face belongs to ID:${rOrig.num}!`; playBeepAlert(); return toast(`❌ Face belongs to ID:${rOrig.num}`); }
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.8)); if (blob) try { url = await uploadToCloudinary(blob, 'image'); } catch {}
      await regRef.set({ uid: me.uid, num: me.num, name: me.name, time: Date.now() }).catch(() => {});
    }
  } catch {}
  stopFaceCam(); updateFaceStepper(3);
  await updMe({ faceVerified: true, facePhoto: url, faceSig: sig });
  me.faceVerified = true;
  checkAndCreditInviteReward();
  $('#faceAuthModal').classList.remove('show'); toast('✅ Face Verified!');
  if (!me.secPin) return openSecurityPin('setup', faceCb);
  if (faceCb) faceCb();
}

const MIC_OFF_BLACK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.3" stroke-linecap="round"><rect x="9" y="3" width="6" height="10" rx="3" fill="#111" stroke="none"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M3 3l18 18"/></svg>';
const MIC_ON_BLACK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.3" stroke-linecap="round"><rect x="9" y="3" width="6" height="10" rx="3" fill="#111" stroke="none"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>';

function hideRoomVideoFx() { clearTimeout(fxVideoTimer); const layer = $('#roomVideoFxLayer'), vid = $('#roomFxVideo'), im = $('#roomFxImg'), bdg = $('#roomFxBadge'); if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); vid.hidden = true; } if (im) { im.hidden = true; im.src = ''; } if (bdg) { bdg.hidden = true; bdg.textContent = ''; } if (layer) layer.hidden = true; }
function playRoomVideoFx(videoUrl, badgeText = '', imgUrl = '') {
  const layer = $('#roomVideoFxLayer'), vid = $('#roomFxVideo'), im = $('#roomFxImg'), bdg = $('#roomFxBadge'); if (!layer) return; clearTimeout(fxVideoTimer);
  if (videoUrl && vid) { if (im) im.hidden = true; vid.hidden = false; vid.onended = hideRoomVideoFx; vid.onerror = hideRoomVideoFx; vid.muted = !msgPrefs.sound; vid.playsInline = true; vid.src = optVid(videoUrl, 480); vid.play().catch(() => { vid.muted = true; vid.play().catch(hideRoomVideoFx); }); }
  else if (imgUrl && im) { if (vid) vid.hidden = true; if (imgUrl.startsWith('http')) { im.src = optImg(imgUrl, 420); im.hidden = false; } else im.hidden = true; }
  else return;
  if (bdg) { if (badgeText) { bdg.textContent = badgeText; bdg.hidden = false; } else bdg.hidden = true; }
  layer.hidden = false; fxVideoTimer = setTimeout(hideRoomVideoFx, videoUrl ? 10500 : 3200);
}
function showGambleWinBadge(winCoins) { const el = $('#gambleWinBadge'), nm = $('#gwbNum'); if (!el || !nm || winCoins <= 0) return; clearTimeout(winBadgeTimer); nm.textContent = String(Math.max(1, Math.round(winCoins / 10))); el.hidden = false; winBadgeTimer = setTimeout(() => { el.hidden = true; }, 1650); }
async function trackRoomBombBonus(roomId, spentAmt) {
  if (!roomId || spentAmt <= 0) return;
  const rRef = db.collection('rooms').doc(roomId);
  try {
    const res = await db.runTransaction(async tx => {
      const sn = await tx.get(rRef); if (!sn.exists) return null;
      const d = sn.data(), oldPot = Number(d.bombPot || 0), newPot = oldPot + spentAmt;
      const oldMil = Math.floor(oldPot / 2000000), newMil = Math.floor(newPot / 2000000);
      tx.update(rRef, { bombPot: newPot });
      return newMil > oldMil ? { hostUid: d.host } : null;
    });
    if (res && res.hostUid) {
      await db.collection('users').doc(res.hostUid).update({ coins: firebase.firestore.FieldValue.increment(500) });
      await pushSystemNotif(res.hostUid, 'Room Bomb Bonus', 'Congratulations on getting 500 coins in Room Bomb');
      const r = room(roomId); if (r) updRoom(roomId, { msgs: [...(r.msgs || []), { sys: true, gift: true, text: '💣 Room Bomb Bonus! +500 🪙 awarded to Room Owner!', time: Date.now() }].slice(-60) }).catch(() => {});
    }
  } catch {}
}

function seatHTML(r, i, isAdm, crowns) {
  const s = (r.seats || [])[i], isC = i < crowns, seatNo = i + 1;
  const rpBadge = (i === 0 && r.luckyBox?.active && r.luckyBox.remCoins > 0 && !(r.luckyBox.claimedUids || []).includes(me.uid)) ? `<div class="seat-rpkt-badge" data-open-lucky-claim="1"><img src="${ASSETS_NEW.luckyGift}" alt="🧧"><span id="seatRpTimer">05:00</span></div>` : '';
  if (!s) return `<div class="seatw"><button class="circ empty ${isC ? 'crown-empty' : ''}" data-sit="${i}"><img class="seat-ico" src="${isC ? SEAT_GOLD_ICON : SEAT_REG_ICON}" alt=""></button><small>${seatNo}</small>${rpBadge}</div>`;
  const se = (r.seatEmojis || {})[s.uid], showEmo = se && se.ts && (Date.now() - se.ts < 3800), spk = s.mic && activeSpeakers[s.uid];
  const uObj = findUser(s.uid), fr = uObj ? getActiveFrameImg(uObj) : (s.frame || '');
  return `<div class="seatw">${isAdm && s.uid !== r.host ? `<button class="kick" data-kick="${i}">✕</button>` : ''}<button class="circ ${spk ? 'speaking' : ''}" data-ucard="${esc(s.uid)}" data-useat="${i}">${avatarHTML(s.avatar, s.name, '', fr)}${showEmo ? `<span class="seat-emo">${esc(se.emoji)}</span>` : ''}<i class="mb">${s.mic ? MIC_ON_BLACK_SVG : MIC_OFF_BLACK_SVG}</i></button><small>${esc(s.name)}</small><em class="ht">🔥 ${k1(s.heat || 0)}</em>${rpBadge}</div>`;
}

function renderRoom() {
  const r = room(cur); if (!r) return;
  const n = layoutOf(r.layout), isAdm = r.host === me.uid || (r.admins || []).includes(me.uid), hU = findUser(r.host), crowns = charmCrownSlots(calcLevel(hU?.charmXP || 0).lv);
  $('#roomTitle').textContent = `${flagOf(r.country)} ${r.name}`; $('#roomId').innerHTML = hU ? idBadgeHTML(hU) : '';
  const cov = optImg(r.cover, 160); $('#rhAv').style.backgroundImage = cov ? `url('${esc(cov)}')` : 'none';
  const bg = $('#roomBg'), bgRaw = r.themeBg || hU?.activeThemeBg || r.bg, bgImg = optImg(bgRaw, 720);
  bg.style.backgroundImage = bgImg ? `url('${esc(bgImg)}')` : 'none'; bg.style.filter = (r.themeBg || hU?.activeThemeBg) ? 'brightness(0.76)' : 'blur(12px) brightness(.48)';
  $('#rCoin').textContent = k1(r.pot || 0); $('#rGameCoin').textContent = k1(r.gamePot || 0);
  const sat = (r.seats || []).filter(Boolean), cbs = Object.values(r.contributors || {}).sort((a, b) => b.amt - a.amt).slice(0, 3);
  $('#rTopContribs').innerHTML = (cbs.length ? cbs : sat.slice(0, 3)).map(u => `<span data-ucard="${esc(u.uid)}">${avatarHTML(u.avatar, u.name)}</span>`).join('');
  const reqCount = isAdm ? Object.keys(r.micRequests || {}).length : 0;
  $('#rOnl').innerHTML = `<i>${reqCount > 0 ? `✋${reqCount} · ` : ''}${Math.max(1, activePeopleCount(r))}</i>`;
  const vm = $('#viralMarquee'), vt = $('#viralMarqueeTxt'); if (r.viralAnnouncement && Date.now() - (r.viralAnnouncement.ts || 0) < 45000) { vm.hidden = false; vt.textContent = `🎉 ${r.viralAnnouncement.text} 🎉`; } else vm.hidden = true;
  const lEl = $('#rLucky'); if (r.lastLucky) { lEl.hidden = false; lEl.innerHTML = `<span>🎰 <b>${esc(r.lastLucky.name)}</b> ${esc(r.lastLucky.text)}</span><button data-open="spin">Play ›</button>`; } else lEl.hidden = true;
  const pkEl = $('#rRedPktBanner'), pkt = r.activePacket; if (pkt && pkt.remQty > 0 && !(pkt.claimed || []).includes(me.uid)) { pkEl.hidden = false; pkEl.innerHTML = `<span>🧧 <b>${esc(pkt.fromName)}</b> Red Packet (${pkt.remQty} left)</span><span>Claim ›</span>`; } else pkEl.hidden = true;

  const lbId = r.luckyBox?.active ? `${r.luckyBox.endTime}:${r.luckyBox.remCoins}` : '';
  const sig = `${r.id}|${n}|${isAdm}|${crowns}|${lbId}|` + Array.from({ length: n }, (_, k) => { const s = (r.seats || [])[k]; if (!s) return '_'; const uO = findUser(s.uid), fr = uO ? getActiveFrameImg(uO) : (s.frame || ''); return `${s.uid}:${s.mic}:${fr}`; }).join(',');
  if (sig !== lastSeatSig || !$('#stage').children.length) { lastSeatSig = sig; let i = 0; $('#stage').innerHTML = LAYOUTS[n].map(c => `<div class="srow ${c >= 6 ? 'cols-6' : 'cols-5'}">${Array.from({ length: c }, () => seatHTML(r, i++, isAdm, crowns)).join('')}</div>`).join(''); }
  else $$('#stage .seatw').forEach((w, idx) => { const s = (r.seats || [])[idx], h = w.querySelector('.ht'), circ = w.querySelector('.circ'); if (s && h) h.textContent = `🔥 ${k1(s.heat || 0)}`; if (s && circ) { circ.classList.toggle('speaking', !!(s.mic && activeSpeakers[s.uid])); const se = (r.seatEmojis || {})[s.uid], showEmo = se && se.ts && (Date.now() - se.ts < 3800), ex = circ.querySelector('.seat-emo'); if (showEmo && (!ex || ex.dataset.ts !== String(se.ts))) { if (ex) ex.remove(); const sp = document.createElement('span'); sp.className = 'seat-emo'; sp.dataset.ts = String(se.ts); sp.textContent = se.emoji; circ.appendChild(sp); } else if (!showEmo && ex) ex.remove(); } });
  updateLuckyBoxWidget(r);
  const mine = (r.seats || []).findIndex(s => s && s.uid === me.uid), on = mine >= 0 && r.seats[mine].mic;
  $('#micToggle').innerHTML = `<span class="${on ? '' : 'muted-slash'}"><img src="${ROOM_MIC_ICON_URL}" alt="Mic"></span>`;
  if (!$('#giftComboWrap').hidden) { const cc = $('#giftComboCoins'); if (cc) cc.textContent = `🪙 ${fmt(coins())}`; }
}

function updateLuckyBoxWidget(r) { const lb = r?.luckyBox; clearInterval(luckyTimerIv); if (!lb || !lb.active) return; const tick = () => { const rem = Math.max(0, (lb.endTime || 0) - Date.now()), sec = Math.ceil(rem / 1000), txt = rem <= 0 ? 'OPEN!' : `${two(Math.floor(sec / 60))}:${two(sec % 60)}`; const st = $('#seatRpTimer'); if (st) st.textContent = txt; const mt = $('#lcModalTimer'); if (mt) mt.textContent = txt; const ob = $('#rLuckyClaimBtn'); if (ob) ob.textContent = rem <= 0 ? (lb.cond === 'follow' ? 'Follow and Open' : 'Open Now') : `Wait ${txt}`; }; tick(); luckyTimerIv = setInterval(tick, 1000); }
function openLuckyClaimModal() { const r = room(cur), lb = r?.luckyBox; if (!r || !lb) return; const hostU = findUser(r.host) || { uid: r.host, num: '', name: r.hostName || 'Host', avatar: r.cover || '' }, rem = Math.max(0, (lb.endTime || 0) - Date.now()), sec = Math.ceil(rem / 1000); $('#luckyClaimBody').innerHTML = `${avatarHTML(hostU.avatar || r.cover, hostU.name, 'big', getActiveFrameImg(hostU))}<b style="font-size:16px">${esc(hostU.name)}</b><small style="color:#fef08a">${lb.cond === 'follow' ? 'Follow Host to get reward' : 'Lucky Red Packet Box'}</small><div style="background:rgba(0,0,0,.22);border-radius:12px;padding:8px 14px;width:100%"><b>${esc(hostU.name)}</b><small style="color:#fde68a">ID:${esc(hostU.num || '10000')}</small></div><div class="lr-timer" id="lcModalTimer">${rem <= 0 ? 'OPEN!' : `${two(Math.floor(sec / 60))}:${two(sec % 60)}`}</div><button class="lr-btn" id="rLuckyClaimBtn">${rem <= 0 ? (lb.cond === 'follow' ? 'Follow and Open' : 'Open Now') : `Wait ${two(Math.floor(sec / 60))}:${two(sec % 60)}`}</button><button class="xbtn" data-close="luckyClaimModal" style="margin-top:4px">✕</button>`; $('#luckyClaimModal').classList.add('show'); }
function renderRoomMsgSheet() { const list = dmThreads.map(th => { const pid = (th.participants || []).find(p => p !== me.uid); if (!pid || (me.blocked || []).includes(pid)) return null; const pr = findUser(pid) || { uid: pid, name: 'User', avatar: '' }; return { uid: pid, name: pr.name, avatar: pr.avatar || '', last: th.lastMsg || '', time: th.lastTime || Date.now(), unread: Number(th.unread?.[me.uid] || 0) }; }).filter(Boolean); $('#roomMsgList').innerHTML = list.length ? list.map(c => `<div class="rm-msg-row" data-dm-from-room="${esc(c.uid)}">${avatarHTML(c.avatar, c.name, 'sm')}<div class="grow" style="min-width:0"><div class="row" style="justify-content:space-between"><b>${esc(c.name)}</b><small>${chatTime(c.time)}</small></div><div class="rm-prev">${esc(c.last)}</div></div>${c.unread > 0 ? `<span class="rm-cnt">${c.unread}</span>` : ''}</div>`).join('') : '<p class="hint">No chat messages yet</p>'; }

function openUserCard(uid, seatIdx) {
  const r = cur ? room(cur) : null, u = findUser(uid) || (r && (r.seats || []).find(s => s && s.uid === uid)) || { uid, num: '—', name: 'User', avatar: '', country: 'ET', gender: '♂', age: 20 };
  const sIdx = r ? (typeof seatIdx === 'number' ? seatIdx : (r.seats || []).findIndex(s => s && s.uid === uid)) : -1, seated = r && sIdx >= 0 ? r.seats[sIdx] : null, isMe = uid === me.uid;
  const vHost = r && r.host === me.uid, vAdm = r && (vHost || (r.admins || []).includes(me.uid)), tAdm = r && (r.admins || []).includes(uid), tSil = r && (r.silenced || []).includes(uid);
  const c = getConnections(u), isFol = follows.includes(uid), gw = u.giftWall || [], fr = getActiveFrameImg(u);
  const svgMic = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="2"><rect x="9" y="3" width="6" height="10" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>`, svgOut = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`, svgGift = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="2"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8h14v-8"/></svg>`, svgChat = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, svgProf = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>`, svgFol = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M17 11h6"/></svg>`;
  const mgmt = (r && !isMe && vAdm && uid !== r.host) ? `<div class="uc-adm-row">${vHost ? `<button data-uc-act="admin" data-uid="${esc(uid)}">${svgProf}${tAdm ? 'Del Adm' : 'Set Room Admin'}</button>` : ''}<button data-uc-act="kick" data-uid="${esc(uid)}">${svgOut}Kick Out</button><button data-uc-act="silence" data-uid="${esc(uid)}">${svgMic}${tSil ? 'Unmute' : 'Silence'}</button>${seated ? `<button data-uc-act="mic" data-uid="${esc(uid)}" data-seat="${sIdx}">${svgMic}${seated.mic ? 'Mute' : 'Turn On'}</button><button data-uc-act="quitseat" data-uid="${esc(uid)}" data-seat="${sIdx}">${svgOut}Quit</button>` : ''}</div>` : (r && isMe && sIdx >= 0 ? `<div class="uc-adm-row"><button data-uc-act="quitseat" data-uid="${esc(uid)}" data-seat="${sIdx}">${svgOut}Stand Up</button><button data-act="edit">${svgProf}Edit</button></div>` : '');
  const bot = isMe ? `<div class="uc-actions"><button data-open-up="${esc(u.uid)}">${svgProf}Profile</button><button data-uc-act="gift" data-uid="${esc(uid)}">${svgGift}Send Gift</button><button data-act="edit">${svgProf}Edit</button></div>` : `<div class="uc-actions"><button data-uc-act="follow" data-uid="${esc(uid)}">${svgFol}${isFol ? 'Followed' : 'Follow'}</button><button data-uc-act="gift" data-uid="${esc(uid)}">${svgGift}Send Gift</button><button data-uc-act="chat" data-uid="${esc(uid)}">${svgChat}Chat</button></div>`;
  $('#userCardBody').innerHTML = `<div class="uc-av-wrap">${avatarHTML(u.avatar, u.name, '', fr)}</div><div class="uc-top-btns">${!isMe ? `<button data-open-cp="${esc(u.uid)}">💘</button>` : ''}${isAdmin() ? `<button data-adm-jump-uid="${esc(u.num)}">⚙️</button>` : ''}<button data-open-up="${esc(u.uid)}">👤</button><button data-uc-act="mention" data-name="${esc(u.name)}">@</button></div><div class="uc-scroll"><div class="uc-name">${esc(u.name)} ${ageTagHTML(u)} ${presenceBadgeHTML(u)}</div><div class="uc-meta">${idBadgeHTML(u)}<button class="copy" data-copy-num="${u.num || ''}">📋</button><span>${flagOf(u.country || 'ET')} ${esc(countryName(u.country || 'ET'))}</span></div><div class="uc-badges">${getAgencyBadgesHTML(u)}${vipImgHTML(u)}</div><div class="uc-stats"><div><b>${c.friends.length}</b><span>Friends</span></div><div><b>${c.following.length}</b><span>Following</span></div><div><b>${c.followers.length}</b><span>Followers</span></div></div><div class="uc-box"><div class="uc-box-hd"><span>Gift Wall (Lighted Up · ${gw.length})</span><small data-open-up="${esc(u.uid)}" style="cursor:pointer;color:#ff7a00">View Profile ›</small></div><div class="uc-icons">${gw.length ? gw.slice(0, 6).map(g => `<span>${g}</span>`).join('') : '<small>No gifts yet</small>'}</div></div>${mgmt}</div>${bot}`;
  $('#userCardSheet').classList.add('show');
}

function flushTaskData() { if (me?.taskData) updMe({ taskData: me.taskData }).catch(() => {}); }
async function joinRoom(id) {
  const r = room(id); if (cur && cur !== id) await leave();
  if (r) {
    const hasEnt = !!(me.equippedEntry && (!me.entryExpiry || me.entryExpiry > Date.now())), evId = Math.random().toString(36).slice(2, 9);
    const upd = { views: (r.views || 0) + 1, [`viewerMap.${me.uid}`]: Date.now(), msgs: [...(r.msgs || []), { sys: true, text: `🌙 Lv.${calcLevel(me.wealthXP || 0).lv} ${me.name} joined`, time: Date.now() }].slice(-60) };
    if (hasEnt && effectEntryOn) { seenEntryIds.add(evId); upd.lastEntryEvent = { id: evId, uid: me.uid, name: me.name, video: me.equippedEntry, ts: Date.now() }; }
    updRoom(id, upd).catch(() => {});
    if (hasEnt && effectEntryOn) playRoomVideoFx(me.equippedEntry, `✨ ${me.name} entered the room!`);
  }
  cur = id; lastSeatSig = ''; roomAudioMuted = false; await joinAgoraChannel(id); mini = false; screen = 'room'; backStack = []; render();
}
async function sit(i) {
  const r = room(cur); if (!r || (r.seats || [])[i]) return;
  if (i === 0 && r.host !== me.uid) return toast('Seat #1 is reserved for the Room Owner!');
  if (r.host === me.uid && i !== 0) { if ((r.seats || [])[0] && r.seats[0].uid === me.uid) return toast('Room Owner stays on Seat #1!'); if (!(r.seats || [])[0]) i = 0; else return toast('Room Owner only sits on Seat #1!'); }
  if (r.mic === 'apply' && r.host !== me.uid && !(r.admins || []).includes(me.uid)) {
    const reqs = r.micRequests || {};
    if (reqs[me.uid]) return toast('Mic request already sent — waiting for Host!');
    await updRoom(r.id, { [`micRequests.${me.uid}`]: { uid: me.uid, num: me.num, name: me.name, avatar: me.avatar || '', seat: i, ts: Date.now() } });
    return toast('✋ Mic request sent to Host!');
  }
  const nx = [...(r.seats || [])], old = nx.findIndex(s => s && s.uid === me.uid); if (old >= 0) nx[old] = null;
  await unpublishAgoraMic(); nx[i] = { uid: me.uid, num: Number(me.num), name: me.name, avatar: me.avatar || '', frame: getActiveFrameImg(me), mic: false, heat: 0 }; await updRoom(r.id, { seats: nx });
}
async function kick(i) { const r = room(cur); if (!r || (r.host !== me.uid && !(r.admins || []).includes(me.uid)) || !(r.seats || [])[i]) return; const s = r.seats[i]; if (s.uid === r.host) return toast('Cannot kick Room Owner'); const nx = [...r.seats]; nx[i] = null; await updRoom(r.id, { seats: nx, kicked: firebase.firestore.FieldValue.arrayUnion(s.uid), msgs: [...(r.msgs || []), { sys: true, text: `${s.name} removed`, time: Date.now() }].slice(-60) }); }
async function toggleMic() {
  const r = room(cur); if (!r) return; if ((r.silenced || []).includes(me.uid)) return toast('Silenced');
  const i = (r.seats || []).findIndex(s => s && s.uid === me.uid); if (i < 0) return toast('Tap a seat first!');
  const nx = [...r.seats], on = !nx[i].mic;
  if (on) { try { await publishAgoraMic(); nx[i] = { ...nx[i], mic: true, num: Number(me.num) }; } catch (er) { return toast(String(er.message || '').includes('HTTPS') ? 'Use HTTPS for Mic!' : 'Allow Mic permission in App Settings!'); } }
  else { await unpublishAgoraMic(); nx[i] = { ...nx[i], mic: false }; }
  await updRoom(r.id, { seats: nx });
}
async function leave() { const r = room(cur); flushTaskData(); hideRoomVideoFx(); clearInterval(luckyTimerIv); await leaveAgora(); clearTimeout(comboTimer); const cw = $('#giftComboWrap'); if (cw) cw.hidden = true; if (r) { const vm = { ...(r.viewerMap || {}) }; delete vm[me.uid]; await updRoom(r.id, { seats: (r.seats || []).map(s => s && s.uid === me.uid ? null : s), viewerMap: vm, [`micRequests.${me.uid}`]: firebase.firestore.FieldValue.delete() }).catch(() => {}); } cur = null; mini = false; lastSeatSig = ''; screen = 'lobby'; render(); }

function openRoomTools() {
  const r = room(cur), isOwner = r && r.host === me.uid, isAdm = r && (isOwner || (r.admins || []).includes(me.uid)), icImg = (u, sl = false) => `<span class="${sl ? 'muted-slash' : ''}"><img src="${u}" alt=""></span>`;
  $('#roomToolsGrid').innerHTML = [
    [icImg(TOOL_ICONS.sound, roomAudioMuted), roomAudioMuted ? 'Muted' : 'Sound', 'rtSound'], [icImg(TOOL_ICONS.share), 'Share', 'rtShare'], [icImg(TOOL_ICONS.music), 'Music', 'rtMusic'],
    ...(isOwner ? [[icImg(TOOL_ICONS.setting), 'Room Set', 'rtSet'], ['<span>👮</span>', 'Room Adm', 'rtAdm']] : []),
    ...(isAdm ? [['<span>🔒</span>', 'Set Pass', 'rtPass'], ['<span>🎙️</span>', 'Open all mic', 'rtOpenMic'], ['<span>🔇</span>', 'Close all mic', 'rtMuteMic']] : []),
    ['<span>🧧</span>', 'Red Packet', 'rtRedPkt'], ['<span>🎒</span>', 'Backpack', 'rtBag'], ['<span>✨</span>', 'Effect Setting', 'rtEffect'], ['<span>⚔️</span>', 'PK', 'rtPK']
  ].map(([ic, nm, id]) => `<button class="rt-btn" data-rtool="${id}">${ic}${nm}</button>`).join('');
  $('#roomToolsSheet').classList.add('show');
}
function renderRoomSettings() {
  const r = room(cur); if (!r || r.host !== me.uid) return;
  const ot = (me.backpack || []).map(id => STORE_ITEMS.find(x => x.id === id && x.cat === 'Theme')).filter(Boolean), cov = optImg(r.cover, 120);
  $('#roomSettingsBody').innerHTML = `<div class="card slist"><label class="strow" style="cursor:pointer"><span class="st">Room Cover</span><span class="sv row">${cov ? `<img src="${esc(cov)}" style="width:34px;height:34px;border-radius:8px;object-fit:cover">` : ''} ›</span><input type="file" id="rsEditCoverFile" accept="image/*" hidden></label><div class="strow"><span class="st">Room ID</span><span class="sv">${esc(r.id.slice(0, 8))}</span></div><button class="strow" id="rsEditName"><span class="st">Room Name</span><span class="sv">${esc(r.name)} ›</span></button><button class="strow" id="rsEditAnn"><span class="st">Room Description</span><span class="sv">${esc((r.ann || '').slice(0, 18))}... ›</span></button><button class="strow" id="rsOpenTypeModal"><span class="st">Room Type</span><span class="sv"><span class="tag" style="background:#9333ea">${esc(r.tag || 'Emotion')}</span> ›</span></button><div class="strow"><span class="st">Room Background</span><select id="rsThemeSel" style="border:0;background:transparent;font:inherit"><option value="">Cover Blur</option>${ot.map(th => `<option value="${esc(th.img)}" ${r.themeBg === th.img ? 'selected' : ''}>${esc(th.name)}</option>`).join('')}</select></div><button class="strow" id="rsSetPassBtn"><span class="st">Join Permissions</span><span class="sv">${r.pass ? '🔒 Password' : 'Everyone Can Join'} ›</span></button></div><div class="card slist"><button class="strow" id="rsSeatsBtn"><span class="st">Mic Seats</span><span class="sv">${r.layout || 20} ›</span></button><button class="strow" id="rsOpenMicModeBtn"><span class="st">Mic Mode</span><span class="sv">${r.mic === 'apply' ? 'Apply for Mic' : 'Free mic'} ›</span></button></div><div class="card slist"><button class="strow" id="rsOpenBlockBtn"><span class="st">Room Blacklist &amp; Kick Out</span><i>›</i></button></div><button class="btn logout-btn" id="deleteRoomBtn">Close &amp; Delete Party Room</button>`;
}
function openRoomTypeModal() { const r = room(cur); if (!r || r.host !== me.uid) return; $('#roomTypeBody').innerHTML = `<h3>Room Type</h3>${TAGS.map(tg => `<button class="strow" data-pick-rtype="${tg}"><span class="st">${tg}</span><span>${r.tag === tg ? '✅' : '○'}</span></button>`).join('')}<div class="row"><button class="btn ghostbtn" data-close="roomTypeModal">Cancel</button></div>`; $('#roomTypeModal').classList.add('show'); }
function openRoomMicModeSheet() { const r = room(cur); if (!r || r.host !== me.uid) return; $('#roomMicModeBody').innerHTML = `<div class="sheetHd"><b>Mic Mode</b><button class="xbtn" data-close="roomMicModeSheet">✕</button></div><button class="strow" data-pick-rmic="free"><span class="st">Free mic</span><span>${r.mic !== 'apply' ? '✅' : '○'}</span></button><button class="strow" data-pick-rmic="apply"><span class="st">Apply for Mic</span><span>${r.mic === 'apply' ? '✅' : '○'}</span></button>`; $('#roomMicModeSheet').classList.add('show'); }
function renderRoomMusic() { $('#rmMusicBody').innerHTML = roomMusicTracks.length ? roomMusicTracks.map((tr, i) => `<div class="rmu-row"><span style="font-size:24px">${activeMusicIdx === i ? '🎵' : '🎶'}</span><b class="grow">${esc(tr.name)}</b><button class="mini ${activeMusicIdx === i ? 'on' : ''}" data-play-rmtrack="${i}">${activeMusicIdx === i ? 'Playing' : 'Play'}</button></div>`).join('') + `<button class="btn ghostbtn" id="rmMusicStop">⏹ Stop Music</button>` : `<div class="rmu-empty"><div style="font-size:56px">📂</div><p class="hint">No music profile now</p><label class="btn teal-btn" style="cursor:pointer;max-width:260px">Add music from phone<input type="file" id="rmMusicFile2" accept="audio/*" multiple hidden></label></div>`; }
function renderRoomBlock() { const r = room(cur); if (!r) return; $$('#rbTabs button').forEach(b => b.classList.toggle('on', b.dataset.rb === rbTab)); const ids = rbTab === 'blacklist' ? (r.blacklist || r.kicked || []) : (r.kicked || []); $('#rbList').innerHTML = ids.length ? ids.map(uid => { const u = findUser(uid) || { uid, name: 'User', num: '—', avatar: '' }; return `<div class="card row">${avatarHTML(u.avatar, u.name, 'sm')}<div class="grow"><b>${esc(u.name)}</b><small>ID:${u.num}</small></div><button class="mini" data-rs-unkick="${esc(u.uid)}">UnLock</button></div>`; }).join('') : `<p class="hint">No users in ${rbTab}</p>`; }
function renderRoomSeats() { const r = room(cur); if (!r) return; selectedLayoutDraft = selectedLayoutDraft || layoutOf(r.layout); $('#rsSeatGrid').innerHTML = Object.keys(LAYOUTS).map(k => { const n = Number(k), rows = LAYOUTS[n].map(c => `<div class="rs-mini-row">${Array.from({ length: c }, () => '<i></i>').join('')}</div>`).join(''); return `<div class="rs-card ${selectedLayoutDraft === n ? 'on' : ''}" data-pick-layout="${n}">${selectedLayoutDraft === n ? '<span class="rs-chk">✓</span>' : ''}<div class="rs-mini-box">${rows}</div><b>${n} Seats</b></div>`; }).join(''); }
function renderRoomAdminScreen() { const r = room(cur); if (!r || r.host !== me.uid) return; const adms = (r.admins || []).map(uid => findUser(uid) || { uid, name: 'User', num: '—', avatar: '' }); $('#roomAdminBody').innerHTML = `<div class="card"><b>Invite Room Admin</b><div class="cs-checkrow" style="margin-top:8px"><input id="raUidIn" inputmode="numeric" placeholder="Input User ID"><button class="cs-checkbtn" id="raCheckBtn">Check</button></div>${raCheckedUser ? `<div class="cs-peer" style="margin-top:8px">${avatarHTML(raCheckedUser.avatar, raCheckedUser.name, 'sm')}<span class="grow">${esc(raCheckedUser.name)} (ID:${raCheckedUser.num})</span><button class="mini on" id="raAddGo">Add</button></div>` : ''}</div><div class="card"><b>Room Admin Setting (${adms.length})</b>${adms.map(a => `<div class="row" style="margin-top:10px">${avatarHTML(a.avatar, a.name, 'sm')}<div class="grow"><b>${esc(a.name)}</b><small>ID:${a.num}</small></div><button class="mini" data-ra-rem="${esc(a.uid)}">Remove</button></div>`).join('') || '<p class="hint">No room admins yet</p>'}</div>`; }

function openRoomRank() {
  const r = room(cur), box = $('#roomRankBox'); if (box) { box.classList.toggle('mode-game', rkTab === 'Game'); box.classList.toggle('mode-gift', rkTab !== 'Game'); }
  const cbs = Object.values(r?.contributors || {}).sort((a, b) => b.amt - a.amt), gcbs = Object.values(r?.gameContributors || {}).sort((a, b) => b.amt - a.amt);
  const src = rkTab === 'Game' ? (gcbs.length ? gcbs : gameWins.map(w => ({ uid: w.uid, name: w.userName, amt: w.win || 0, avatar: '' }))) : cbs, t3 = src.slice(0, 3), rest = src.slice(3, 15), myIdx = src.findIndex(x => x.uid === me.uid);
  const pod = (u, idx, cls) => u ? `<div class="rk-pod ${cls}"><div class="pod-shield-wrap ${cls}"><img class="pod-shield-bg" src="${ROOM_RANK_FRAMES[idx]}" alt=""><div class="pod-shield-av">${avatarHTML(u.avatar, u.name, 'sm')}</div></div><b>${esc(u.name)}</b><small style="color:#fde047">🪙 ${fmt(u.amt)}</small></div>` : '<div class="rk-pod"><span>—</span></div>';
  $('#roomRankBody').innerHTML = `<div class="gtabs" style="justify-content:center;display:flex;gap:14px;margin-bottom:6px">${['Game', 'Gift', 'Host Earnings'].map(tb => `<button class="${rkTab === tb ? 'on' : ''}" data-rkrank="${tb}">${tb}</button>`).join('')}</div><div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:8px;justify-content:center">${['Today', 'Yesterday', 'This Week', 'Last Week', 'This Month'].map(p => `<button class="mini ${rkPeriod === p ? 'on' : ''}" data-rrp="${p}">${p}</button>`).join('')}</div><div class="rk-podium">${pod(t3[1], 1, '')}${pod(t3[0], 0, 'p1')}${pod(t3[2], 2, '')}</div>${rest.map((u, i) => `<div class="rk-row"><b>${i + 4}</b>${avatarHTML(u.avatar, u.name, 'sm')}<b class="grow">${esc(u.name)}</b><span style="color:#fde047">🪙 ${fmt(u.amt)}</span></div>`).join('')}<div class="row" style="justify-content:space-between;background:rgba(0,0,0,.62);padding:8px 12px;border-radius:12px;margin-top:8px"><span>Your Rank: <b>${myIdx >= 0 ? `#${myIdx + 1}` : '—'}</b></span><span>🪙 ${myIdx >= 0 ? fmt(src[myIdx].amt) : 0}</span></div>`;
  $('#roomRankSheet').classList.add('show');
}

function openViewers() {
  const r = room(cur), vIds = Object.keys(r?.viewerMap || {}), sat = (r?.seats || []).filter(Boolean), seen = new Set(sat.map(s => s.uid)), list = [...sat, ...vIds.filter(id => !seen.has(id)).map(id => findUser(id) || { uid: id, name: 'Listener', avatar: '' })];
  const svipUsers = list.map(s => findUser(s.uid) || s).filter(u => u && u.vipLevel).slice(0, 4);
  const isAdm = r && (r.host === me.uid || (r.admins || []).includes(me.uid));
  const micReqs = isAdm ? Object.values(r?.micRequests || {}) : [];
  const reqHTML = micReqs.length ? `<div class="card" style="background:rgba(255,255,255,.12);border-color:rgba(250,204,21,.4);color:#fff;margin-bottom:8px"><b style="color:#fde047">✋ Mic Requests (${micReqs.length})</b>${micReqs.map(rq => `<div class="row" style="margin-top:8px">${avatarHTML(rq.avatar, rq.name, 'sm')}<b class="grow">${esc(rq.name)} (Seat #${(rq.seat || 1) + 1})</b><button class="mini on" data-mic-approve="${esc(rq.uid)}">Accept</button><button class="mini" data-mic-deny="${esc(rq.uid)}">✕</button></div>`).join('')}</div>` : '';
  $('#vwTitle').textContent = `Viewers · ${Math.max(1, list.length)}`;
  $('#viewersBody').innerHTML = `${reqHTML}<div class="svip-stage"><b style="color:#fde047;font-size:13px">SVIP Position(${svipUsers.length})</b><div class="svip-row">${[0, 1, 2, 3].map(i => { const sv = svipUsers[i]; return sv ? `<div class="svip-chair" data-open-up="${esc(sv.uid)}">${avatarHTML(sv.avatar, sv.name, 'sm', getActiveFrameImg(sv))}<span>${esc(sv.name)}</span></div>` : `<div class="svip-chair"><img class="chair-img" src="${SVIP_CHAIR_IMG}" alt="SVIP"><span>Empty</span></div>`; }).join('')}</div></div><small style="color:rgba(255,255,255,.78);margin-bottom:4px">Online user : ${Math.max(1, list.length)}</small>${list.map(s => { const uO = findUser(s.uid) || s, isF = follows.includes(s.uid); return `<div class="rk-row">${avatarHTML(s.avatar, s.name, 'sm', getActiveFrameImg(uO))}<div class="grow" data-open-up="${esc(s.uid)}" style="cursor:pointer"><b>${esc(s.name)}</b><small style="color:#fde047">Lv.${calcLevel(uO.wealthXP || 0).lv}</small></div>${s.uid === me.uid ? '' : `<button class="mini ${isF ? '' : 'on'}" data-follow="${esc(s.uid)}">${isF ? 'Following' : 'Follow'}</button>`}</div>`; }).join('') || '<p class="hint">No listeners</p>'}`;
  $('#viewersSheet').classList.add('show');
}

let rpCoins = 1000, rpQty = 10, rpMins = 5, rpCond = 'all', rpTab = 'send';
function openRedPacketModal() {
  const r = room(cur), recs = r?.packetRecords || [];
  $('#redPacketBody').innerHTML = `<div class="gtabs" style="display:flex;justify-content:center;gap:24px;margin:-4px 0 4px"><button class="${rpTab === 'send' ? 'on' : ''}" data-rp-tab="send">Red Packet</button><button class="${rpTab === 'record' ? 'on' : ''}" data-rp-tab="record">Record</button></div>${rpTab === 'record' ? (recs.length ? recs.map(rc => `<div class="rk-row"><b class="grow">${esc(rc.name)}</b><span style="color:#fde047">+🪙 ${fmt(rc.amt)}</span></div>`).join('') : '<p class="hint" style="color:rgba(255,255,255,.7)">No records yet</p>') : `<small style="color:#fecdd3">Total Coins in Red Packets</small><div class="rp-grid">${[100, 500, 1000, 5000, 10000].map(c => `<button class="rp-opt ${rpCoins === c ? 'on' : ''}" data-rp-c="${c}">🪙 ${c}</button>`).join('')}</div><small style="color:#fecdd3">Red Packet Quantity</small><div class="rp-grid">${[5, 10, 15, 20, 30, 50].map(q => `<button class="rp-opt ${rpQty === q ? 'on' : ''}" data-rp-q="${q}">🧧 x${q}</button>`).join('')}</div><small style="color:#fecdd3">Opening Time</small><div class="rp-grid" style="grid-template-columns:repeat(4,1fr)">${[[0, 'Open Now'], [3, '3min'], [5, '5min'], [10, '10min']].map(([m, l]) => `<button class="rp-opt ${rpMins === m ? 'on' : ''}" data-rp-m="${m}">${l}</button>`).join('')}</div><button class="strow" id="rpCondToggleBtn" style="color:#fff;border-color:rgba(255,255,255,.2)"><span>Participation Conditions</span><span class="sv" style="color:#fde047">${rpCond === 'follow' ? 'Follow the host ›' : 'All audiences ›'}</span></button><button class="btn" id="rpSendGo">Send Red Packets (🪙 ${rpCoins})</button>`}`;
  $('#redPacketModal').classList.add('show');
}
function openEffectModal() { $('#effectBody').innerHTML = `<div class="card slist" style="margin:0"><div class="strow"><span class="st">Entry Effect</span><label class="tgl"><input type="checkbox" id="fxEntryChk" ${effectEntryOn ? 'checked' : ''}><i></i></label></div><div class="strow"><b class="st">Gift Effect</b></div><button class="strow" data-fx-mode="all"><span class="st">Show All</span><span>${effectGiftMode === 'all' ? '✅' : '○'}</span></button><button class="strow" data-fx-mode="high"><div><b>High-Value Gift Effect</b><small>Only shows gifts &gt;= 5000 coins</small></div><span>${effectGiftMode === 'high' ? '✅' : '○'}</span></button><button class="strow" data-fx-mode="off"><span class="st">Disable All</span><span>${effectGiftMode === 'off' ? '✅' : '○'}</span></button></div>`; $('#effectModal').classList.add('show'); }
function openLayout() { renderRoomSeats(); goScreen('roomSeats'); }
const paintSay = () => { $('#sayBtn').textContent = $('#sayIn').value.trim() ? '➤' : '😊'; };
function toggleRoomEmojis() { const eb = $('#roomEmojiBox'); eb.innerHTML = SEAT_4D_EMOJIS.map(ic => `<button data-rm-emo="${ic}">${ic}</button>`).join(''); eb.hidden = !eb.hidden; }
async function say() { const i = $('#sayIn'), tx = i.value.trim().slice(0, 120); if (!tx) return toggleRoomEmojis(); const r = room(cur); if (!r || (r.silenced || []).includes(me.uid)) return toast('Silenced'); i.value = ''; paintSay(); const bbl = getActiveBubbleImg(me); await updRoom(r.id, { msgs: [...(r.msgs || []), { uid: me.uid, name: me.name, lv: calcLevel(me.wealthXP || 0).lv, text: tx, bubble: bbl || '', time: Date.now() }].slice(-60) }); }
function renderLog() { const r = room(cur); if (!r) return; $$('#rTabs button').forEach(b => b.classList.toggle('on', b.dataset.rt === chatTab)); const ls = (r.msgs || []).filter(m => chatTab === 'all' || (chatTab === 'chat' ? !m.sys : m.sys)), hd = r.ann ? `<div class="an">Announcement</div><div class="at">${esc(r.ann)}</div>` : '', lg = $('#rLog'); lg.innerHTML = hd + ls.map(m => m.sys ? `<div class="cm ${m.gift ? 'gift-cm' : 'sys'}">${esc(m.text)}</div>` : `<div class="cm ${m.bubble ? 'has-bubble' : ''}" ${m.bubble ? `style="background-image:url('${esc(m.bubble)}')"` : ''}><span class="lvl-b">🌙 ${m.lv || 1}</span><b data-ucard="${esc(m.uid)}">${esc(m.name)}</b>${esc(m.text)}</div>`).join(''); lg.scrollTop = lg.scrollHeight; }
function paintMini() { const b = $('#miniBub'), r = cur && mini ? room(cur) : null; b.hidden = !r; if (!r) return; const cov = optImg(r.cover, 160); b.style.backgroundImage = cov ? `url('${esc(cov)}')` : 'linear-gradient(135deg,#b45309,#451a03)'; const micOn = (r.seats || []).some(s => s && s.uid === me.uid && s.mic); b.innerHTML = `<button class="mx" data-mini="x">✕</button><div class="mb-foot">${micOn ? '🎙' : '🔇'} ${esc(r.name)}</div>`; }
function openMsgs(sys) { if (sys) return goScreen('sysMsg'); const ls = room(cur)?.msgs || []; $('#msgList').innerHTML = ls.map(m => m.sys ? `<div class="sysm">🔔 ${esc(m.text)}</div>` : `<div class="msg"><b>${esc(m.name)}</b> <small>${clock(m.time)}</small><p>${esc(m.text)}</p></div>`).join('') || '<p class="hint">No messages</p>'; $('#msgSheet').classList.add('show'); }

function openGift(tUid) { giftIdx = null; giftAllMode = false; const r = cur ? room(cur) : null; if (tUid) giftTarget = tUid; else if (r) { const f = (r.seats || []).find(Boolean); giftTarget = f ? f.uid : ''; } renderGift(); $('#giftSheet').classList.add('show'); }
function renderGift() {
  const r = cur && !mini ? room(cur) : null, re = $('#giftRecips');
  if (r) { re.hidden = false; re.innerHTML = (r.seats || []).filter(Boolean).map(s => `<button class="grec ${giftAllMode ? 'all-lit' : (giftTarget === s.uid ? 'on' : '')}" data-grec="${esc(s.uid)}" style="${s.avatar ? `background-image:url('${esc(optImg(s.avatar, 100))}')` : ''}">${s.avatar ? '' : esc(s.name[0].toUpperCase())}</button>`).join('') + `<button class="grec grec-all ${giftAllMode ? 'on' : ''}" data-grec="all">All</button>`; } else re.hidden = true;
  $$('#giftTabs button').forEach(b => b.classList.toggle('on', b.dataset.gt === giftTab));
  const list = GIFTS[giftTab] || [], slides = [];
  for (let start = 0; start < list.length; start += 8) { const chunk = list.slice(start, start + 8); slides.push(`<div class="gpage-slide">${chunk.map(([n, p, ic, bdg, img, , flg], k) => { const idx = start + k; return `<button class="gift ${giftIdx === idx ? 'on' : ''}" data-gi="${idx}">${bdg ? `<em class="gbadge">${esc(bdg)}</em>` : ''}${img ? `<img class="g-thumb" src="${esc(img)}" alt="">` : `<span>${ic}</span>`}<b>${esc(n)}</b><small>${flg?.useGcoin ? '🟣' : '🪙'} ${fmt(p)}</small></button>`; }).join('')}</div>`); }
  $('#giftGrid').innerHTML = slides.join('');
  const selG = giftIdx !== null ? list[giftIdx] : null, isGC = !!(selG && selG[6]?.useGcoin);
  $('#giftCoins').textContent = isGC ? `🟣 ${fmt(gCoins())} ›` : `🪙 ${fmt(coins())} ›`;
}
function showGiftBanner(sn, av, gn, gi, q, rl, cb, gImg) { const lr = $('#giftBannerLayer'); if (!lr) return; const d = document.createElement('div'); d.className = 'gban-item'; d.innerHTML = `${avatarHTML(av, sn)}<div class="gban-txt"><b>${esc(sn)}</b>Send ${esc(rl)} · ${esc(gn)}</div>${gImg ? `<img class="gban-thumb" src="${esc(optImg(gImg, 96))}">` : `<span class="gban-ico">${gi}</span>`}<span class="gban-cnt">x${q}${cb > 1 ? ` · 🔥${cb}` : ''}</span>`; lr.appendChild(d); while (lr.children.length > 2) lr.firstChild.remove(); setTimeout(() => d.remove(), 2200); }
function animateGiftFlyToSeat(imgOrIco, targetUid) { const lr = $('#flyGiftLayer'), r = room(cur); if (!lr || !r) return; const sIdx = (r.seats || []).findIndex(s => s && s.uid === targetUid), seatEl = $$('#stage .seatw')[sIdx], rect = seatEl ? seatEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: 200, width: 52, height: 52 }, el = document.createElement(imgOrIco.startsWith('http') ? 'img' : 'span'); if (imgOrIco.startsWith('http')) el.src = imgOrIco; else { el.textContent = imgOrIco; el.style.fontSize = '42px'; } el.className = 'fly-gift-item'; const sx = window.innerWidth / 2 - 27, sy = window.innerHeight - 110; el.style.left = sx + 'px'; el.style.top = sy + 'px'; lr.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => { const dx = rect.left + rect.width / 2 - 27 - sx, dy = rect.top + rect.height / 2 - 27 - sy; el.style.transform = `translate(${dx}px,${dy}px) scale(.38)`; el.style.opacity = '0'; })); setTimeout(() => el.remove(), 1200); }
function updateComboUI(visible, liveBal = coins()) { const cw = $('#giftComboWrap'), cb = $('#giftComboBtn'), cc = $('#giftComboCoins'); if (!cw || !cb || !cc) return; cw.hidden = !visible; if (visible) { cb.textContent = comboCount > 1 ? `Combo\nx${comboCount}` : 'Combo'; cc.textContent = `🪙 ${fmt(liveBal)}`; } }
function playOnlyGambleSound() { const gsp = $('#gambleSoundPlayer'); if (!gsp) return; gsp.currentTime = 0; gsp.volume = 0.9; gsp.play().catch(() => {}); }
function rollGambleCashback(spentCoins) {
  const r = Math.random();
  if (r < 0.50) return 0;
  if (r < 0.82) return Math.max(5, Math.round((spentCoins * (0.3 + Math.random() * 0.3)) / 10) * 10);
  if (r < 0.96) return Math.round((spentCoins * (1.0 + Math.random() * 0.8)) / 10) * 10;
  if (r < 0.996) return Math.round((spentCoins * (3.0 + Math.random() * 2.0)) / 10) * 10;
  return Math.round((spentCoins * (8.0 + Math.random() * 4.0)) / 10) * 10;
}

async function creditGiftToUser(uid, diamGain, chmGain, gName, gIco, qty, title) {
  const ref = db.collection('users').doc(uid), u = findUser(uid), today = agencyDayKey();
  if (!u || !u.taskData || u.taskData.day !== today) {
    return db.runTransaction(async tx => {
      const sn = await tx.get(ref); if (!sn.exists) return;
      const d = sn.data(), td = d.taskData || defaultTaskData();
      if (td.day !== today) { td.day = today; td.dailyCounts = {}; td.dailyClaimed = {}; td.todayEarnedPts = 0; td.micSec = 0; td.crownSec = 0; td.crownGiftPts = 0; td.claim30 = false; td.claim60 = false; td.claimCrown = false; }
      td.giftHistory = [...(td.giftHistory || []).filter(g => g.ts >= Date.now() - 6 * 86400000), { pts: diamGain, ts: Date.now() }];
      if (chmGain > 0) { td.crownGiftPts = Number(td.crownGiftPts || 0) + diamGain; td.dailyCounts['earn_1m'] = (td.dailyCounts['earn_1m'] || 0) + diamGain; td.dailyCounts['earn_2m'] = (td.dailyCounts['earn_2m'] || 0) + diamGain; }
      tx.update(ref, { points: Number(d.points || 0) + diamGain, giftDiamondsEarned: Number(d.giftDiamondsEarned || 0) + (chmGain > 0 ? diamGain : 0), charmXP: Number(d.charmXP || 0) + chmGain, giftWall: [...new Set([...(d.giftWall || []), gIco])].slice(0, 20), pointLog: [{ id: Math.random().toString(36).slice(2, 8), type: 'income', title, amt: diamGain, time: Date.now() }, ...(d.pointLog || [])].slice(0, 80), taskData: td });
    }).catch(() => {});
  }
  const inc = firebase.firestore.FieldValue.increment, newHist = [...(u.taskData.giftHistory || []).filter(g => g.ts >= Date.now() - 6 * 86400000), { pts: diamGain, ts: Date.now() }].slice(-50);
  const upd = { points: inc(diamGain), charmXP: inc(chmGain), giftWall: firebase.firestore.FieldValue.arrayUnion(gIco), 'taskData.giftHistory': newHist, pointLog: [{ id: Math.random().toString(36).slice(2, 8), type: 'income', title, amt: diamGain, time: Date.now() }, ...(u.pointLog || [])].slice(0, 80) };
  if (chmGain > 0) { upd.giftDiamondsEarned = inc(diamGain); upd['taskData.crownGiftPts'] = inc(diamGain); upd['taskData.dailyCounts.earn_1m'] = inc(diamGain); upd['taskData.dailyCounts.earn_2m'] = inc(diamGain); }
  return ref.update(upd).catch(() => {});
}
async function distributeGiftSplit(rUid, cost, gn, gi, q, isGambleGift = false, creditedVolSet = new Set()) {
  const u = findUser(rUid), admUid = getAdminUser().uid;
  if (rUid === admUid || rUid === ADMIN_UID || isAdmin(u)) { creditGiftToUser(admUid, isGambleGift ? Math.round(cost * 0.2) : cost, cost, gn, gi, q, `Gift: ${gn} x${q}`); return 0; }
  const hostShare = isGambleGift ? Math.round(cost * 0.2) : Math.round(cost * 0.70), pool30 = isGambleGift ? 0 : (cost - hostShare);
  creditGiftToUser(rUid, hostShare, cost, gn, gi, q, `Gift: ${gn} x${q}`);
  const agPaid = await propagateAgencyVolume(rUid, cost, !isGambleGift, creditedVolSet);
  return Math.max(0, pool30 - agPaid);
}
function sendGift(isCombo = false) {
  const tu = isCombo && lastGiftSend ? lastGiftSend.tab : giftTab, iu = isCombo && lastGiftSend ? lastGiftSend.idx : giftIdx, q = isCombo && lastGiftSend ? lastGiftSend.qty : Math.max(1, Number($('#giftQty').value || 1)), tgt = isCombo && lastGiftSend ? lastGiftSend.target : (giftAllMode ? 'all' : giftTarget);
  const g = iu !== null ? (GIFTS[tu] || [])[iu] : null; if (!g) return toast('Select a gift');
  const flg = g[6] || {}, admUid = getAdminUser().uid;
  if (flg.viral && !isCombo) { $('#giftSheet').classList.remove('show'); return $('#luckyViralModal').classList.add('show'); }
  if (screen === 'dm' && activePeerUid && !isCombo) {
    const c = g[1] * q; if (coins() < c) { toast('Insufficient coins!'); return openRechargeModal(); }
    inflightCoinDelta -= c; updMe({ coins: firebase.firestore.FieldValue.increment(-c), wealthXP: firebase.firestore.FieldValue.increment(c) }).finally(() => { inflightCoinDelta += c; });
    const cvSet = new Set(); distributeGiftSplit(activePeerUid, c, g[0], g[2], q, Boolean(flg.gamble), cvSet).then(aS => { if (aS > 0) creditGiftToUser(admUid, aS, 0, g[0], g[2], q, `Comm: ${g[0]}`); propagateAgencyVolume(me.uid, c, false, cvSet); });
    sendDM({ kind: 'gift', giftName: `${g[0]} x${q}`, giftIco: g[2], coins: c }); playSFX('gift'); $('#giftSheet').classList.remove('show'); return;
  }
  const r = room(cur); if (!r) return;
  const targets = tgt === 'all' ? (r.seats || []).filter(Boolean) : (r.seats || []).filter(s => s && s.uid === tgt);
  if (!targets.length) return toast('Tap a speaker or All!');
  const perC = g[1] * q, totC = perC * targets.length, useGC = !!(flg.useGcoin && gCoins() >= totC);
  if (!useGC && coins() < totC) { if (isCombo) { updateComboUI(false); clearTimeout(comboTimer); comboCount = 0; } toast(`Insufficient coins! Need 🪙 ${fmt(totC)}`); return openRechargeModal(); }

  const isGamble = !!flg.gamble, lb = isGamble ? rollGambleCashback(totC) : 0;
  if (isGamble && !flg.silent) playOnlyGambleSound(); else if (!isGamble) playSFX('gift');
  if (isGamble && lb > 0) showGambleWinBadge(lb);

  const netDelta = useGC ? lb : (-totC + lb); inflightCoinDelta += netDelta;
  const rLab = tgt === 'all' ? `All (${targets.length})` : targets[0].name, evId = Math.random().toString(36).slice(2, 9); seenGiftIds.add(evId);
  const allowFx = effectGiftMode === 'all' || (effectGiftMode === 'high' && totC >= 5000);
  if (allowFx && (g[5] || flg.fullScreen)) playRoomVideoFx(g[5] || '', `${me.name} sent ${g[0]}`, g[4] || g[2]);
  $('#giftSheet').classList.remove('show');
  showGiftBanner(me.name, me.avatar, g[0], g[2], q, rLab, isGamble ? (isCombo ? comboCount + q : q) : 1, g[4]);
  targets.forEach(t => animateGiftFlyToSeat(g[4] || g[2], t.uid));

  if (isGamble) { comboCount = isCombo ? comboCount + q : q; lastGiftSend = { tab: tu, idx: iu, qty: q, target: tgt }; updateComboUI(true, coins()); clearTimeout(comboTimer); comboTimer = setTimeout(() => { updateComboUI(false); comboCount = 0; }, 5200); }
  else { updateComboUI(false); comboCount = 0; }

  const meUpd = { wealthXP: firebase.firestore.FieldValue.increment(totC) };
  if (useGC) { meUpd.gCoins = firebase.firestore.FieldValue.increment(-totC); if (lb > 0) meUpd.coins = firebase.firestore.FieldValue.increment(lb); }
  else meUpd.coins = firebase.firestore.FieldValue.increment(netDelta);
  updMe(meUpd).finally(() => { inflightCoinDelta -= netDelta; });

  const creditedVolSet = new Set();
  Promise.all(targets.map(s => distributeGiftSplit(s.uid, perC, g[0], g[2], q, isGamble, creditedVolSet))).then(cuts => { const totAdm = cuts.reduce((a, b) => a + b, 0); if (totAdm > 0) creditGiftToUser(admUid, totAdm, 0, g[0], g[2], q, `Commission: ${g[0]}`); propagateAgencyVolume(me.uid, totC, false, creditedVolSet); });
  trackRoomBombBonus(r.id, totC);

  const nxSeats = (r.seats || []).map(s => s && targets.some(t => t.uid === s.uid) ? { ...s, heat: (s.heat || 0) + perC } : s), cbs = { ...(r.contributors || {}) };
  cbs[me.uid] = { uid: me.uid, name: me.name, avatar: me.avatar || '', amt: (cbs[me.uid]?.amt || 0) + totC };
  const logMsgs = [...(r.msgs || []), { sys: true, gift: true, text: `Send ${rLab} ${g[2]} x${q}`, time: Date.now() }];
  if (lb > 0) logMsgs.push({ sys: true, gift: true, text: `Win 🪙 ${fmt(lb)} by sending ${g[2]} x${q}`, time: Date.now() + 1 });
  updRoom(r.id, { pot: (r.pot || 0) + totC, contributors: cbs, seats: nxSeats, lastGiftEvent: { id: evId, senderUid: me.uid, senderName: me.name, senderAv: me.avatar || '', giftName: g[0], giftIco: g[2], giftImg: g[4] || '', video: g[5] || '', fullScreen: !!flg.fullScreen, cost: totC, qty: q, recipLabel: rLab, ts: Date.now() }, msgs: logMsgs.slice(-60) }).catch(() => {});
}

function startCreate(tag) { if (!me.avatar) { toast('Upload photo first'); return openProfile('create'); } draft = { cover: '', tag: tag && TAGS.includes(tag) ? tag : 'Emotion', mic: 'free', seats: 20 }; $('#cTitle').value = ''; $('#cAnn').value = ''; paintCreate(); goScreen('create'); }
function closeCreate() { screen = 'lobby'; backStack = []; render(); }
function paintCreate() { $$('#cTags button').forEach(b => b.classList.toggle('on', b.dataset.ctag === draft.tag)); $$('#cMic button').forEach(b => b.classList.toggle('on', b.dataset.cmic === draft.mic)); $('#cSeatTxt').textContent = seatLabel(draft.seats); const bx = $('#cPhotoBox'); bx.style.backgroundImage = draft.cover ? `url('${esc(optImg(draft.cover, 240))}')` : 'none'; bx.classList.toggle('has', !!draft.cover); }
async function pickCover(f) { if (!f) return; toast('Uploading...'); try { draft.cover = await uploadToCloudinary(f, 'image'); } catch { draft.cover = await toDataURL(f, 360); } paintCreate(); toast('Ready ✓'); }
function openSeatSheet() { $('#seatGrid').innerHTML = Object.keys(LAYOUTS).map(k => `<button class="lopt ${Number(k) === draft.seats ? 'on' : ''}" data-cseat="${k}"><b>${k}</b>Seats</button>`).join(''); $('#seatSheet').classList.add('show'); }
async function createOk() { const nm = $('#cTitle').value.trim().slice(0, 30), an = $('#cAnn').value.trim().slice(0, 100); if (!draft.cover || !nm || !an) return toast('Add cover, title & announcement'); const n = layoutOf(draft.seats), dr = await db.collection('rooms').add({ name: nm, country: country === 'ALL' ? (me.country || 'ET') : country, host: me.uid, hostName: me.name, cover: draft.cover, bg: draft.cover, roomFrameImg: getActiveRoomFrameImg(me) || '', tag: draft.tag, mic: draft.mic, ann: an, layout: n, seats: Array(n).fill(null), admins: [], silenced: [], kicked: [], blacklist: [], micRequests: {}, contributors: {}, gameContributors: {}, viewerMap: { [me.uid]: Date.now() }, msgs: [{ sys: true, text: `📢 ${an}`, time: Date.now() }], views: 1, pot: 0, gamePot: 0, bombPot: 0, createdAt: Date.now() }); joinRoom(dr.id); }

function renderProfileAlbumGrid() { const wrap = $('#pSellerAlbumWrap'), grid = $('#pSellerAlbumGrid'); if (!wrap || !grid) return; wrap.hidden = !isSeller(); if (!isSeller()) return; grid.innerHTML = [0, 1, 2, 3].map(i => { const u = pendingAlbumDraft[i]; return `<div class="p-album-slot" ${u ? `style="background-image:url('${esc(optImg(u, 160))}')"` : ''} data-pick-al="${i}">${u ? `<button type="button" class="del-al" data-del-al="${i}">✕</button>` : '+'}</div>`; }).join(''); }
function openProfile(nx) {
  profileNext = nx || ''; pendingAvatar = me.avatar || ''; pendingAlbumDraft = Array.isArray(me.album) ? [...me.album] : [];
  const needNameFee = Date.now() - (me.joined || 0) > 2 * 86400000, locked = !isAdmin();
  $('#pName').value = me.name || ''; $('#pNameFeeNote').textContent = needNameFee ? '(7,000 🪙 fee to change)' : '(Free within 2 days)';
  $('#pGender').value = me.gender || '♂';
  $$('#pGenderCards [data-pgend]').forEach(b => { b.classList.toggle('on', b.dataset.pgend === ($('#pGender').value || '♂')); b.classList.toggle('locked', locked); });
  $('#pAge').value = me.age || 20; $('#pAge').disabled = locked;
  if ($('#pBday')) { $('#pBday').value = me.bday || ''; $('#pBday').disabled = locked; }
  $('#pBio').value = me.bio || '';
  $('#pCountry').innerHTML = COUNTRIES.filter(c => c.code !== 'ALL').map(c => `<option value="${c.code}" ${c.code === (me.country || 'ET') ? 'selected' : ''}>${c.flag} ${esc(c.name)}</option>`).join('');
  $('#pCountry').disabled = locked;
  $('#pPrev').innerHTML = avatarHTML(pendingAvatar, me.name, 'big', getActiveFrameImg(me));
  renderProfileAlbumGrid(); $('#profileModal').classList.add('show');
}
async function saveProfile() {
  const nm = $('#pName').value.trim().slice(0, 20); if (!nm || !pendingAvatar) return toast('Name & Photo required');
  const upd = { avatar: pendingAvatar, bio: $('#pBio').value.trim().slice(0, 140) };
  if (isSeller()) upd.album = pendingAlbumDraft.filter(Boolean).slice(0, 4);
  if (isAdmin()) { upd.gender = $('#pGender').value || '♂'; upd.age = Math.max(18, Math.min(90, Number($('#pAge').value || 20))); upd.bday = $('#pBday')?.value || ''; upd.country = $('#pCountry').value || 'ET'; }
  if (nm !== me.name) { const needFee = !isAdmin() && (Date.now() - (me.joined || 0) > 2 * 86400000); if (needFee) { if (coins() < 7000) return toast('Changing nickname after 2 days costs 7,000 Coins!'); upd.coins = firebase.firestore.FieldValue.increment(-7000); } upd.name = nm; }
  await updMe(upd); $('#profileModal').classList.remove('show'); toast('Saved ✓'); if (profileNext === 'create') startCreate();
}
async function logout() { flushTaskData(); localStorage.removeItem('lv_has_uid'); await leaveAgora(); try { const sl = window.Capacitor?.Plugins?.SocialLogin; if (sl) await sl.logout({ provider: 'google' }).catch(() => {}); } catch {} await auth.signOut(); }
async function toggleFollow(uid) { if (!uid || uid === me.uid) return; const has = follows.includes(uid); follows = has ? follows.filter(u => u !== uid) : [...follows, uid]; localStorage.setItem('lv_follow_cache', JSON.stringify(follows)); await updMe({ follows }).catch(() => {}); await db.collection('users').doc(uid).update({ followers: has ? firebase.firestore.FieldValue.arrayRemove(me.uid) : firebase.firestore.FieldValue.arrayUnion(me.uid) }).catch(() => {}); render(); }
function openSearch() { searchQ = ''; $('#sInput').value = ''; goScreen('search'); setTimeout(() => $('#sInput').focus(), 50); }

let authMode = 'mail';
async function openAuth(m) {
  if (m === 'google') {
    toast('Opening Google...');
    const sl = window.Capacitor?.Plugins?.SocialLogin;
    if (sl) {
      try {
        await sl.initialize({ google: { webClientId: GOOGLE_WEB_CLIENT_ID, mode: 'online', skipAuthOnlyAuthorizationAfterSignIn: true } });
        const res = await sl.login({ provider: 'google', options: { filterByAuthorizedAccounts: false } });
        const idToken = res?.result?.idToken;
        if (!idToken) return toast('Google sign-in cancelled');
        const cred = firebase.auth.GoogleAuthProvider.credential(idToken);
        await auth.signInWithCredential(cred);
      } catch (e) {
        toast('Google Sign-In error: ' + (e.message || 'Check SHA-1 & Firebase setup'));
      }
      return;
    }
    const p = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(p).catch(e => {
      if (e.code === 'auth/popup-blocked') auth.signInWithRedirect(p);
      else toast(e.message || 'Use Sign in with Mail or ID');
    });
    return;
  }
  authMode = m === 'id' ? 'id' : 'mail';
  const isMail = authMode === 'mail';
  $('#authTitle').textContent = isMail ? 'Sign in with Mail' : 'Log in with ID';
  $('#aEmail').hidden = !isMail;
  $('#aId').hidden = isMail;
  $('#aEmail').value = ''; $('#aId').value = ''; $('#aPw').value = '';
  $('#aGo').disabled = false; $('#aGo').textContent = 'Log in';
  $('#authSheet').classList.add('show');
}
async function authGo() {
  const pw = $('#aPw').value, btn = $('#aGo');
  if (pw.length < 6) return toast('Password min 6 chars');
  btn.disabled = true; btn.textContent = 'Logging in...';
  try {
    if (authMode === 'mail') {
      const em = $('#aEmail').value.trim();
      if (!em.includes('@')) { btn.disabled = false; btn.textContent = 'Log in'; return toast('Enter a valid Email'); }
      await auth.signInWithEmailAndPassword(em, pw);
    } else {
      const v = $('#aId').value.trim();
      if (!v) { btn.disabled = false; btn.textContent = 'Log in'; return toast('Enter User ID'); }
      const s = await db.collection('users').where('num', '==', Number(v)).limit(1).get();
      if (s.empty || !s.docs[0].data().email) { btn.disabled = false; btn.textContent = 'Log in'; return toast('User ID not found'); }
      await auth.signInWithEmailAndPassword(s.docs[0].data().email, pw);
    }
    $('#authSheet').classList.remove('show'); $('#aPw').value = '';
  } catch (e) {
    toast(e.message || 'Incorrect credentials');
  }
  btn.disabled = false; btn.textContent = 'Log in';
}

$$('[data-auth]').forEach(b => { b.onclick = () => openAuth(b.dataset.auth); });
$('#obPhoto').onchange = e => { const f = e.target.files[0]; if (f) openCropper(f, u => { obPendingPhoto = u; $('#obPhotoPrev').innerHTML = avatarHTML(u, $('#obName').value || 'U', 'big'); }); e.target.value = ''; };
$$('#obGenderCards [data-ob-gend]').forEach(b => { b.onclick = () => { $('#obGender').value = b.dataset.obGend; $$('#obGenderCards [data-ob-gend]').forEach(x => x.classList.toggle('on', x === b)); }; });
$('#obCancelBtn').onclick = async () => { pendingGoogleUser = null; await auth.signOut(); show('nameScreen'); };
$('#obGoBtn').onclick = async () => {
  if (!pendingGoogleUser) return;
  const nm = $('#obName').value.trim().slice(0, 20), bday = $('#obBday').value, gd = $('#obGender').value || '♂', inv = $('#obInvite').value.trim();
  if (!nm) return toast('Enter your Full Name');
  if (!bday) return toast('Select your Birthday');
  const dt = new Date(bday), age = Math.floor((Date.now() - dt.getTime()) / (365.25 * 86400000));
  if (isNaN(age) || age < 18 || age > 90) return toast('Must be 18+ years old');
  const btn = $('#obGoBtn'); btn.disabled = true; btn.textContent = 'Creating...';
  try {
    const fbU = pendingGoogleUser;
    await createNewUserDoc(fbU, { name: nm, avatar: obPendingPhoto || fbU.photoURL || '', gender: gd, age, bday, invCode: inv });
    pendingGoogleUser = null;
    attachListeners(fbU.uid);
    setTimeout(() => ensureAgoraSDK(), 900);
  } catch (e) { toast('Setup error: ' + (e.message || e)); }
  btn.disabled = false; btn.textContent = 'Enter Lusi ✓';
};

$('#accPwSetBtn').onclick = async () => {
  const pw = $('#accPwNew').value, pw2 = $('#accPwVerify').value, u = auth.currentUser;
  if (!u) return;
  if (pw.length < 6) return toast('Password must be at least 6 characters');
  if (pw !== pw2) return toast('Passwords do not match!');
  const btn = $('#accPwSetBtn'); btn.disabled = true; btn.textContent = 'Saving...';
  try {
    const hasPw = (u.providerData || []).some(p => p.providerId === 'password');
    if (!hasPw && u.email) {
      const cred = firebase.auth.EmailAuthProvider.credential(u.email, pw);
      await u.linkWithCredential(cred);
    } else {
      await u.updatePassword(pw);
    }
    $('#accPwNew').value = ''; $('#accPwVerify').value = '';
    toast('✅ Account Password Set! You can now log in with Email or ID.');
    goBack();
  } catch (e) {
    if (e.code === 'auth/requires-recent-login') toast('Please Sign Out & log back in once, then set password!');
    else toast(e.message || 'Could not update password');
  }
  btn.disabled = false; btn.textContent = 'Set';
};

$('#retrieveAccBtn').onclick = () => { $('#retEmailIn').value = ''; $('#retrieveAccModal').classList.add('show'); };
$('#retVerifyBtn').onclick = async () => { let v = $('#retEmailIn').value.trim(), em = v; if (!v) return toast('Enter Email or ID'); if (!v.includes('@')) { const s = await db.collection('users').where('num', '==', Number(v)).limit(1).get(); if (s.empty || !s.docs[0].data().email) return toast('ID not found'); em = s.docs[0].data().email; } auth.sendPasswordResetEmail(em).then(() => { $('#retrieveAccModal').classList.remove('show'); toast('Recovery link sent ✓'); }).catch(e => toast(e.message || 'Error')); };
$('#lgTermsLink').onclick = () => openLegalDoc('terms');
$('#aGo').onclick = authGo; $('#aPw').addEventListener('keydown', e => { if (e.key === 'Enter') authGo(); });
$('#fab').onclick = () => { const mr = rooms.find(r => r.host === me.uid); if (mr) return joinRoom(mr.id); const wLv = calcLevel(me.wealthXP || 0).lv; if (!isAdmin() && me.role !== 'agent' && wLv < 5) return toast(`Reach Wealth Lv.5 to open a Room! Current: W.Lv.${wLv}`); startCreate(); };
$('#refreshHomeBtn').onclick = () => { const pr = $('#pullRefresh'); pr.hidden = false; pr.textContent = '↻ ' + t('refresh_ok'); renderHome(); setTimeout(() => pr.hidden = true, 1200); };
$('#cClose').onclick = closeCreate; $('#cGo').onclick = createOk; $('#cSeats').onclick = openSeatSheet;
$('#cPhoto').onchange = e => { pickCover(e.target.files[0]); e.target.value = ''; };
$('#pPhoto').onchange = e => { const f = e.target.files[0]; if (f) openCropper(f, u => { pendingAvatar = u; $('#pPrev').innerHTML = avatarHTML(u, me.name, 'big', getActiveFrameImg(me)); }); e.target.value = ''; };
let activeAlbumSlot = 0;
$('#pAlbumFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; toast('Uploading album photo...'); let u; try { u = await uploadToCloudinary(f, 'image'); } catch { u = await toDataURL(f, 480); } pendingAlbumDraft[activeAlbumSlot] = u; renderProfileAlbumGrid(); e.target.value = ''; toast('Added ✓'); };
if ($('#pBday')) $('#pBday').onchange = e => { const dt = new Date(e.target.value); if (!isNaN(dt)) { const ag = Math.max(18, Math.min(90, new Date().getFullYear() - dt.getFullYear())); $('#pAge').value = String(ag); } };
$('#cropZoom').oninput = e => { cropZoom = Number(e.target.value); drawCropCanvas(); };
$('#cropCancel').onclick = () => $('#cropModal').classList.remove('show');
$('#cropSave').onclick = () => { $('#cropCanvas').toBlob(async b => { toast('Uploading...'); let u; try { u = await uploadToCloudinary(b, 'image'); } catch { u = $('#cropCanvas').toDataURL('image/jpeg', 0.85); } $('#cropModal').classList.remove('show'); if (cropCb) cropCb(u); toast('Cropped ✓'); }, 'image/jpeg', 0.88); };
(() => { const cv = $('#cropCanvas'); let dr = false, lx = 0, ly = 0; cv.addEventListener('pointerdown', e => { dr = true; lx = e.clientX; ly = e.clientY; }); window.addEventListener('pointermove', e => { if (!dr) return; cropX += e.clientX - lx; cropY += e.clientY - ly; lx = e.clientX; ly = e.clientY; drawCropCanvas(); }); window.addEventListener('pointerup', () => { dr = false; }); })();
$('#pSave').onclick = saveProfile; $('#pCancel').onclick = () => $('#profileModal').classList.remove('show');
$('#searchBtn').onclick = openSearch; $('#inSearch').onclick = openSearch; $('#homeTaskBtn').onclick = () => goScreen('task');
$('#inCommentsBtn').onclick = () => goScreen('momentInbox');
$('#homeRankBtn').onclick = () => goScreen('globalRank'); $('#gRankBtn').onclick = () => goScreen('globalRank'); $('#rgRankBtn').onclick = () => { $('#roomGamesSheet').classList.remove('show'); openRoomRank(); };
$('#sInput').addEventListener('input', e => { searchQ = e.target.value; renderSearch(); });
$('#leaveBtn').onclick = leave; $('#shareBtn').onclick = openShareModal; $('#miniBtn').onclick = () => { mini = true; screen = 'lobby'; render(); };
$('#rTaskBtn').onclick = () => { mini = true; backStack.push('room'); goScreen('task'); };
$('#rSpinWidgetBtn').onclick = () => { mini = true; backStack.push('room'); goScreen('spin'); };
$('#rCoinPill').onclick = () => { rkTab = 'Gift'; openRoomRank(); };
$('#rRankPill').onclick = () => { rkTab = 'Game'; openRoomRank(); };
$('#rOnl').onclick = openViewers;
$('#rGameBtn').onclick = () => { $('#roomGamesGrid').innerHTML = GAMES.map(g => `<button class="gt" data-play-game="${esc(g.n)}"><span class="gimg"><img class="greal" src="${esc(g.img)}"></span><span class="gn">${esc(g.n)}</span></button>`).join('') + `<button class="gt" data-open="spin"><span class="gimg"><img class="greal" src="${ASSETS_NEW.spinImg}"></span><span class="gn">Lucky Spin</span></button>`; $('#roomGamesSheet').classList.add('show'); };
$('#settingsBtn').onclick = openRoomTools; $('#micToggle').onclick = toggleMic; $('#sayBtn').onclick = say;
$('#sayIn').addEventListener('input', paintSay); $('#sayIn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if ($('#sayIn').value.trim()) say(); } });
$('#msgBtn').onclick = () => { renderRoomMsgSheet(); $('#roomMsgSheet').classList.add('show'); };
$('#giftBtn').onclick = () => openGift(); $('#giftSend').onclick = () => sendGift(false); $('#giftComboBtn').onclick = () => sendGift(true);
$('#giftQtyBtn').onclick = e => { e.stopPropagation(); $('#qtyPopover').hidden = !$('#qtyPopover').hidden; };
$('#spinGoBtn').onclick = executeSpinWheel;
$('#lvLaunchBtn').onclick = async () => { const r = room(cur); if (!r) return; const amt = Number($('#lvCoinsSel').value) || 1000, mins = Number($('#lvMinsSel').value) || 5; if (coins() < amt) return toast('Insufficient coins!'); await updMe({ coins: firebase.firestore.FieldValue.increment(-amt) }); propagateAgencyVolume(me.uid, amt, false); trackRoomBombBonus(r.id, amt); const txt = `${me.name} launched a ${fmt(amt)} Coins Lucky Box in ${r.name}!`; await updRoom(r.id, { luckyBox: { active: true, senderUid: me.uid, senderName: me.name, totalCoins: amt, remCoins: amt, cond: 'follow', endTime: Date.now() + mins * 60000, claimedUids: [] }, viralAnnouncement: { text: txt, ts: Date.now() } }); rooms.forEach(rm => { if (rm.id !== r.id) updRoom(rm.id, { viralAnnouncement: { text: txt, ts: Date.now() } }).catch(() => {}); }); $('#luckyViralModal').classList.remove('show'); toast('🎁 Lucky Box launched on Seat #1!'); };

$('#gpCloseBtn').onclick = closeGamePlayModal;
$('#gpMenuBtn').onclick = () => { const d = $('#gpDropdown'); d.hidden = !d.hidden; $('#gpDropSound').textContent = msgPrefs.sound ? '🔊 Sound: ON' : '🔇 Sound: OFF'; };
$('#gpDropSound').onclick = () => { msgPrefs.sound = !msgPrefs.sound; localStorage.setItem('lv_msgprefs', JSON.stringify(msgPrefs)); $('#gpDropSound').textContent = msgPrefs.sound ? '🔊 Sound: ON' : '🔇 Sound: OFF'; syncGameAudio(); };
$('#gpDropRule').onclick = () => { $('#gpDropdown').hidden = true; openGameRules(); };
$('#gpDropRank').onclick = () => { $('#gpDropdown').hidden = true; openRoomRank(); };
$('#gpDropExit').onclick = closeGamePlayModal;

$('#ptDetailsBtn').onclick = () => goScreen('pointsDetail'); $('#ptEye').onclick = () => { hideFrozen = !hideFrozen; renderPoints(); };
$('#ptExQty').addEventListener('input', () => { $('#ptExResult').textContent = `🪙 ${fmt(Math.max(0, Math.floor(Number($('#ptExQty').value || 0))))} Coins`; });
$('#ptExBtn').onclick = () => { const q = Math.floor(Number($('#ptExQty').value || 0)); if (!q || q < 100000 || q > points()) return toast(q < 100000 ? 'Minimum exchange is 100,000 Diamonds!' : 'Insufficient Diamonds'); requireSecurityPin(async () => { await updMe({ points: firebase.firestore.FieldValue.increment(-q), coins: firebase.firestore.FieldValue.increment(q) }); propagateAgencyVolume(me.uid, q, false); $('#ptExQty').value = ''; toast('Exchanged ✓'); }); };
$('#ptTrxBtn').onclick = () => { const u = findUserByNum($('#ptTrxId').value), q = Math.floor(Number($('#ptTrxQty').value || 0)); if (!u || u.uid === me.uid || q <= 0 || q > points()) return toast('Invalid'); requireSecurityPin(async () => { await updMe({ points: firebase.firestore.FieldValue.increment(-q) }); await db.collection('users').doc(u.uid).update({ points: firebase.firestore.FieldValue.increment(q) }); toast('Transferred ✓'); }); };

$('#momentAddBtn').onclick = () => { pendingMomentImgs = []; $('#mmText').value = ''; $('#mmTopic').value = TOPICS[0].id; goScreen('momentCompose'); };
$('#mmText').addEventListener('input', () => { $('#mmTextCount').textContent = String($('#mmText').value.length); });
$('#mmPhoto').onchange = async e => {
  const files = [...(e.target.files || [])]; e.target.value = '';
  if (!files.length) return;
  const slots = 2 - pendingMomentImgs.length;
  if (slots <= 0) return toast('Maximum 2 photos allowed!');
  if (files.length > slots) toast(`Only ${slots} more photo allowed (Max 2)`);
  for (const f of files.slice(0, slots)) {
    toast('Uploading photo...');
    try { pendingMomentImgs.push(await uploadToCloudinary(f, 'image')); }
    catch { pendingMomentImgs.push(await toDataURL(f, 540)); }
    renderMomentCompose();
  }
};
$('#mmPost').onclick = async () => {
  const tx = $('#mmText').value.trim().slice(0, 1000);
  if (!tx && !pendingMomentImgs.length) return toast('Add text or photo');
  await db.collection('moments').add({
    uid: me.uid, name: me.name, avatar: me.avatar || '', country: me.country || 'ET',
    topicId: $('#mmTopic').value || TOPICS[0].id, text: tx,
    imgs: pendingMomentImgs.slice(0, 2), img: pendingMomentImgs[0] || '',
    likes: [], commentCount: 0, time: Date.now()
  });
  toast('Published ✓'); goBack();
};
$('#mmShareBtn').onclick = () => { const u = $('#mmFullImg').src; if (navigator.share) navigator.share({ title: 'Lusi Moment', url: u }).catch(() => {}); else navigator.clipboard.writeText(u).then(() => toast('Copied ✓')); };
$('#trPostSend').onclick = async () => { const tx = $('#trPostIn').value.trim().slice(0, 160); if (tx) await db.collection('topicPosts').doc(activeTopicId).collection('posts').add({ uid: me.uid, name: me.name, avatar: me.avatar || '', text: tx, time: Date.now() }); $('#trPostIn').value = ''; };
$('#trCreateParty').onclick = () => startCreate('Chatting');
$('#inNewChat').onclick = () => { $('#ncId').value = ''; $('#newChatModal').classList.add('show'); };
$('#ncGo').onclick = async () => { const u = findUserByNum($('#ncId').value); if (!u || u.uid === me.uid) return toast('Invalid ID'); $('#newChatModal').classList.remove('show'); openDM(u.uid); };

$('#dmSendBtn').onclick = () => { const i = $('#dmIn'), tx = i.value.trim(); if (tx) { i.value = ''; sendDM({ kind: 'text', text: tx }); } };
$('#dmIn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#dmSendBtn').click(); } });
$('#dmPhotoIn').onchange = async e => { const f = e.target.files[0]; if (!f) return; let img; try { img = await uploadToCloudinary(f, 'image'); } catch { img = await toDataURL(f, 520); } sendDM({ kind: 'img', img }); e.target.value = ''; };
$('#dmMicBtn').onclick = async () => { const btn = $('#dmMicBtn'); if (dmRecTimer) { clearInterval(dmRecTimer); dmRecTimer = null; btn.classList.remove('rec'); if (dmRecRecorder && dmRecRecorder.state !== 'inactive') dmRecRecorder.stop(); return; } dmRecSecs = 0; btn.classList.add('rec'); dmRecTimer = setInterval(() => { dmRecSecs++; }, 1000); try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); dmRecChunks = []; dmRecRecorder = new MediaRecorder(st); dmRecRecorder.ondataavailable = e => { if (e.data.size) dmRecChunks.push(e.data); }; dmRecRecorder.onstop = async () => { st.getTracks().forEach(x => x.stop()); const dur = Math.max(1, dmRecSecs), blob = new Blob(dmRecChunks, { type: 'audio/webm' }); dmRecRecorder = null; try { const u = await uploadToCloudinary(blob, 'video'); sendDM({ kind: 'voice', dur, audio: u }); } catch { toast('Upload failed'); } }; dmRecRecorder.start(); } catch { clearInterval(dmRecTimer); dmRecTimer = null; btn.classList.remove('rec'); toast('Allow Mic permission'); } };
$('#dmMenuBtn').onclick = () => { if (activePeerUid) openUserProfile(activePeerUid); };
$('#dmIntimacyBtn').onclick = openIntimacyModal;

$('#supNoticeClose').onclick = () => { $('#supNoticeBar').hidden = true; };
$('#supEmoBtn').onclick = () => { $('#supEmojiBox').hidden = !$('#supEmojiBox').hidden; };
$('#supSendBtn').onclick = () => { const i = $('#supIn'), tx = i.value.trim(); if (tx) { i.value = ''; sendSupportMsg({ kind: 'text', text: tx }); } };
$('#supIn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#supSendBtn').click(); } });
$('#supPhotoIn').onchange = async e => { const f = e.target.files[0]; if (!f) return; toast('Sending photo...'); let img; try { img = await uploadToCloudinary(f, 'image'); } catch { img = await toDataURL(f, 540); } sendSupportMsg({ kind: 'img', img }); e.target.value = ''; };
$('#supMicBtn').onclick = async () => { const btn = $('#supMicBtn'); if (supRecTimer) { clearInterval(supRecTimer); supRecTimer = null; btn.classList.remove('rec'); if (supRecRecorder && supRecRecorder.state !== 'inactive') supRecRecorder.stop(); return; } supRecSecs = 0; btn.classList.add('rec'); supRecTimer = setInterval(() => { supRecSecs++; }, 1000); try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); supRecChunks = []; supRecRecorder = new MediaRecorder(st); supRecRecorder.ondataavailable = e => { if (e.data.size) supRecChunks.push(e.data); }; supRecRecorder.onstop = async () => { st.getTracks().forEach(x => x.stop()); const dur = Math.max(1, supRecSecs), blob = new Blob(supRecChunks, { type: 'audio/webm' }); supRecRecorder = null; try { const u = await uploadToCloudinary(blob, 'video'); sendSupportMsg({ kind: 'voice', dur, audio: u }); } catch { toast('Upload failed'); } }; supRecRecorder.start(); } catch { clearInterval(supRecTimer); supRecTimer = null; btn.classList.remove('rec'); toast('Allow Mic permission'); } };

$('#agAppSubmit').onclick = async () => { const nm = $('#agAppName').value.trim(), ct = $('#agAppContact').value.trim(), nt = $('#agAppNote').value.trim(); if (!nm || !ct) return toast('Fill name & contact'); await db.collection('agencyRequests').add({ uid: me.uid, num: me.num, userName: me.name, agencyName: nm, contact: ct, note: nt, status: 'pending', time: Date.now() }); $('#agencyApplyModal').classList.remove('show'); toast('Sent ✓'); };
$('#openLangBtn').onclick = () => { $('#langList').innerHTML = [['system', 'Follow System'], ['en', 'English'], ['am', 'አማርኛ'], ['ar', 'العربية']].map(([k, l]) => `<button class="cur-row" data-pick-lang="${k}"><b class="grow">${l}</b>${appLang === k ? '✅' : ''}</button>`).join(''); $('#langSheet').classList.add('show'); };
$('#openLineBtn').onclick = () => $('#lineSheet').classList.add('show'); $('#clearCacheBtn').onclick = () => toast('Cleared ✓'); $('#signOutAskBtn').onclick = () => { if (confirm('Sign Out?')) logout(); };
if ($('#shareAppLinkBtn')) $('#shareAppLinkBtn').onclick = () => { const url = `${location.origin}/download${me?.num ? '?ref=' + me.num : ''}`; if (navigator.share) navigator.share({ title: 'Lusi App', text: `Download Lusi App! Invite Code: ${me.num}`, url }).catch(() => {}); else navigator.clipboard.writeText(url).then(() => toast('App Download Link Copied ✓')); };

if ($('#checkUpdateBtn')) $('#checkUpdateBtn').onclick = () => checkAppVersion(true);
if ($('#updNowBtn')) $('#updNowBtn').onclick = () => reloadWithFreshCache();
if ($('#reconnConfirmBtn')) $('#reconnConfirmBtn').onclick = () => { $('#reconnectModal').classList.remove('show'); if (!navigator.onLine) toast('Still offline — check mobile data / Wi-Fi'); else { detectNetworkCountry(); toast('Reconnected ✓'); } };

$('#rpJoinGo').onclick = () => { const r = room(pendingJoinRoomId); if (!r || $('#rpJoinIn').value !== r.pass) return toast('Wrong Password'); $('#roomPassModal').classList.remove('show'); joinRoom(r.id); };
$('#faceCancelBtn').onclick = () => { stopFaceCam(); $('#faceAuthModal').classList.remove('show'); };
$('#faceUploadAgainBtn').onclick = () => { faceStep = 0; faceFailCount = 0; faceTurnOk = false; updateFaceStepper(0); const b = sampleFaceSkin(); if (b) faceBaseCx = b.cx; toast('Look straight & try again'); };
$('#faceNextBtn').onclick = () => {
  const rEl = $('#faceRingEl');
  if (rEl && rEl.classList.contains('err')) {
    faceFailCount++; playBeepAlert();
    if (faceFailCount >= 4) return failFaceAuth('❌ Authentication Failed! Too many mistakes. Retry from Step 1.');
    return toast('Fix direction / light first (Red border)!');
  }
  if ((faceStep === 1 || faceStep === 2) && !faceTurnOk) {
    faceFailCount++; $('#faceRingEl').className = 'face-ring err'; playBeepAlert();
    if (faceFailCount >= 4) return failFaceAuth('❌ Authentication Failed! Did not turn head properly.');
    return toast(faceStep === 1 ? 'Turn your head RIGHT 👉 first!' : 'Turn your head LEFT 👈 first!');
  }
  faceStep++; faceTurnOk = false; updateFaceStepper(faceStep);
  if (faceStep >= FACE_STEPS.length) return completeFaceAuth();
  const b = sampleFaceSkin(); if (b && faceStep === 1) faceBaseCx = b.cx;
  $('#faceAlertBox').className = 'fa-alert ok'; $('#faceAlertBox').textContent = '🤖 ' + FACE_STEPS[faceStep];
  $('#faceProgress').textContent = `Step ${faceStep + 1}/4`; $('#faceNextBtn').textContent = faceStep === FACE_STEPS.length - 1 ? 'Verify Finish ✓' : 'Next Step ›';
};

$('#agInvCheckBtn').onclick = checkAgInviteUser; $('#agInvSendBtn').onclick = sendAgInvite;
$('#agInvCopyLinkBtn').onclick = () => { const url = `${location.origin}/download?ref=${me.num}`; navigator.clipboard.writeText(url).then(() => toast('Referral link copied ✓')); };
$('#agTagSaveBtn').onclick = async () => { const mKey = monthKey(), edits = me.agTagMonth === mKey ? Number(me.agTagEdits || 0) : 0, tg = $('#agTagIn').value.trim().slice(0, 20), sh = $('#agTagShowChk').checked; if (tg !== (me.agencyTag || '') && edits >= 2) return toast('Tag limit: 2 modifications per month!'); await updMe({ agencyTag: tg, showAgencyTag: sh, agTagMonth: mKey, agTagEdits: tg !== (me.agencyTag || '') ? edits + 1 : edits }); $('#agTagModal').classList.remove('show'); toast('Tag Saved ✓'); renderAgencyScreen(); };
$('#agNameEditConfirmBtn').onclick = async () => { const mKey = monthKey(), nm = $('#agNameEditIn').value.trim().slice(0, 24); if (!nm) return toast('Enter Agency Name'); if (me.agNameMonth === mKey) return toast('Agency name can only be changed once per month!'); await updMe({ agencyName: nm, agNameMonth: mKey }); $('#agEditNameModal').classList.remove('show'); toast('Agency Name Updated ✓'); renderAgencyScreen(); };
$('#hostInvAgreeBtn').onclick = async () => { const inv = me.pendingAgencyInvite; if (!inv) return $('#hostInviteModal').classList.remove('show'); const upd = { agentId: inv.agentUid, agencyTag: inv.agencyTag || '', pendingAgencyInvite: firebase.firestore.FieldValue.delete() }; if (inv.kind === 'agency' || me.role === 'agent') { upd.role = 'agent'; upd.agencyName = me.agencyName || me.name; } await updMe(upd); if (inv.agentUid && inv.agentUid !== ADMIN_UID) db.collection('users').doc(inv.agentUid).update({ role: 'agent', badges: firebase.firestore.FieldValue.arrayUnion('bronze_ag') }).catch(() => {}); await pushSystemNotif(inv.agentUid, '✅ Agreement Accepted', `${me.name} (ID:${me.num}) joined under you!`); $('#hostInviteModal').classList.remove('show'); toast('✅ Joined Agency!'); };
$('#hostInvRejectBtn').onclick = async () => { const inv = me.pendingAgencyInvite; dismissedHostInvTs = inv?.time || 0; await updMe({ pendingAgencyInvite: firebase.firestore.FieldValue.delete() }).catch(() => {}); if (inv) await pushSystemNotif(inv.agentUid, '❌ Agreement Rejected', `${me.name} (ID:${me.num}) declined your Agreement.`); $('#hostInviteModal').classList.remove('show'); toast('Declined'); };

let miniDragged = false;
(() => {
  const b = $('#miniBub'); let dx = 0, dy = 0, sx = 0, sy = 0, dr = false;
  b.addEventListener('pointerdown', e => { if (e.target.closest('[data-mini]')) return; dr = true; miniDragged = false; const r = b.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; dx = e.clientX - r.left; dy = e.clientY - r.top; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => { if (!dr) return; if (Math.abs(e.clientX - sx) > 6 || Math.abs(e.clientY - sy) > 6) miniDragged = true; b.style.left = Math.max(8, Math.min(window.innerWidth - b.offsetWidth - 8, e.clientX - dx)) + 'px'; b.style.right = 'auto'; b.style.top = Math.max(40, Math.min(window.innerHeight - b.offsetHeight - 72, e.clientY - dy)) + 'px'; b.style.bottom = 'auto'; });
  b.addEventListener('pointerup', () => { dr = false; });
})();

async function handleMusicUpload(files) { if (!files || !files.length) return; [...files].forEach(f => { roomMusicTracks.push({ name: f.name, url: URL.createObjectURL(f), file: f }); }); activeMusicIdx = roomMusicTracks.length - 1; playRoomMusicTrack(activeMusicIdx); renderRoomMusic(); }
async function playRoomMusicTrack(idx) { const tr = roomMusicTracks[idx]; if (!tr) return; activeMusicIdx = idx; const p = $('#roomAudioPlayer'); p.src = tr.url; p.play().catch(() => {}); if (agoraClient && agoraJoinedRoom && tr.file) { try { if (localMusicTrack) { localMusicTrack.stopProcessAudioBuffer(); localMusicTrack.close(); } localMusicTrack = await AgoraRTC.createBufferSourceAudioTrack({ source: tr.file }); localMusicTrack.startProcessAudioBuffer(); await agoraClient.publish([localMusicTrack]); } catch {} } toast(`🎵 Playing: ${tr.name}`); renderRoomMusic(); }

document.addEventListener('input', e => {
  if (e.target.id === 'csAmtIn') { const v = Math.max(0, Math.floor(Number(e.target.value || 0))), p = $('#csPreview'); if (p) p.textContent = `= ${fmt(v * 1000)} 🪙`; }
  if (e.target.id === 'shareSearchIn') { shareSearchQ = e.target.value; renderShareModal(); }
});
document.addEventListener('change', async e => {
  if (e.target.classList.contains('msg-pref')) { msgPrefs[e.target.dataset.mpref] = e.target.checked; localStorage.setItem('lv_msgprefs', JSON.stringify(msgPrefs)); syncGameAudio(); }
  if (e.target.id === 'privMystery') updMe({ mystery: e.target.checked });
  if (e.target.id === 'fxEntryChk') effectEntryOn = e.target.checked;
  if (e.target.id === 'rcCountrySel') { rcSellerCountry = e.target.value; openRechargeModal(); }
  if (e.target.id === 'agOtherSel') { agOtherFilter = e.target.value; renderAgencyOtherIncScreen(); }
  if (e.target.id === 'rsThemeSel' && cur && room(cur)?.host === me.uid) updRoom(cur, { themeBg: e.target.value });
  if (e.target.id === 'rsEditCoverFile' && cur && room(cur)?.host === me.uid) { const f = e.target.files[0]; if (!f) return; toast('Uploading...'); const u = await uploadToCloudinary(f, 'image').catch(() => toDataURL(f, 360)); await updRoom(cur, { cover: u, bg: u }); toast('Room photo updated ✓'); renderRoomSettings(); }
  if (e.target.id === 'rmMusicFile' || e.target.id === 'rmMusicFile2') { handleMusicUpload(e.target.files); e.target.value = ''; }
  if (e.target.id === 'repPhotoIn') { const f = e.target.files[0]; if (!f) return; try { pendingReportImg = await uploadToCloudinary(f, 'image'); } catch { pendingReportImg = await toDataURL(f, 480); } renderReportScreen(); e.target.value = ''; }
});

document.addEventListener('click', async e => {
  const el = e.target;
  if (!el.closest('#giftQtyBtn') && !el.closest('#qtyPopover') && $('#qtyPopover')) $('#qtyPopover').hidden = true;
  if (el.classList.contains('modal') && el.dataset.soft) { if (el.id === 'gamePlayModal') closeGamePlayModal(); else el.classList.remove('show'); return; }
  const cl = el.closest('[data-close]'); if (cl) return document.getElementById(cl.dataset.close).classList.remove('show');
  if (el.closest('[data-mini]')) return leave();
  if (el.closest('#miniBub')) { if (miniDragged) { miniDragged = false; return; } mini = false; screen = 'room'; return render(); }

  const pkp = el.closest('[data-pin-kp]'); if (pkp) { const k = pkp.dataset.pinKp; if (k === 'C') secPinBuf = ''; else if (k === '⌫') secPinBuf = secPinBuf.slice(0, -1); else if (secPinBuf.length < 6) secPinBuf += k; return renderSecurityPinScreen(); }
  if (el.closest('#secPinForgotBtn')) return openFaceAuth(() => openSecurityPin('setNew', secPinCb));
  if (el.closest('#secPinSubmitBtn')) {
    if (secPinBuf.length !== 6) return toast('Enter all 6 digits!');
    if (secPinMode === 'oldCheck') { if (secPinBuf !== me.secPin) return toast('❌ Wrong Old Security Password!'); secPinMode = 'setNew'; secPinBuf = ''; return renderSecurityPinScreen(); }
    if (secPinMode === 'setNew' || secPinMode === 'setup') { await updMe({ secPin: secPinBuf }); toast('✅ 6-Digit Security PIN Saved!'); const cb = secPinCb; secPinCb = null; goBack(); if (cb) cb(); return; }
    if (secPinBuf !== me.secPin) return toast('❌ Incorrect Security PIN!');
    const cb = secPinCb; secPinCb = null; goBack(); if (cb) cb(); return;
  }

  const mctp = el.closest('[data-mc-tp]'); if (mctp) { $('#mmTopic').value = mctp.dataset.mcTp; return renderMomentCompose(); }
  const mcrem = el.closest('[data-mc-rem]'); if (mcrem) { pendingMomentImgs.splice(Number(mcrem.dataset.mcRem), 1); return renderMomentCompose(); }
  if (el.closest('#dsClaimTodayBtn')) { const today = agencyDayKey(), idx = Number(me.gcoinDayIdx || 0) % 7, amt = GCOIN_WEEKLY_AMT[idx]; await updMe({ gCoins: firebase.firestore.FieldValue.increment(amt), gcoinDayIdx: (idx + 1) % 7, gcoinLastDay: today }); playSFX('coin'); return openDailySignModal(amt); }
  if (el.closest('#dsGoGiftBtn')) { $('#dailySignModal').classList.remove('show'); return openViralAgencyParty(); }
  if (el.closest('#dsGoGameBtn')) { $('#dailySignModal').classList.remove('show'); tab = 'game'; screen = 'lobby'; return render(); }
  if (el.closest('#intSendGiftBtn')) { $('#intimacyModal').classList.remove('show'); return openGift(activePeerUid); }
  const ouo = el.closest('[data-open-uopt]'); if (ouo) { const uid = ouo.dataset.openUopt; $('#userOptBody').innerHTML = `<button class="btn ghostbtn" data-open-report="${esc(uid)}">🚩 Report</button><button class="btn logout-btn" data-block-user="${esc(uid)}">🚫 Block User</button><button class="btn ghostbtn" data-close="userOptSheet">Cancel</button>`; return $('#userOptSheet').classList.add('show'); }
  const orp = el.closest('[data-open-report]'); if (orp) return openReportScreen(orp.dataset.openReport);
  const bku = el.closest('[data-block-user]'); if (bku) { await updMe({ blocked: firebase.firestore.FieldValue.arrayUnion(bku.dataset.blockUser) }); $('#userOptSheet').classList.remove('show'); toast('Blocked ✓'); return goBack(); }
  const rr = el.closest('[data-rep-reason]'); if (rr) { const r = rr.dataset.repReason; if (reportReasons.includes(r)) reportReasons = reportReasons.filter(x => x !== r); else reportReasons.push(r); return renderReportScreen(); }
  if (el.closest('#repSubmitBtn')) { const desc = $('#repDescIn')?.value.trim() || ''; if (!reportReasons.length && !desc) return toast('Select reason or enter description'); await db.collection('reports').add({ fromUid: me.uid, targetUid: reportTargetUid, reasons: reportReasons, desc, img: pendingReportImg, time: Date.now() }).catch(() => {}); toast('✓ Report Submitted!'); return goBack(); }

  const dal = el.closest('[data-del-al]'); if (dal) { e.stopPropagation(); pendingAlbumDraft[Number(dal.dataset.delAl)] = ''; return renderProfileAlbumGrid(); }
  const pal = el.closest('[data-pick-al]'); if (pal) { activeAlbumSlot = Number(pal.dataset.pickAl); return $('#pAlbumFile').click(); }

  const mmf = el.closest('[data-mm-full]'); if (mmf) { $('#mmFullImg').src = mmf.dataset.mmFull; $('#mmSaveLink').href = mmf.dataset.mmFull; return $('#momentImgModal').classList.add('show'); }
  const om = el.closest('[data-open-moment]'); if (om) return openMomentDetail(om.dataset.openMoment);
  const smm = el.closest('[data-share-moment]'); if (smm) { const url = `${location.origin}/download?ref=${me.num}`; if (navigator.share) navigator.share({ title: 'Lusi Moment', url }).catch(() => {}); else navigator.clipboard.writeText(url).then(() => toast('Link copied ✓')); return; }
  if (el.closest('#mdComSendBtn')) { const tx = $('#mdComIn')?.value.trim(); if (!tx || !viewingMomentId) return; $('#mdComIn').value = ''; await db.collection('moments').doc(viewingMomentId).collection('comments').add({ uid: me.uid, name: me.name, avatar: me.avatar || '', text: tx, time: Date.now() }); await db.collection('moments').doc(viewingMomentId).update({ commentCount: firebase.firestore.FieldValue.increment(1) }); return renderMomentDetail(); }
  if (el.closest('#mdLikeBtn') && viewingMomentId) { const m = moments.find(x => x.id === viewingMomentId); if (m) { await db.collection('moments').doc(m.id).update({ likes: (m.likes || []).includes(me.uid) ? firebase.firestore.FieldValue.arrayRemove(me.uid) : firebase.firestore.FieldValue.arrayUnion(me.uid) }); return renderMomentDetail(); } }
  if (el.closest('#mdShareBtn')) { const url = `${location.origin}/download?ref=${me.num}`; if (navigator.share) navigator.share({ title: 'Lusi Moment', url }).catch(() => {}); else navigator.clipboard.writeText(url).then(() => toast('Link copied ✓')); return; }
  const rt = el.closest('[data-rt]'); if (rt) { chatTab = rt.dataset.rt; return renderLog(); }
  if (el.closest('[data-back]')) return goBack();
  const tb = el.closest('[data-tab]'); if (tb) { tab = tb.dataset.tab; screen = 'lobby'; backStack = []; $('#lobby').scrollTop = 0; return render(); }
  const op = el.closest('[data-open]'); if (op) { $('#userCardSheet')?.classList.remove('show'); $('#roomGamesSheet')?.classList.remove('show'); const dst = op.dataset.open; if (dst === 'support') return openSupportChat(); goScreen(dst); return; }
  if (el.closest('#agOpenAdminContact')) return $('#adminContactModal').classList.add('show');
  if (el.closest('#openSupportFromAdmin')) { $('#adminContactModal').classList.remove('show'); return openSupportChat(); }
  const oup = el.closest('[data-open-up]'); if (oup) return openUserProfile(oup.dataset.openUp);
  const ocn = el.closest('[data-open-conn]'); if (ocn) return openConnections(ocn.dataset.openConn, ocn.dataset.ct || 'following');
  const cntb = el.closest('#connTabs [data-cn]'); if (cntb) { connTab = cntb.dataset.cn; return renderConnections(); }
  const upt = el.closest('[data-uptab]'); if (upt) { upTab = upt.dataset.uptab; return renderUserProfile(); }
  if (el.closest('[data-open-recharge]')) return openRechargeModal();
  const obp = el.closest('[data-open-binance]'); if (obp) return openBinancePayModal(obp.dataset.openBinance, Number(obp.dataset.usd || 500));
  if (el.closest('#bpSendScreenBtn')) { $('#binancePayModal').classList.remove('show'); await openDM(getAdminUser().uid); await sendDM({ kind: 'text', text: `💳 I paid $${binanceUsdAmt} USDT for "${binancePackLabel}" via ${csPayMethod}. My ID is ${me.num}. Sending screenshot now! (5 min review)` }); return toast('Send your payment screenshot in chat!'); }
  if (el.closest('#csRulesHelpBtn')) return toast('Seller ($200): 9.9K/1$ · Senior Seller ($500): 10K/1$ + Seller➜Seller');
  if (el.closest('[data-open-support]')) return openSupportSheet();
  if (el.closest('#supChatAdminBtn')) { $('#msgSheet').classList.remove('show'); return openSupportChat(); }
  if (el.closest('[data-open-backpack]') || el.closest('#openBackpackBtn')) return openBackpack();
  if (el.closest('#openFaceAuthBtn')) return openFaceAuth(() => renderTask());
  if (el.closest('#openGcoinExSheetBtn')) return openGcoinExModal();
  if (el.closest('#gcoinGoVipBtn')) { $('#gcoinExModal').classList.remove('show'); return goScreen('vip'); }
  if (el.closest('#gcoinModalConvGo')) { const amt = Math.floor(Number($('#gcoinModalIn')?.value || 0)), vipNum = Number(String(me.vipLevel || '').replace(/\D/g, '')) || 0; if (amt < 10000 || gCoins() < amt) return toast('Need 10,000+ G-Coin'); if (vipNum < 1 || (vipNum < 3 && me.gcoinVipUsedOnce)) return toast('Upgrade to VIP3 for unlimited!'); await updMe({ gCoins: firebase.firestore.FieldValue.increment(-amt), coins: firebase.firestore.FieldValue.increment(amt), gcoinVipUsedOnce: true }); $('#gcoinExModal').classList.remove('show'); playSFX('coin'); toast(`✓ +${fmt(amt)} Coins!`); return renderTask(); }
  if (el.closest('#rcAdminPanelBtn')) { $('#rechargeModal').classList.remove('show'); csTab = 'transfer'; return goScreen('coinSeller'); }
  const plg = el.closest('[data-play-game]'); if (plg) return openCoinGame(plg.dataset.playGame);
  if (el.closest('#garoExBtn')) { garoEx = !garoEx; return renderGameStage(); }
  if (el.closest('#gpBetDec')) { const idx = BET_STEPS.indexOf(activeBet); activeBet = BET_STEPS[Math.max(0, (idx < 0 ? 1 : idx) - 1)]; return renderGameStage(); }
  if (el.closest('#gpBetInc')) { const idx = BET_STEPS.indexOf(activeBet); activeBet = BET_STEPS[Math.min(BET_STEPS.length - 1, (idx < 0 ? 1 : idx) + 1)]; return renderGameStage(); }
  if (el.closest('#gpTurboBtn')) { gameTurbo = !gameTurbo; return renderGameStage(); }
  if (el.closest('#gpAutoBtn')) { gameAuto = !gameAuto; renderGameStage(); if (gameAuto) spinTwoGames(); else clearTimeout(gameAutoTimer); return; }
  if (el.closest('#gpSpinBtn')) return spinTwoGames();
  const h = el.closest('#homeSeg [data-h]'); if (h) { homeTab = h.dataset.h; return renderHome(); }
  const ms = el.closest('#momentSeg [data-ms]'); if (ms) { momentTab = ms.dataset.ms; return renderMoment(); }
  const inf = el.closest('[data-inf]'); if (inf) { inFilter = inf.dataset.inf; return renderInbox(); }
  const stt = el.closest('#storeTabs [data-st]'); if (stt) { stTab = stt.dataset.st; return renderStore(); }
  const osb = el.closest('[data-open-store-buy]'); if (osb) { storeBuyDays = 30; return openStoreBuyModal(osb.dataset.openStoreBuy); }
  const sbd = el.closest('[data-sbuy-d]'); if (sbd) { storeBuyDays = Number(sbd.dataset.sbuyD); return openStoreBuyModal(storeBuyItemObj.id); }
  if (el.closest('#storeBuyConfirm') && storeBuyItemObj) {
    const it = storeBuyItemObj, isSid = it.cat === 'Special ID', pr = isSid ? it.p7 : (storeBuyDays === 30 ? it.p30 : storeBuyDays === 15 ? it.p15 : it.p7);
    if (coins() < pr) return toast('Insufficient coins');
    let recUid = me.uid; if ($('#sbGiftChk')?.checked) { const f = findUserByNum($('#sbGiftUid')?.value.trim()); if (!f) return toast('Friend ID not found'); recUid = f.uid; }
    if (isSid) { try { await db.runTransaction(async tx => { const sRef = db.collection('specialIds').doc(String(it.val)), sSn = await tx.get(sRef); if (sSn.exists && sSn.data().uid !== recUid) throw new Error('Already taken!'); tx.set(sRef, { uid: recUid, val: it.val, time: Date.now() }); }); } catch (err) { return toast(err.message || 'Already owned!'); } }
    await updMe({ coins: firebase.firestore.FieldValue.increment(-pr), wealthXP: firebase.firestore.FieldValue.increment(pr) });
    const rUpd = { backpack: firebase.firestore.FieldValue.arrayUnion(it.id) };
    if (it.cat === 'Frame') { rUpd.equippedFrame = it.id; rUpd.frameExpiry = Date.now() + storeBuyDays * 86400000; }
    if (it.cat === 'Theme') { rUpd.activeThemeBg = it.img; if (recUid === me.uid && cur && room(cur)?.host === me.uid) await updRoom(cur, { themeBg: it.img }); }
    if (it.cat === 'Room Frame') { rUpd.equippedRoomFrame = it.id; if (recUid === me.uid && cur && room(cur)?.host === me.uid) await updRoom(cur, { roomFrameImg: it.img }); }
    if (it.cat === 'ChatBubble') rUpd.equippedBubble = it.id;
    if (it.cat === 'Entry') { rUpd.equippedEntry = it.video; rUpd.entryExpiry = Date.now() + storeBuyDays * 86400000; }
    if (isSid && it.val) { rUpd.num = it.val; rUpd.specialIdColor = it.sidStyle || null; }
    await db.collection('users').doc(recUid).update(rUpd); propagateAgencyVolume(me.uid, pr, false);
    $('#storeBuyModal').classList.remove('show'); toast(recUid === me.uid ? `✓ Bought ${it.name}!` : `✓ Gifted ${it.name}!`); return renderStore();
  }
  const eq = el.closest('[data-equip-item]'); if (eq) {
    const it = STORE_ITEMS.find(x => x.id === eq.dataset.equipItem); if (!it) return;
    if (it.cat === 'Frame') await updMe({ equippedFrame: it.id, frameExpiry: Date.now() + 30 * 86400000 });
    if (it.cat === 'Theme') { await updMe({ activeThemeBg: it.img }); if (cur && room(cur)?.host === me.uid) await updRoom(cur, { themeBg: it.img }); }
    if (it.cat === 'Room Frame') { await updMe({ equippedRoomFrame: it.id }); if (cur && room(cur)?.host === me.uid) await updRoom(cur, { roomFrameImg: it.img }); }
    if (it.cat === 'ChatBubble') await updMe({ equippedBubble: it.id });
    if (it.cat === 'Entry') await updMe({ equippedEntry: it.video, entryExpiry: Date.now() + 30 * 86400000 });
    if (it.cat === 'Special ID' && it.val) await updMe({ num: it.val, specialIdColor: it.sidStyle || null });
    toast('Equipped ✓'); return openBackpack();
  }
  const vt = el.closest('[data-vip-tab]'); if (vt) { vipIdx = Number(vt.dataset.vipTab); return renderVIP(); }
  const pt = el.closest('[data-pt]'); if (pt) { ptTab = pt.dataset.pt; wdRenderedKey = ''; return renderPoints(); }
  const pd = el.closest('[data-pd]'); if (pd) { pdTab = pd.dataset.pd; return renderPointsDetail(); }
  const tk = el.closest('[data-tk]'); if (tk) { tkTab = tk.dataset.tk; return renderTask(); }
  const af = el.closest('[data-af]'); if (af) { admTab = af.dataset.af; return renderAdmin(); }
  const adju = el.closest('[data-adm-jump-uid]'); if (adju && isAdmin()) { $('#userCardSheet').classList.remove('show'); admEditingUser = findUserByNum(adju.dataset.admJumpUid); admTab = 'users'; return goScreen('admin'); }
  if (el.closest('#admEditFindBtn') && isAdmin()) { const val = ($('#admEditUidIn')?.value || '').trim(); let u = findUserByNum(val); if (!u && val) { const s = await db.collection('users').where('num', '==', Number(val)).limit(1).get(); if (!s.empty) u = { uid: s.docs[0].id, ...s.docs[0].data() }; } admEditingUser = u || null; if (!u) toast('ID not found'); return renderAdmin(); }
  if (el.closest('#admEditSaveBtn')) return adminSaveUserEdit();
  const cs = el.closest('[data-cs]'); if (cs) { csTab = cs.dataset.cs; return renderCoinSeller(); }
  const csm = el.closest('[data-cs-meth]'); if (csm) { csSalesMethod = csm.dataset.csMeth; return; }
  if (el.closest('#csWaSaveBtn')) { const ph = ($('#csWaNumIn')?.value || '').trim(); if (!ph) return toast('Enter WhatsApp Number'); await updMe({ phone: ph }); return toast('WhatsApp saved ✓'); }
  if (el.closest('#csPickPayBtn')) { const o = ['CBE', 'Telebirr', 'Abyssinia Bank', 'Awash Bank', 'Binance', 'USDT']; csPayMethod = o[(o.indexOf(csPayMethod) + 1) % o.length]; return renderCoinSeller(); }
  const lv = el.closest('[data-lv]'); if (lv) { lvTab = lv.dataset.lv; return renderLevelScreen(); }
  const rkr = el.closest('[data-rkrank]'); if (rkr) { rkTab = rkr.dataset.rkrank; return openRoomRank(); }
  const rrp = el.closest('[data-rrp]'); if (rrp) { rkPeriod = rrp.dataset.rrp; return openRoomRank(); }
  const grkb = el.closest('[data-grk]'); if (grkb) { grkTab = grkb.dataset.grk; return renderGlobalRankScreen(); }
  const stk = el.closest('[data-stake]'); if (stk) { spinStake = Number(stk.dataset.stake) || 100; return renderSpinScreen(); }
  const csr = el.closest('[data-cs-rpack]'); if (csr) { csPresetRecharge = Number(csr.dataset.csRpack); return renderCoinSeller(); }
  const cse = el.closest('[data-cs-epack]'); if (cse) { csPresetExchange = Number(cse.dataset.csEpack); return renderCoinSeller(); }
  const pl = el.closest('[data-pick-lang]'); if (pl) { appLang = pl.dataset.pickLang; localStorage.setItem('lv_lang', appLang); $('#langSheet').classList.remove('show'); return render(); }
  const pln = el.closest('[data-pick-line]'); if (pln) { netLine = pln.dataset.pickLine; localStorage.setItem('lv_line', netLine); $('#lineSheet').classList.remove('show'); return renderSettings(); }
  const leg = el.closest('[data-legal]'); if (leg) return openLegalDoc(leg.dataset.legal);
  const bv = el.closest('[data-buy-vip]'); if (bv) { const v = VIP_LEVELS[Number(bv.dataset.buyVip)]; if (!v || coins() < v.price) return toast('No coins'); await updMe({ coins: firebase.firestore.FieldValue.increment(-v.price), wealthXP: firebase.firestore.FieldValue.increment(v.price), vipLevel: v.lv, vipExp: Date.now() + v.days * 86400000 }); propagateAgencyVolume(me.uid, v.price, false); toast(`💎 ${v.lv} & Frame Active!`); return renderVIP(); }
  if (el.closest('#vipClaimDailyBtn')) { const v = VIP_LEVELS.find(x => x.lv === me.vipLevel); if (!v || me.vipLastClaim === dayKey()) return toast('Claimed!'); await updMe({ coins: firebase.firestore.FieldValue.increment(v.daily), vipLastClaim: dayKey() }); playSFX('coin'); return toast(`+${fmt(v.daily)} Coins!`); }

  if (el.closest('#openInvHostBtn')) return openAgInviteModal('host');
  if (el.closest('#openInvAgBtn')) return openAgInviteModal('agency');
  if (el.closest('#agOpenTagModal')) return openAgTagModal();
  if (el.closest('#agEditNameBtn')) { $('#agNameEditIn').value = me.agencyName || me.name; return $('#agEditNameModal').classList.add('show'); }
  if (el.closest('#agHostSearchGo')) { agHostSearch = $('#agHostSearchIn')?.value || ''; return renderAgencyHostsScreen(); }
  if (el.closest('#agSubSearchGo')) { agSubSearch = $('#agSubSearchIn')?.value || ''; return renderAgencySubsScreen(); }
  if (el.closest('#agHostIncSearchGo')) { agHostIncSearch = $('#agHostIncSearchIn')?.value || ''; return renderAgencyHostIncScreen(); }
  if (el.closest('#agSubIncSearchGo')) { agSubIncSearch = $('#agSubIncSearchIn')?.value || ''; return renderAgencySubIncScreen(); }
  if (el.closest('#openCalBtn')) return openCalendarModal();
  const pcal = el.closest('[data-pick-cal]'); if (pcal) { agDatePicked = pcal.dataset.pickCal; $('#calendarModal').classList.remove('show'); return render(); }
  const agrh = el.closest('[data-ag-rem-host]'); if (agrh) { if (confirm('Remove host from agency?')) { await db.collection('users').doc(agrh.dataset.agRemHost).update({ agentId: ADMIN_UID, agencyTag: '' }); toast('Removed ✓'); renderAgencyHostIncScreen(); } return; }
  if (el.closest('#agRequestLeaveBtn')) { if (me.leaveAgencyReq) return toast('Already requested! Auto-approved in 7 days unless rejected.'); if (confirm('Request to leave current agency? Auto-approved in 7 days if agent does not reject.')) { const req = { time: Date.now(), autoApproveAt: Date.now() + 7 * 86400000 }; await updMe({ leaveAgencyReq: req }); await pushSystemNotif(me.agentId, '🚪 Host Leave Request', `Your host ${me.name} (ID : ${me.num}) has requested to leave the agency. If no action is taken, the request will be automatically approved in 7 days.`, { leaveHostUid: me.uid }); toast('Leave request sent ✓'); renderAgencyScreen(); } return; }
  const rjl = el.closest('[data-rej-leave]'); if (rjl) { await db.collection('users').doc(rjl.dataset.rejLeave).update({ leaveAgencyReq: firebase.firestore.FieldValue.delete() }).catch(() => {}); const nl = (me.notifs || []).filter(n => n.id !== rjl.dataset.nid); await updMe({ notifs: nl }); toast('Rejected leave request ✓'); return renderSysMsgScreen(); }
  if (el.closest('#confirmDeleteAgencyBtn')) { const lv = agentTierOf(getAgencyStats(me).total30d).lv; if (lv !== 'D') return toast('Level above D requires Admin approval! Contact Admin.'); if (confirm('Permanently disband your agency?')) { await updMe({ role: 'host', agencyName: '', agencyTag: '' }); toast('Agency Disbanded'); screen = 'lobby'; return render(); } return; }
  const aap = el.closest('[data-approve-ag]'); if (aap) { const rq = agencyRequests.find(a => a.id === aap.dataset.approveAg); if (rq) { await db.collection('agencyRequests').doc(rq.id).update({ status: 'approved' }); await db.collection('users').doc(rq.uid).update({ role: 'agent', agencyName: rq.agencyName, badges: firebase.firestore.FieldValue.arrayUnion('bronze_ag') }); toast('Approved ✓'); } return; }

  if (el.closest('#invApplyBtn')) { const ok = await applyInviteCode(me.uid, $('#invCodeIn').value.trim()); toast(ok ? 'Bound to Inviter! Pass Face Auth & Party Task to reward them.' : 'Invalid ID'); return renderInviteScreen(); }
  if (el.closest('#invShareBtn')) { const refUrl = `${location.origin}/download?ref=${me.num}`, txt = `Download Lusi App! Use my Invite Code: ${me.num} -> ${refUrl}`; if (navigator.share) navigator.share({ title: 'Lusi Invite', text: txt, url: refUrl }).catch(() => {}); else navigator.clipboard.writeText(refUrl).then(() => toast('Invite link copied ✓')); return; }

  const ocp = el.closest('[data-open-cp]'); if (ocp) { $('#userCardSheet').classList.remove('show'); return openCPModal(ocp.dataset.openCp); }
  const scp = el.closest('[data-send-cp]'); if (scp) { if (coins() < 20000) return toast('Need 20,000 Coins'); const exp = Date.now() + 180 * 86400000; await updMe({ coins: firebase.firestore.FieldValue.increment(-20000), wealthXP: firebase.firestore.FieldValue.increment(20000), cpUid: scp.dataset.sendCp, cpExpiresAt: exp, badges: firebase.firestore.FieldValue.arrayUnion('cp') }); await db.collection('users').doc(scp.dataset.sendCp).update({ cpUid: me.uid, cpExpiresAt: exp, badges: firebase.firestore.FieldValue.arrayUnion('cp') }); $('#cpModal').classList.remove('show'); return toast('💘 Bound for 6 Months!'); }
  if (el.closest('#unbindCpBtn')) { if (coins() < 30000) return toast('Breaking CP early requires 30,000 Coins!'); if (confirm('Break CP relationship for 30,000 Coins?')) { const pUid = me.cpUid; await updMe({ coins: firebase.firestore.FieldValue.increment(-30000), cpUid: '', cpExpiresAt: 0 }); if (pUid) await db.collection('users').doc(pUid).update({ cpUid: '', cpExpiresAt: 0 }).catch(() => {}); toast('CP Unbound'); renderUserProfile(); } return; }

  if (el.closest('#csCheckBtn')) { const val = ($('#csUidIn')?.value || '').trim(); let u = findUserByNum(val); if (!u && val) { const s = await db.collection('users').where('num', '==', Number(val)).limit(1).get(); if (!s.empty) u = { uid: s.docs[0].id, ...s.docs[0].data() }; } csCheckedUser = u || null; csCheckedErr = u ? '' : 'Wrong ID!'; return renderCoinSeller(); }
  if (el.closest('#csTransferGo')) { if (!isSeller()) return; if (!csCheckedUser) return toast('Check ID!'); const raw = Math.floor(Number($('#csAmtIn')?.value || 0)), tot = raw * 1000; if (csSalesMethod === 'Coinseller' && raw < 100) return toast('Coinseller minimum is 100 (100,000 Coins)!'); if (sellerTierOf(me) === 'standard' && sellerTierOf(csCheckedUser) === 'senior') return toast('Seller cannot send to Senior Seller!'); if (raw < 1 || sellerCoins() < tot) return toast('Insufficient Seller Balance!'); requireSecurityPin(async () => { await updMe({ sellerCoins: firebase.firestore.FieldValue.increment(-tot), seller30d: firebase.firestore.FieldValue.increment(tot) }); await db.collection('users').doc(csCheckedUser.uid).update({ [csSalesMethod === 'Coinseller' ? 'sellerCoins' : 'coins']: firebase.firestore.FieldValue.increment(tot) }); propagateAgencyVolume(me.uid, tot, false); toast(`✓ Sent ${fmt(tot)} 🪙!`); csCheckedUser = null; renderCoinSeller(); }); return; }
  if (el.closest('#csRechargeGo')) { if (!isAdmin()) { const usd = csPresetRecharge === 1980000 ? 200 : csPresetRecharge === 5000000 ? 500 : csPresetRecharge === 990000 ? 100 : 1000; return openBinancePayModal(`Coin Seller Recharge (${cfmt(csPresetRecharge)} 🪙)`, usd); } await updMe({ sellerCoins: firebase.firestore.FieldValue.increment(csPresetRecharge) }); return toast(`✓ +${fmt(csPresetRecharge)} 🪙!`); }
  if (el.closest('#csExchangeGo')) { if (!isSeller()) return; const st = sellerTierOf(me), pct = st === 'senior' ? 100 : 99, amt = Math.floor(Number($('#csCustomEx')?.value || 0)) || csPresetExchange; if (amt < 100000) return toast('Minimum exchange is 100,000 Diamonds!'); if (points() < amt) return toast('Insufficient Diamonds'); requireSecurityPin(async () => { const gain = Math.round(amt * pct / 100); await updMe({ points: firebase.firestore.FieldValue.increment(-amt), sellerCoins: firebase.firestore.FieldValue.increment(gain) }); propagateAgencyVolume(me.uid, amt, false); toast(`✓ +${fmt(gain)} 🪙!`); }); return; }

  const rtool = el.closest('[data-rtool]'); if (rtool) { const id = rtool.dataset.rtool, r = room(cur); $('#roomToolsSheet').classList.remove('show'); if (id === 'rtSound') { roomAudioMuted = !roomAudioMuted; applyRoomAudioMute(); toast(roomAudioMuted ? '🔇 Room Audio Muted' : '🔊 Room Audio On'); return; } if (id === 'rtShare') return openShareModal(); if (id === 'rtMusic') return goScreen('roomMusic'); if (id === 'rtSet') { if (r?.host !== me.uid) return toast('Room Owner only!'); return goScreen('roomSettings'); } if (id === 'rtAdm') { if (r?.host !== me.uid) return toast('Room Owner only!'); raCheckedUser = null; return goScreen('roomAdmin'); } if (id === 'rtPass') { const pw = prompt('Password (empty=Public):', r?.pass || ''); if (pw !== null && r) await updRoom(r.id, { pass: pw.trim().slice(0, 4) }); return; } if (id === 'rtOpenMic' && r) return updRoom(r.id, { silenced: [] }); if (id === 'rtMuteMic' && r) return updRoom(r.id, { seats: (r.seats || []).map(s => s && s.uid !== r.host ? { ...s, mic: false } : s) }); if (id === 'rtRedPkt') { rpTab = 'send'; return openRedPacketModal(); } if (id === 'rtBag') return openBackpack(); if (id === 'rtEffect') return openEffectModal(); if (id === 'rtPK') return toast('⚔️ PK Mode — Coming Soon!'); }
  const prmt = el.closest('[data-play-rmtrack]'); if (prmt) return playRoomMusicTrack(Number(prmt.dataset.playRmtrack));
  if (el.closest('#rmMusicStop')) { $('#roomAudioPlayer').pause(); activeMusicIdx = -1; try { if (localMusicTrack) { localMusicTrack.stopProcessAudioBuffer(); localMusicTrack.close(); localMusicTrack = null; } } catch {} return renderRoomMusic(); }
  if (el.closest('#rsOpenTypeModal')) return openRoomTypeModal();
  const prtp = el.closest('[data-pick-rtype]'); if (prtp && cur && room(cur)?.host === me.uid) { await updRoom(cur, { tag: prtp.dataset.pickRtype }); $('#roomTypeModal').classList.remove('show'); return renderRoomSettings(); }
  if (el.closest('#rsOpenMicModeBtn')) return openRoomMicModeSheet();
  const prmic = el.closest('[data-pick-rmic]'); if (prmic && cur && room(cur)?.host === me.uid) { await updRoom(cur, { mic: prmic.dataset.pickRmic }); $('#roomMicModeSheet').classList.remove('show'); return renderRoomSettings(); }
  if (el.closest('#rsOpenBlockBtn')) { rbTab = 'blacklist'; return goScreen('roomBlock'); }
  const rbt = el.closest('#rbTabs [data-rb]'); if (rbt) { rbTab = rbt.dataset.rb; return renderRoomBlock(); }
  const pkl = el.closest('[data-pick-layout]'); if (pkl) { selectedLayoutDraft = Number(pkl.dataset.pickLayout); return renderRoomSeats(); }
  if (el.closest('#rsSeatsSaveBtn') && cur && room(cur)?.host === me.uid) { const n = selectedLayoutDraft, r = room(cur); if (r) { const nx = Array(n).fill(null); (r.seats || []).forEach((s, i) => { if (i < n) nx[i] = s; }); await updRoom(r.id, { layout: n, seats: nx }); } toast(`✓ ${n} Seats Saved`); return goBack(); }
  if (el.closest('#raCheckBtn')) { const val = ($('#raUidIn')?.value || '').trim(); let u = findUserByNum(val); if (!u && val) { const s = await db.collection('users').where('num', '==', Number(val)).limit(1).get(); if (!s.empty) u = { uid: s.docs[0].id, ...s.docs[0].data() }; } raCheckedUser = u || null; if (!u) toast('User ID not found'); return renderRoomAdminScreen(); }
  if (el.closest('#raAddGo') && cur && raCheckedUser && room(cur)?.host === me.uid) { await updRoom(cur, { admins: firebase.firestore.FieldValue.arrayUnion(raCheckedUser.uid) }); raCheckedUser = null; toast('Room Admin Added ✓'); return renderRoomAdminScreen(); }
  const rar = el.closest('[data-ra-rem]'); if (rar && cur && room(cur)?.host === me.uid) { await updRoom(cur, { admins: firebase.firestore.FieldValue.arrayRemove(rar.dataset.raRem) }); return renderRoomAdminScreen(); }

  const mappr = el.closest('[data-mic-approve]'); if (mappr && cur) {
    const r = room(cur), uid = mappr.dataset.micApprove, rq = (r?.micRequests || {})[uid]; if (!r || !rq) return;
    const nx = [...(r.seats || [])]; let targetSeat = (rq.seat >= 1 && !nx[rq.seat]) ? rq.seat : nx.findIndex((s, idx) => idx >= 1 && !s);
    if (targetSeat < 1) return toast('No empty seats available!');
    const uO = findUser(uid) || rq;
    nx[targetSeat] = { uid, num: Number(uO.num || rq.num || 0), name: uO.name, avatar: uO.avatar || '', frame: getActiveFrameImg(uO), mic: false, heat: 0 };
    await updRoom(r.id, { seats: nx, [`micRequests.${uid}`]: firebase.firestore.FieldValue.delete() });
    toast(`✓ ${uO.name} seated on #${targetSeat + 1}`); return openViewers();
  }
  const mdeny = el.closest('[data-mic-deny]'); if (mdeny && cur) { await updRoom(cur, { [`micRequests.${mdeny.dataset.micDeny}`]: firebase.firestore.FieldValue.delete() }); return openViewers(); }

  const rme = el.closest('[data-rm-emo]'); if (rme) { $('#roomEmojiBox').hidden = true; const r = room(cur); if (!r) return; const seated = (r.seats || []).some(s => s && s.uid === me.uid); if (seated) updRoom(r.id, { [`seatEmojis.${me.uid}`]: { emoji: rme.dataset.rmEmo, ts: Date.now() } }).catch(() => {}); else toast('Sit on a seat first!'); return; }
  const rptab = el.closest('[data-rp-tab]'); if (rptab) { rpTab = rptab.dataset.rpTab; return openRedPacketModal(); }
  const rpc = el.closest('[data-rp-c]'); if (rpc) { rpCoins = Number(rpc.dataset.rpC); return openRedPacketModal(); }
  const rpq = el.closest('[data-rp-q]'); if (rpq) { rpQty = Number(rpq.dataset.rpQ); return openRedPacketModal(); }
  const rpm = el.closest('[data-rp-m]'); if (rpm) { rpMins = Number(rpm.dataset.rpM); return openRedPacketModal(); }
  if (el.closest('#rpCondToggleBtn')) { rpCond = rpCond === 'all' ? 'follow' : 'all'; return openRedPacketModal(); }
  if (el.closest('#rpSendGo')) { const r = room(cur); if (!r || coins() < rpCoins) return toast('Insufficient coins'); await updMe({ coins: firebase.firestore.FieldValue.increment(-rpCoins) }); trackRoomBombBonus(r.id, rpCoins); if (rpMins > 0) await updRoom(r.id, { luckyBox: { active: true, senderUid: me.uid, senderName: me.name, totalCoins: rpCoins, remCoins: rpCoins, cond: rpCond, endTime: Date.now() + rpMins * 60000, claimedUids: [] } }); else await updRoom(r.id, { activePacket: { fromUid: me.uid, fromName: me.name, remCoins: rpCoins, remQty: rpQty, cond: rpCond, claimed: [] } }); $('#redPacketModal').classList.remove('show'); return toast('🧧 Red Packet Sent!'); }
  if (el.closest('[data-open-lucky-claim]')) return openLuckyClaimModal();
  if (el.closest('#rLuckyClaimBtn')) { const r = room(cur), lb = r?.luckyBox; if (!r || !lb) return; if ((lb.endTime || 0) > Date.now()) return toast('Wait for the timer to reach 00:00!'); if (lb.remCoins <= 0 || (lb.claimedUids || []).includes(me.uid)) return $('#luckyClaimModal').classList.remove('show'); if (lb.cond === 'follow' && r.host && r.host !== me.uid && !follows.includes(r.host)) await toggleFollow(r.host); const prize = Math.min(lb.remCoins, Math.max(20, Math.floor(lb.totalCoins * (0.06 + Math.random() * 0.14)))); await updMe({ coins: firebase.firestore.FieldValue.increment(prize) }); await updRoom(r.id, { 'luckyBox.remCoins': Math.max(0, lb.remCoins - prize), 'luckyBox.claimedUids': firebase.firestore.FieldValue.arrayUnion(me.uid), packetRecords: firebase.firestore.FieldValue.arrayUnion({ name: me.name, amt: prize, time: Date.now() }) }); $('#luckyClaimModal').classList.remove('show'); playSFX('coin'); return toast(`🎉 Opened +${prize} Coins!`); }
  if (el.closest('#rRedPktBanner')) { const r = room(cur), p = r?.activePacket; if (!p || p.remQty <= 0 || (p.claimed || []).includes(me.uid)) return; if (p.cond === 'follow' && r.host !== me.uid && !follows.includes(r.host)) await toggleFollow(r.host); const amt = p.remQty === 1 ? p.remCoins : Math.max(1, Math.floor((p.remCoins / p.remQty) * (0.6 + Math.random() * 0.8))); await updMe({ coins: firebase.firestore.FieldValue.increment(amt) }); await updRoom(r.id, { activePacket: { ...p, remCoins: Math.max(0, p.remCoins - amt), remQty: p.remQty - 1, claimed: [...(p.claimed || []), me.uid] }, packetRecords: firebase.firestore.FieldValue.arrayUnion({ name: me.name, amt, time: Date.now() }) }); playSFX('coin'); return toast(`🧧 +${amt} Coins!`); }
  const fxm = el.closest('[data-fx-mode]'); if (fxm) { effectGiftMode = fxm.dataset.fxMode; localStorage.setItem('lv_fx_mode', effectGiftMode); return openEffectModal(); }

  if (el.closest('#rsEditName') && room(cur)?.host === me.uid) { const nm = prompt('Name:', room(cur)?.name); if (nm && cur) { await updRoom(cur, { name: nm.trim().slice(0, 30) }); renderRoomSettings(); } return; }
  if (el.closest('#rsEditAnn') && room(cur)?.host === me.uid) { const an = prompt('Description:', room(cur)?.ann); if (an !== null && cur) { await updRoom(cur, { ann: an.trim().slice(0, 100) }); renderRoomSettings(); } return; }
  if (el.closest('#rsSetPassBtn') && room(cur)?.host === me.uid) { const pw = prompt('Password (empty=Public):', room(cur)?.pass || ''); if (pw !== null && cur) { await updRoom(cur, { pass: pw.trim().slice(0, 4) }); renderRoomSettings(); } return; }
  if (el.closest('#rsSeatsBtn') && room(cur)?.host === me.uid) return openLayout();
  const rsuk = el.closest('[data-rs-unkick]'); if (rsuk && cur) { await updRoom(cur, { kicked: firebase.firestore.FieldValue.arrayRemove(rsuk.dataset.rsUnkick), blacklist: firebase.firestore.FieldValue.arrayRemove(rsuk.dataset.rsUnkick) }); return renderRoomBlock(); }
  if (el.closest('#deleteRoomBtn')) { const r = room(cur); if (r && r.host === me.uid) { await leaveAgora(); await db.collection('rooms').doc(r.id).delete(); cur = null; mini = false; lastSeatSig = ''; screen = 'lobby'; toast('Closed ✓'); render(); } return; }
  const shtab = el.closest('[data-shtab]'); if (shtab) { shareTab = shtab.dataset.shtab; return renderShareModal(); }
  if (el.closest('#shareCopyBtn')) { const url = `${location.origin}/download?room=${cur}&ref=${me.num}`; navigator.clipboard.writeText(url).then(() => toast('Link Copied ✓')); return; }
  if (el.closest('#shareNativeBtn')) { const url = `${location.origin}/download?room=${cur}&ref=${me.num}`; if (navigator.share) navigator.share({ title: room(cur)?.name, url }).catch(() => {}); return; }
  const sdm = el.closest('[data-share-dm]'); if (sdm && cur) { await db.collection('dms').doc(dmKey(me.uid, sdm.dataset.shareDm)).collection('messages').add({ from: me.uid, to: sdm.dataset.shareDm, time: Date.now(), kind: 'text', text: `🎙️ Join "${room(cur).name}"!` }); return toast('Shared ✓'); }
  if (el.closest('#accResetPwBtn')) { $('#accPwNew').value = ''; $('#accPwVerify').value = ''; return goScreen('setAccPw'); }
  if (el.closest('#accResetMailBtn')) { if (me.email) auth.sendPasswordResetEmail(me.email).then(() => toast('Password reset email sent ✓')).catch(() => {}); return; }
  if (el.closest('#accSetPinBtn')) return openSecurityPin(me.secPin ? 'oldCheck' : 'setNew');
  const ub = el.closest('[data-unblock]'); if (ub) { await updMe({ blocked: firebase.firestore.FieldValue.arrayRemove(ub.dataset.unblock) }); return renderBlocked(); }
  if (el.closest('#delAccGo')) { if (confirm('Delete permanently?')) { await updMe({ deleted: true }); try { await auth.currentUser?.delete(); } catch {} logout(); } return; }
  const c = el.closest('[data-country]'); if (c) { country = c.dataset.country; return renderHome(); }
  if (el.closest('#fmore')) return $('#flagsWrap').classList.toggle('open');
  const f = el.closest('[data-follow]'); if (f) { e.stopPropagation(); return toggleFollow(f.dataset.follow); }
  const j = el.closest('[data-join]'); if (j) { const id = j.dataset.join, r = room(id); if (r?.pass && r.host !== me.uid) { pendingJoinRoomId = id; $('#rpJoinIn').value = ''; return $('#roomPassModal').classList.add('show'); } return joinRoom(id); }
  const uc = el.closest('[data-ucard]'); if (uc) { e.stopPropagation(); return openUserCard(uc.dataset.ucard, uc.dataset.useat !== undefined ? Number(uc.dataset.useat) : undefined); }
  const uca = el.closest('[data-uc-act]'); if (uca) { const act = uca.dataset.ucAct, uid = uca.dataset.uid, r = room(cur); if (act === 'chat') { $('#userCardSheet').classList.remove('show'); return openDM(uid); } if (act === 'follow') { await toggleFollow(uid); return openUserCard(uid); } if (act === 'gift') { $('#userCardSheet').classList.remove('show'); return openGift(uid); } if (act === 'mention') { $('#userCardSheet').classList.remove('show'); const si = $('#sayIn'); if (si) { si.value += `@${uca.dataset.name} `; si.focus(); paintSay(); } return; } if (!r || uid === r.host) return; if (act === 'admin' && r.host === me.uid) { const ad = r.admins || [], nx = ad.includes(uid) ? ad.filter(x => x !== uid) : [...ad, uid]; await updRoom(r.id, { admins: nx }); return openUserCard(uid); } if (act === 'kick') { await updRoom(r.id, { seats: (r.seats || []).map(s => s && s.uid === uid ? null : s), kicked: firebase.firestore.FieldValue.arrayUnion(uid) }); return $('#userCardSheet').classList.remove('show'); } if (act === 'silence') { const sil = r.silenced || [], has = sil.includes(uid); await updRoom(r.id, { silenced: has ? sil.filter(x => x !== uid) : [...sil, uid], seats: !has ? (r.seats || []).map(s => s && s.uid === uid ? { ...s, mic: false } : s) : r.seats }); return openUserCard(uid); } if (act === 'mic') { const si = Number(uca.dataset.seat), nx = [...(r.seats || [])]; if (nx[si]) { nx[si] = { ...nx[si], mic: !nx[si].mic }; await updRoom(r.id, { seats: nx }); } return openUserCard(uid, si); } if (act === 'quitseat') { const si = Number(uca.dataset.seat), nx = [...(r.seats || [])]; if (uid === me.uid) { flushTaskData(); await unpublishAgoraMic(); } if (si >= 0) { nx[si] = null; await updRoom(r.id, { seats: nx }); } return $('#userCardSheet').classList.remove('show'); } }
  const dmfr = el.closest('[data-dm-from-room]'); if (dmfr) { $('#roomMsgSheet').classList.remove('show'); return openDM(dmfr.dataset.dmFromRoom); }
  const dmo = el.closest('[data-dm-open]'); if (dmo) { e.stopPropagation(); $('#rechargeModal').classList.remove('show'); return openDM(dmo.dataset.dmOpen); }
  const dmq = el.closest('[data-dm-quick]'); if (dmq) return sendDM({ kind: 'text', text: dmq.dataset.dmQuick });
  const dme = el.closest('[data-dm-emo]'); if (dme) { $('#dmIn').value += dme.dataset.dmEmo; return $('#dmIn').focus(); }
  const se = el.closest('[data-sup-emo]'); if (se) { $('#supIn').value += se.dataset.supEmo; return $('#supIn').focus(); }
  const dmt = el.closest('[data-dmt]'); if (dmt) { const k = dmt.dataset.dmt; if (k === 'emoji') return ($('#dmEmojiBox').hidden = !$('#dmEmojiBox').hidden); if (k === 'quick') return sendDM({ kind: 'text', text: 'ሰላም 👋' }); if (k === 'transfer') return openFullTransfer(); if (k === 'gift') return openGift(activePeerUid); }
  const pgd = el.closest('[data-pgend]'); if (pgd) { if (!isAdmin()) return toast('Gender is locked after registration'); $('#pGender').value = pgd.dataset.pgend; $$('#pGenderCards [data-pgend]').forEach(b => b.classList.toggle('on', b === pgd)); return; }
  const trm = el.closest('[data-tr-meth]'); if (trm) { trMethod = trm.dataset.trMeth; return renderTransferScreen(); }
  const trk = el.closest('[data-tr-kp]'); if (trk) { const kp = trk.dataset.trKp; if (kp === 'C') trUnitsStr = ''; else if (kp === '⌫') trUnitsStr = trUnitsStr.slice(0, -1); else if (trUnitsStr.length < 6) trUnitsStr = trUnitsStr === '0' ? kp : trUnitsStr + kp; return renderTransferScreen(); }
  if (el.closest('#trSubmitGoBtn')) return submitTransferCoins();
  const pv = el.closest('[data-play-voice]'); if (pv) { if (pv.dataset.playVoice) new Audio(pv.dataset.playVoice).play().catch(() => toast('🔊 Voice')); return; }
  const tp = el.closest('[data-topic-enter]'); if (tp) return openTopicRoom(tp.dataset.topicEnter);
  const lm = el.closest('[data-like-moment]'); if (lm) { const m = moments.find(x => x.id === lm.dataset.likeMoment); if (m) db.collection('moments').doc(m.id).update({ likes: (m.likes || []).includes(me.uid) ? firebase.firestore.FieldValue.arrayRemove(me.uid) : firebase.firestore.FieldValue.arrayUnion(me.uid) }); return; }
  const pcur = el.closest('[data-pick-cur]'); if (pcur) { selCurCode = pcur.dataset.pickCur; selMethodId = ''; wdRenderedKey = ''; $('#currencySheet').classList.remove('show'); return renderPoints(); }
  const pmth = el.closest('[data-pick-method]'); if (pmth) { selMethodId = pmth.dataset.pickMethod; wdRenderedKey = ''; $('#payMethodSheet').classList.remove('show'); return renderPoints(); }
  const adma = el.closest('[data-adm-approve]'); if (adma) return adminApprove(adma.dataset.admApprove);
  if (el.closest('#claimGCoinBtn')) return openDailySignModal();
  if (el.closest('#gcoinConvBtn')) { const amt = Math.floor(Number($('#gcoinConvIn')?.value || 0)), vipNum = Number(String(me.vipLevel || '').replace(/\D/g, '')) || 0; if (amt < 10000) return toast('Min 10,000 G-Coins'); if (gCoins() < amt) return toast('Insufficient G-Coins'); if (vipNum < 1) return toast('Requires VIP 1+'); if (vipNum < 3 && me.gcoinVipUsedOnce) return toast('VIP 1/2 allows 1 conversion only; upgrade to VIP 3!'); await updMe({ gCoins: firebase.firestore.FieldValue.increment(-amt), coins: firebase.firestore.FieldValue.increment(amt), gcoinVipUsedOnce: true }); playSFX('coin'); toast(`Converted ${fmt(amt)} G-Coins ➜ Coins ✓`); return renderTask(); }
  if (el.closest('#tkClaim30')) { if (!me.faceVerified) return openFaceAuth(() => renderTask()); const td = ensureTaskData(); if (!td.claim30 && Math.floor((td.micSec || 0) / 60) >= 30) { td.claim30 = true; await awardTaskPoints(2000, 'Host 30m Salary'); toast('✓ +2,000 💎!'); } return; }
  if (el.closest('#tkClaim60')) { if (!me.faceVerified) return openFaceAuth(() => renderTask()); const td = ensureTaskData(), g6 = (td.giftHistory || []).reduce((s, g) => s + g.pts, 0), is7d = (Date.now() - (me.joined || Date.now())) < 7 * 86400000, tier = getHostTierInfo(g6).curTier, amt = is7d ? 4000 : (g6 >= 24000 ? tier.rate : 250); if (!td.claim60 && Math.floor((td.micSec || 0) / 60) >= 60) { td.claim60 = true; await awardTaskPoints(amt, 'Host 60m Salary'); toast(`✓ +${fmt(amt)} 💎!`); } return; }
  if (el.closest('#tkClaimCrown')) { if (!me.faceVerified) return openFaceAuth(() => renderTask()); const td = ensureTaskData(); if (!td.claimCrown && Math.floor((td.crownSec || 0) / 60) >= 60 && Number(td.crownGiftPts || 0) >= 150) { td.claimCrown = true; await awardTaskPoints(500, 'Crown Seat 1h Task'); toast('✓ +500 💎!'); } return; }
  const cd = el.closest('[data-claim-daily]'); if (cd) { if (!me.faceVerified) return openFaceAuth(() => renderTask()); const td = ensureTaskData(), tk = DAILY_HOST_TASKS.find(x => x.id === cd.dataset.claimDaily); if (tk && !(td.dailyClaimed || {})[tk.id]) { td.dailyClaimed[tk.id] = true; await awardTaskPoints(tk.reward, tk.title); toast(`✓ +${fmt(tk.reward)} 💎!`); } return; }
  const cu = el.closest('[data-claim-utask]'); if (cu) { if (!me.faceVerified) return openFaceAuth(() => renderTask()); const td = ensureTaskData(), id = cu.dataset.claimUtask; if (!(td.userTaskClaimed || {})[id]) { td.userTaskClaimed[id] = true; await awardTaskPoints(id === 'checkin' ? 100 : 200, `Task: ${id}`); toast('✓ Claimed!'); } return; }
  if (el.closest('[data-go-party]')) { if (cur) { mini = false; screen = 'room'; backStack = []; return render(); } tab = 'home'; screen = 'lobby'; backStack = []; return render(); }
  const cn = el.closest('[data-copy-num]'); if (cn) return navigator.clipboard.writeText(cn.dataset.copyNum).then(() => toast('Copied ✓')).catch(() => toast(cn.dataset.copyNum));
  const act = el.closest('[data-act]'); if (act) { const a = act.dataset.act; if (a === 'edit') { $('#userCardSheet').classList.remove('show'); return openProfile(''); } if (a === 'settings') return goScreen('settings'); if (a === 'logout') return logout(); if (a === 'copy') return navigator.clipboard.writeText(String(me.num)).then(() => toast('ID Copied ✓')); }
  const pm = el.closest('[data-pm]'); if (pm) return toast(`${pm.dataset.pm}`);
  const ct = el.closest('[data-ctag]'); if (ct) { draft.tag = ct.dataset.ctag; return paintCreate(); }
  const cm = el.closest('[data-cmic]'); if (cm) { draft.mic = cm.dataset.cmic; return paintCreate(); }
  const csb = el.closest('[data-cseat]'); if (csb) { draft.seats = Number(csb.dataset.cseat); $('#seatSheet').classList.remove('show'); return paintCreate(); }
  const st = el.closest('[data-sit]'); if (st) return sit(Number(st.dataset.sit));
  const k = el.closest('[data-kick]'); if (k) return kick(Number(k.dataset.kick));
  const lo = el.closest('[data-layout]'); if (lo && room(cur)?.host === me.uid) { const n = Number(lo.dataset.layout), r = room(cur); if (r) { const nx = Array(n).fill(null); (r.seats || []).forEach((s, i) => { if (i < n) nx[i] = s; }); await updRoom(r.id, { layout: n, seats: nx }); } return $('#layoutSheet').classList.remove('show'); }
  const qp = el.closest('[data-qpick]'); if (qp) { $('#giftQty').value = qp.dataset.qpick; $('#giftQtyVal').textContent = qp.dataset.qpick; $$('#qtyPopover button').forEach(b => b.classList.toggle('on', b === qp)); $('#qtyPopover').hidden = true; return; }
  const gr = el.closest('[data-grec]'); if (gr) { if (gr.dataset.grec === 'all') { giftAllMode = !giftAllMode; giftTarget = giftAllMode ? 'all' : ''; } else { giftAllMode = false; giftTarget = gr.dataset.grec; } return renderGift(); }
  const gt = el.closest('[data-gt]'); if (gt) { giftTab = gt.dataset.gt; giftIdx = null; return renderGift(); }
  const gi = el.closest('[data-gi]'); if (gi) { giftIdx = Number(gi.dataset.gi); return renderGift(); }
});

(() => {
  const lb = $('#lobby'); let sy = 0, pull = false;
  lb.addEventListener('touchstart', e => { if (lb.scrollTop <= 0 && tab === 'home' && screen === 'lobby') { sy = e.touches[0].clientY; pull = true; } else pull = false; }, { passive: true });
  lb.addEventListener('touchmove', e => { if (pull && e.touches[0].clientY - sy > 45) { const pr = $('#pullRefresh'); pr.hidden = false; pr.textContent = '↓ Release to refresh'; } }, { passive: true });
  lb.addEventListener('touchend', e => { if (pull && e.changedTouches[0].clientY - sy > 55) { const pr = $('#pullRefresh'); pr.hidden = false; pr.textContent = '✓ ' + t('refresh_ok'); renderHome(); setTimeout(() => pr.hidden = true, 1200); } pull = false; });
})();

let tickCount = 0;
setInterval(() => {
  tickCount++;
  if (tickCount % 4 === 0 && Date.now() >= banPausedUntil) {
    banI = (banI + 1) % CAROUSEL_SLIDES.length;
    if (me && !cur && screen === 'lobby' && (tab === 'home' || tab === 'profile')) syncAllBanners();
  }
  if (!me || !navigator.onLine) return;
  if (screen === 'task') updateTaskClock();
  if (tickCount % 15 === 0) db.collection('users').doc(me.uid).update({ online: true, lastSeen: Date.now() }).catch(() => {});
  if (cur) {
    const r = room(cur), sIdx = r ? (r.seats || []).findIndex(s => s && s.uid === me.uid) : -1;
    if (tickCount % 20 === 0 && r) db.collection('rooms').doc(r.id).update({ [`viewerMap.${me.uid}`]: Date.now() }).catch(() => {});
    if (sIdx >= 0) {
      const td = ensureTaskData(), hU = findUser(r.host), crowns = charmCrownSlots(calcLevel(hU?.charmXP || 0).lv);
      td.micSec = (td.micSec || 0) + 1; if (sIdx < crowns) td.crownSec = (td.crownSec || 0) + 1;
      if (td.micSec === 1) checkAndCreditInviteReward();
      if (tickCount % 15 === 0) updMe({ taskData: td }).catch(() => {});
    }
  }
}, 1000);

setTimeout(() => checkAppVersion(false), 3200);
setInterval(() => checkAppVersion(false), 120000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') checkAppVersion(false);
})
