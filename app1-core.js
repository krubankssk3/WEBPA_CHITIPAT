/* แฟ้มผลงานและการประเมินครู — app1-core.js (ส่วนที่ 1/7) · build a59c723d · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
var APP_BUILD = 'a59c723d', APP_PARTS = ['core'];

  var ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 21l5-3 5 3-1.5-7"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-9 8"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5c2 .6 3.2 2.5 3.5 5.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    chart: '<path d="M3 20h18"/><path d="M6 16v-5"/><path d="M11 16V6"/><path d="M16 16v-8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    gear: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    logout: '<path d="M15 4h4v16h-4"/><path d="m10 8-4 4 4 4"/><path d="M6 12h11"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19A1.5 1.5 0 0 0 5.8 21h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    coins: '<circle cx="12" cy="12" r="9"/><path d="M9 8h4.5a2 2 0 0 1 0 4H9h5a2 2 0 0 1 0 4H9zM11 6v2M11 16v2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11H3z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    play: '<path d="M9 6.5v11l9-5.5z" fill="currentColor"/>',
    grad: '<path d="M2 9.5 12 5l10 4.5L12 14z"/><path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5"/><path d="M22 9.5V15"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16"/><path d="M20 21v-5h-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M16 12h.01M8 16h1M12 16h1M16 15v2"/>',
    slides: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
  };
  function ic(n, s) {
    s = s || 18;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[n] || '') + '</svg>';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(id) { return document.getElementById(id); }
  var TH_M = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  function fd(s) {
    if (!s) return '-';
    var p = s.split('-');
    return parseInt(p[2], 10) + ' ' + TH_M[parseInt(p[1], 10) - 1] + ' ' + ((parseInt(p[0], 10) + 543) % 100);
  }
  function beYear(s) { return parseInt(s.split('-')[0], 10) + 543; }
  function fix(n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 7); }
  function findBy(arr, key, val) { for (var i = 0; i < arr.length; i++) { if (arr[i][key] === val) return arr[i]; } return null; }
  function seeded(seed) { var s = seed; return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }


  /* QR Code Generator for JavaScript · Copyright (c) 2009 Kazuhiko Arase · MIT license · ใช้สร้าง QR ของแบบประเมิน */
  var qrcode=function(){var qrcode=function(t,r){var e=t,n=c[r],o=null,i=0,a=null,u=[],f={},g=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=y.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=y.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=y.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=y.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=k.getRSBlocks(t,r),o=A(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),y.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=y.getErrorCorrectPolynomial(c),h=C(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=b(t);break;case"Alphanumeric":e=M(t);break;case"Byte":e=x(t);break;case"Kanji":e=m(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=k.getRSBlocks(t,n),o=A(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),y.getLengthInBits(a.getMode(),t)),a.write(o)}var c=0;for(i=0;i<r.length;i++)c+=r[i].dataCount;if(o.getLengthInBits()<=8*c)break}e=t}g(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){g(!0,e);var n=y.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+B([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+B(n.id)+'">'+B(n.text)+"</title>":"",l+=e.text?'<description id="'+B(e.id)+'">'+B(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return S(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=B(e),o+='"'),o+="/>"};var B=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};qrcode.stringToBytes=(qrcode.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,qrcode.createStringToBytes=function(t,r){var e=function(){for(var e=D(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var t,r,e,n,o,i=1,a=2,u=4,f=8,c={L:1,M:0,Q:3,H:2},g=0,l=1,h=2,s=3,v=4,d=5,w=6,p=7,y=(t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],r=1335,e=7973,o=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(n={}).getBCHTypeInfo=function(t){for(var e=t<<10;o(e)-o(r)>=0;)e^=r<<o(e)-o(r);return 21522^(t<<10|e)},n.getBCHTypeNumber=function(t){for(var r=t<<12;o(r)-o(e)>=0;)r^=e<<o(r)-o(e);return t<<12|r},n.getPatternPosition=function(r){return t[r-1]},n.getMaskFunction=function(t){switch(t){case g:return function(t,r){return(t+r)%2==0};case l:return function(t,r){return t%2==0};case h:return function(t,r){return r%3==0};case s:return function(t,r){return(t+r)%3==0};case v:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case d:return function(t,r){return t*r%2+t*r%3==0};case w:return function(t,r){return(t*r%2+t*r%3)%2==0};case p:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},n.getErrorCorrectPolynomial=function(t){for(var r=C([1],0),e=0;e<t;e+=1)r=r.multiply(C([1,B.gexp(e)],0));return r},n.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case i:return 10;case a:return 9;case u:case f:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case i:return 12;case a:return 11;case u:return 16;case f:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case i:return 14;case a:return 13;case u:return 16;case f:return 12;default:throw"mode:"+t}}},n.getLostPoint=function(qrcode){for(var t=qrcode.getModuleCount(),r=0,e=0;e<t;e+=1)for(var n=0;n<t;n+=1){for(var o=0,i=qrcode.isDark(e,n),a=-1;a<=1;a+=1)if(!(e+a<0||t<=e+a))for(var u=-1;u<=1;u+=1)n+u<0||t<=n+u||0==a&&0==u||i==qrcode.isDark(e+a,n+u)&&(o+=1);o>5&&(r+=3+o-5)}for(e=0;e<t-1;e+=1)for(n=0;n<t-1;n+=1){var f=0;qrcode.isDark(e,n)&&(f+=1),qrcode.isDark(e+1,n)&&(f+=1),qrcode.isDark(e,n+1)&&(f+=1),qrcode.isDark(e+1,n+1)&&(f+=1),0!=f&&4!=f||(r+=3)}for(e=0;e<t;e+=1)for(n=0;n<t-6;n+=1)qrcode.isDark(e,n)&&!qrcode.isDark(e,n+1)&&qrcode.isDark(e,n+2)&&qrcode.isDark(e,n+3)&&qrcode.isDark(e,n+4)&&!qrcode.isDark(e,n+5)&&qrcode.isDark(e,n+6)&&(r+=40);for(n=0;n<t;n+=1)for(e=0;e<t-6;e+=1)qrcode.isDark(e,n)&&!qrcode.isDark(e+1,n)&&qrcode.isDark(e+2,n)&&qrcode.isDark(e+3,n)&&qrcode.isDark(e+4,n)&&!qrcode.isDark(e+5,n)&&qrcode.isDark(e+6,n)&&(r+=40);var c=0;for(n=0;n<t;n+=1)for(e=0;e<t;e+=1)qrcode.isDark(e,n)&&(c+=1);return r+=Math.abs(100*c/t/t-50)/5*10},n),B=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function C(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=B.gexp(B.glog(n.getAt(e))+B.glog(t.getAt(o)));return C(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=B.glog(n.getAt(0))-B.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=B.gexp(B.glog(t.getAt(o))+r);return C(e,0).mod(t)}};return n}var k=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case c.L:return t[4*(r-1)+0];case c.M:return t[4*(r-1)+1];case c.Q:return t[4*(r-1)+2];case c.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],g=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(g,l));return a},e}(),A=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},b=function(t){var r=i,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+a(t.charAt(e));return r},a=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},x=function(t){var r=u,e=qrcode.stringToBytes(t),n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=0;r<e.length;r+=1)t.put(e[r],8)}};return n},m=function(t){var r=f,e=qrcode.stringToBytesFuncs.SJIS;if(!e)throw"sjis not supported.";!function(){var t=e("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var n=e(t),o={getMode:function(){return r},getLength:function(t){return~~(n.length/2)},write:function(t){for(var r=n,e=0;e+1<r.length;){var o=(255&r[e])<<8|255&r[e+1];if(33088<=o&&o<=40956)o-=33088;else{if(!(57408<=o&&o<=60351))throw"illegal char at "+(e+1)+"/"+o;o-=49472}o=192*(o>>>8&255)+(255&o),t.put(o,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return o},L=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},D=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},S=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=L(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=L();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return qrcode}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)};

  var THEMES = {
    teal: { name: 'เขียวหยก', a: '#0c6a57', s: '#dfeee9', ad: '#4cb79c', sd: '#16332c', cv: '#0c5145', cv2: '#07362d', hi: '#a9dccd' },
    indigo: { name: 'น้ำเงินคราม', a: '#3046a8', s: '#e3e7f7', ad: '#8b9cf0', sd: '#1e2547', cv: '#1f2d6e', cv2: '#141d48', hi: '#b9c4f5' },
    crimson: { name: 'แดงเลือดหมู', a: '#9c2a3a', s: '#f6e1e4', ad: '#f08a98', sd: '#3a1a1f', cv: '#6b1d29', cv2: '#45121a', hi: '#f2b8c0' },
    amber: { name: 'ทองอำพัน', a: '#8a5a00', s: '#f6ebd3', ad: '#e3ad4f', sd: '#33270f', cv: '#5c3d05', cv2: '#3a2603', hi: '#f0d39a' },
    violet: { name: 'ม่วงพุทธรักษา', a: '#6b3fa0', s: '#ece3f6', ad: '#b892e8', sd: '#2a1f3b', cv: '#452769', cv2: '#2c1844', hi: '#d6c2f2' },
    ocean: { name: 'ฟ้าทะเล', a: '#0b6e99', s: '#ddeef6', ad: '#5fb6dc', sd: '#122f3c', cv: '#0a4a66', cv2: '#063244', hi: '#a8dcf0' },
    sakura: { name: 'ชมพูซากุระ', pastel: true, a: '#a8405f', s: '#fbe8ee', ad: '#f2a3bd', sd: '#3b2229', cv: '#f8d9e4', cv2: '#f1c0d1', hi: '#a8405f' },
    mint: { name: 'มิ้นต์', pastel: true, a: '#2a7660', s: '#e1f5ee', ad: '#86d4b8', sd: '#173229', cv: '#cfeee2', cv2: '#b3e3d0', hi: '#2a7660' },
    lavender: { name: 'ลาเวนเดอร์', pastel: true, a: '#5f4aa8', s: '#ece8fb', ad: '#b8a8f0', sd: '#26203f', cv: '#e3ddf8', cv2: '#cfc5f0', hi: '#5f4aa8' },
    peach: { name: 'พีช', pastel: true, a: '#a5532a', s: '#fdece2', ad: '#f2ac85', sd: '#3a2419', cv: '#fcdcc9', cv2: '#f7c5a8', hi: '#a5532a' },
    sky: { name: 'ฟ้าพาสเทล', pastel: true, a: '#2b6aa3', s: '#e3f0fb', ad: '#93c3ec', sd: '#172a3b', cv: '#d4e8f8', cv2: '#bcd9f2', hi: '#2b6aa3' },
    lemon: { name: 'เหลืองมะนาว', pastel: true, a: '#7a5e00', s: '#fbf4d6', ad: '#e8cf6a', sd: '#302a12', cv: '#f8eebb', cv2: '#f0e08e', hi: '#7a5e00' }
  };
  function hx(h) { h = h.replace('#', ''); if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function toHex(c) { return '#' + c.map(function (v) { var t = Math.round(Math.max(0, Math.min(255, v))).toString(16); return t.length < 2 ? '0' + t : t; }).join(''); }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return toHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  function lum(h) { return hx(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  function contrast(a, b) { var l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
  function deriveTheme(c) {
    var light = lum(c.cv) > 0.45;
    return { name: 'กำหนดเอง', custom: true, pastel: light, a: c.a, s: mix(c.a, '#ffffff', 0.88), ad: mix(c.a, '#ffffff', 0.45), sd: mix(c.a, '#000000', 0.72), cv: c.cv, cv2: light ? mix(c.cv, '#000000', 0.1) : mix(c.cv, '#000000', 0.35), hi: light ? c.a : mix(c.cv, '#ffffff', 0.62) };
  }
  function themeOf(y) { if (!y) return THEMES.teal; if (y.theme === 'custom') return deriveTheme({ a: y.customA || '#0c6a57', cv: y.customCv || '#0c5145' }); return THEMES[y.theme] || THEMES.teal; }

  function applyTheme() {
    applySkin();
    var t = activePalette(), L = !!t.pastel || lum(t.cv) > 0.45;
    var ink = contrast(t.a, '#ffffff') >= 4.5 ? '#ffffff' : '#14222a';
    var cv = L ? ';--cv-ink:#1b2430;--cv-ink2:#3a4656;--cv-glass:rgba(255,255,255,.6);--cv-border:rgba(0,0,0,.12);--cv-grid:rgba(0,0,0,.06);--cv-grid2:rgba(0,0,0,.028);--cv-glyph:rgba(0,0,0,.07);--cv-shade:linear-gradient(to top,rgba(255,255,255,.7),rgba(255,255,255,.15) 60%,rgba(255,255,255,0));--cv-btn:rgba(255,255,255,.55);--cv-btn-bd:rgba(0,0,0,.18);--cv-pbg:' + t.a + ';--cv-pfg:' + ink
      : ';--cv-ink:#ffffff;--cv-ink2:' + mix(t.cv, '#ffffff', 0.85) + ';--cv-glass:rgba(255,255,255,.14);--cv-border:rgba(255,255,255,.22);--cv-grid:rgba(255,255,255,.08);--cv-grid2:rgba(255,255,255,.035);--cv-glyph:rgba(255,255,255,.1);--cv-shade:linear-gradient(to top,' + mix(t.cv2, '#000000', 0.55) + 'e6,' + t.cv2 + '40 60%,' + t.cv2 + '0d);--cv-btn:rgba(255,255,255,.1);--cv-btn-bd:rgba(255,255,255,.4);--cv-pbg:#ffffff;--cv-pfg:' + t.cv;
    var css = ':root{--accent:' + t.a + ';--accent-ink:' + ink + ';--accent-soft:' + t.s + ';--cover:' + t.cv + ';--cover-2:' + t.cv2 + ';--cover-hi:' + t.hi + cv + '}' +
      '@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--accent:' + t.ad + ';--accent-soft:' + t.sd + '}}' +
      ':root[data-theme="dark"]{--accent:' + t.ad + ';--accent-soft:' + t.sd + '}' +
      '@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--accent-ink:#0b1418}}:root[data-theme="dark"]{--accent-ink:#0b1418}';
    var el = document.getElementById('theme-css');
    if (!el) { el = document.createElement('style'); el.id = 'theme-css'; document.head.appendChild(el); }
    el.textContent = css;
  }

  function applyA11y() {
    var r = document.documentElement, a = S.a11y;
    if (a.mode === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', a.mode);
    r.style.zoom = a.zoom === '1' ? '' : a.zoom;
    r.classList.toggle('calm', a.motion === 'off');
    r.classList.toggle('hc', a.contrast === 'high');
    try { localStorage.setItem('pa-a11y', JSON.stringify(a)); } catch (e1) {}
  }
  function a11yControls() {
    var a = S.a11y;
    function seg(key, opts) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-act="a11y-set" data-k="' + key + '" data-v="' + o[0] + '" class="' + (a[key] === o[0] ? 'on' : '') + '" aria-pressed="' + (a[key] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
    return '<div class="field"><label>โหมดสี</label>' + seg('mode', [['auto', 'ตามเครื่อง'], ['light', 'สว่าง'], ['dark', 'มืด']]) + '</div>' +
      '<div class="field"><label>ขนาดตัวอักษร</label>' + seg('zoom', [['1', 'ปกติ'], ['1.12', 'ใหญ่'], ['1.25', 'ใหญ่มาก']]) + '</div>' +
      '<div class="field"><label>ภาพเคลื่อนไหว</label>' + seg('motion', [['on', 'แสดง'], ['off', 'ลดการเคลื่อนไหว']]) + '</div>' +
      '<div class="field"><label>ความชัดของตัวอักษร</label>' + seg('contrast', [['normal', 'ปกติ'], ['high', 'เข้มขึ้น']]) + '</div>' +
      visitorSkinControl() + '<p class="small muted">ค่าที่เลือกจำไว้ในเบราว์เซอร์เครื่องนี้ ไม่กระทบผู้ชมคนอื่น</p>';
  }
  function openA11y() { openModal('การแสดงผล', a11yControls(), '<button class="btn primary" data-act="close-modal">เสร็จแล้ว</button>'); }


  /* ---------- ค่าคงที่และสถานะ ---------- */
  var CFG = window.APP_CONFIG || {};
  var GAS_URL = String(CFG.GAS_URL || '');
  var CACHE_KEY = 'tp-public-v1', TOKEN_KEY = 'tp-token';
  var FOOTER = 'พัฒนาโดย นายชิติพัทธ์ นิลวรรณ ตำแหน่ง ครู โรงเรียนบ้านละลม สพป.ศรีสะเกษ เขต 3';
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var EMPTY_CONTENT = { works: [], albums: [], photos: [], videos: [], awards: [], systems: [], books: [] };
  var D = { settings: null, education: [], career: [], years: [], content: clone(EMPTY_CONTENT), logs: [], version: '', admin: null };
  var S = {
    admin: false, token: '', authPending: false, fy: 0, pages: {}, pageInfo: {}, perKey: {}, awFilter: 'all', sysFilter: 'all', lb: null,
    loginErr: '', loadErr: '', confirmFn: null, draft: null, dirty: {}, coverPaused: REDUCED,
    a11y: { mode: 'auto', zoom: '1', motion: 'on', contrast: 'normal' }
  };
  try { var a11ySaved = JSON.parse(localStorage.getItem('pa-a11y') || 'null'); if (a11ySaved) S.a11y = a11ySaved; } catch (e0) { }

  function configured() { return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/.test(GAS_URL); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function st() { return (S.draft && S.draft.s) || D.settings || {}; }
  function yearOf(fy) { return findBy(D.years, 'fy', fy); }
  function roundRange(fy, r) { var y = fy - 543; return r === 1 ? [(y - 1) + '-10-01', y + '-03-31'] : [y + '-04-01', y + '-09-30']; }
  function blank(s) { return esc(s).replace(/\[([^\]]+)\]/g, '<span class="ph-blank">[$1]</span>'); }
  function nfmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fdt(s) { s = String(s || ''); return s ? fd(s.slice(0, 10)) + (s.length > 10 ? ' ' + s.slice(11, 16) + ' น.' : '') : '-'; }

  /* ---------- ตัวเชื่อม GAS ---------- */
  var API_MSG = { getPublic: 'กำลังโหลดข้อมูล', login: 'กำลังตรวจสอบรหัสผ่าน', adminBoot: 'กำลังโหลดข้อมูลหลังบ้าน', upload: 'กำลังอัปโหลดไฟล์เข้า Google Drive', saveProfileAll: 'กำลังบันทึก', saveYear: 'กำลังบันทึกปีงบประมาณ', changePassword: 'กำลังเปลี่ยนรหัสผ่าน' };
  function api(action, data, opt, cb) {
    opt = opt || {};
    if (!configured()) { cb('ยังไม่ได้ใส่ GAS_URL ในไฟล์ config.js'); return; }
    var msg = opt.loader === false ? null : (opt.loader || API_MSG[action] || 'กำลังบันทึกข้อมูล');
    if (msg) showLoader(msg);
    var done = false, timer = setTimeout(function () { finish('เชื่อมต่อนานเกินไป ลองใหม่อีกครั้ง'); }, opt.timeout || 60000);
    function finish(err, res) {
      if (done) return; done = true; clearTimeout(timer); if (msg) hideLoader();
      if (err === 'AUTH' && opt.com) { if (!opt.silent) comLost(); cb('หมดเวลาการเข้าระบบกรรมการ กรุณาใส่รหัสอีกครั้ง'); return; }
      if (err === 'AUTH') { authLost(); cb('หมดเวลาการเข้าสู่ระบบ กรุณาเข้าสู่ระบบใหม่'); return; }
      cb(err, res);
    }
    fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: action, token: opt.token || S.token, data: data || {} }), redirect: 'follow' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (j.ok) finish(null, j.data); else finish(j.error || 'เกิดข้อผิดพลาด'); })
      .catch(function (e) { finish('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ (' + (e && e.message ? e.message : e) + ')'); });
  }
  function saveToken(t, remember) {
    S.token = t || '';
    try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); if (t) (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, t); } catch (e) { }
  }
  function loadToken() { try { return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function authLost() {
    saveToken(''); S.admin = false; D.admin = null; D.docs = {}; S.comList = {}; S.ops = S.bk = S.sec = S.cal = S.calc = S.src = S.trend = S.notifs = S.rqDraft = null; S.rqAt = 0; S.draft = null; S.dirty = {}; S.form = null; backToPublic();
    S.loginErr = 'หมดเวลาการเข้าสู่ระบบ กรุณาเข้าสู่ระบบใหม่';
    if (route().indexOf('admin') === 0) location.hash = 'login'; else render();
  }
  function setContent(c) { var o = {}; for (var k in EMPTY_CONTENT) o[k] = (c && c[k]) || []; D.content = o; }
  function setPublic(data, fromCache) {
    D.settings = data.settings; D.education = data.education || []; D.career = data.career || []; D.years = data.years || []; D.version = data.version || ''; if ('survey' in data) D.survey = data.survey || null; if ('events' in data) D.events = data.events || [];
    if ((!S.admin || !D.admin) && !S.com) setContent(data.content);
    if (!S.fy || !yearOf(S.fy)) S.fy = +D.settings.defaultFy || (D.years[0] && D.years[0].fy) || fyNow(new Date());
    if (!fromCache) { try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) { } }
  }
  function setAdmin(data) {
    D.docs = {};
    D.admin = { logs: data.logs || [], evalSum: data.evalSum || { salary: [], survey: [] }, mustChange: !!data.mustChange, sheetUrl: data.sheetUrl, folderUrl: data.folderUrl, ops: data.ops, requests: data.requests || [], upCfg: data.upCfg || null };
    D.logs = data.logs || [];
    setPublic({ settings: data.settings, education: data.education, career: data.career, years: data.years, version: data.version }, true);
    setContent(data.content);
  }

  /* ---------- ฉบับร่างการแก้ไข (เก็บไว้จนกว่าจะบันทึกหรือยกเลิก) ---------- */
  function ensureDraft() {
    if (!S.draft) S.draft = { s: clone(D.settings), edu: clone(D.education), car: clone(D.career) };
    return S.draft;
  }
  function dirtyCount() { var n = 0; for (var k in S.dirty) if (S.dirty[k]) n++; return n; }
  function discardDraft() { S.draft = null; S.dirty = {}; }
  function markDirty(k) { S.dirty[k] = true; var b = $('dirty-bar'); if (b) b.outerHTML = dirtyBar(); }
  function dirtyBar() {
    var n = dirtyCount();
    if (!n) return '<div id="dirty-bar"></div>';
    return '<div id="dirty-bar" class="dirty-bar" role="status">' + ic('edit', 16) + '<span>มีการแก้ไขที่ยังไม่บันทึก ' + n + ' รายการ</span><span class="sp"></span><button class="btn sm" data-act="draft-discard">ยกเลิกการแก้ไข</button><button class="btn sm primary" data-act="draft-save">' + ic('check', 15) + ' บันทึกทั้งหมด</button></div>';
  }
  function saveDraft(cb) {
    var d = S.draft; if (!d) { if (cb) cb(); return; }
    var payload = {}, sv = {}, any = false;
    for (var k in S.dirty) { if (!S.dirty[k]) continue; if (k.indexOf('s.') === 0) { sv[k.slice(2)] = d.s[k.slice(2)]; any = true; } }
    if (any) payload.settings = sv;
    if (S.dirty.edu) payload.education = d.edu;
    if (S.dirty.car) payload.career = d.car;
    api('saveProfileAll', payload, {}, function (err, res) {
      if (err) { toast(err); return; }
      D.settings = res.settings; D.education = res.education; D.career = res.career;
      discardDraft(); cachePublic(); render(); toast('บันทึกเรียบร้อย'); if (cb) cb();
    });
  }
  function cachePublic() {
    // ข้อมูลผลงานของแอดมินมีรายการส่วนตัว จึงไม่เขียนลงแคชสาธารณะ ใช้ของเดิมที่โหลดจากหน้าสาธารณะ
    try {
      var old = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null') || {}, s = clone(D.settings);
      ['coverId', 'coverStillId', 'avatarId', 'logoId'].forEach(function (k) { delete s[k]; });
      s.coverSlides = (s.coverSlides || []).map(function (x) { return { url: x.url, type: x.type, still: x.still, cap: x.cap }; });
      localStorage.setItem(CACHE_KEY, JSON.stringify({ settings: s, education: D.education.map(function (e) { var x = clone(e); delete x.logoId; return x; }), career: D.career.map(function (c) { var x = clone(c); delete x.logoId; return x; }), years: D.years, content: S.admin || S.com ? old.content : D.content, version: D.version }));
    } catch (e) { }
  }

  /* ---------- ภาพ: ย่อขนาดก่อนอัปโหลด ---------- */
  function readAsDataUrl(file, cb) { var r = new FileReader(); r.onload = function () { cb(null, String(r.result)); }; r.onerror = function () { cb('อ่านไฟล์ไม่ได้'); }; r.readAsDataURL(file); }
  function b64Of(dataUrl) { return dataUrl.slice(dataUrl.indexOf(',') + 1); }
  /** opt = { q: คุณภาพ 0–1, orig: ใช้ไฟล์ต้นฉบับถ้าไม่เกิน maxBytes, maxBytes } */
  function prepImage(file, maxW, maxH, keepPng, cb, opt) {
    var isGif = file.type === 'image/gif'; opt = opt || {};
    readAsDataUrl(file, function (err, url) {
      if (err) return cb(err);
      var img = new Image();
      img.onload = function () {
        var w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, maxW / w, maxH / h);
        if (opt.orig && !isGif && /^image\/(jpeg|png|webp)$/.test(file.type) && file.size <= (opt.maxBytes || Infinity)) return cb(null, { mime: file.type, b64: b64Of(url), w: w, h: h, size: file.size, orig: true });
        var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
        var x = c.getContext('2d');
        if (isGif) {
          // GIF ส่งไฟล์เดิมเพื่อให้ยังเคลื่อนไหว และทำภาพนิ่งเฟรมแรกไว้ใช้ตอนหยุดภาพ
          x.drawImage(img, 0, 0, c.width, c.height);
          return cb(null, { mime: 'image/gif', b64: b64Of(url), stillB64: b64Of(c.toDataURL('image/jpeg', 0.82)), w: w, h: h, size: file.size });
        }
        var png = keepPng && file.type === 'image/png';
        if (!png) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height); }
        x.drawImage(img, 0, 0, c.width, c.height);
        var out = c.toDataURL(png ? 'image/png' : 'image/jpeg', opt.q || 0.86);
        cb(null, { mime: png ? 'image/png' : 'image/jpeg', b64: b64Of(out), w: c.width, h: c.height, size: Math.round(b64Of(out).length * 0.75) });
      };
      img.onerror = function () { cb('ไฟล์นี้ไม่ใช่รูปภาพที่เบราว์เซอร์เปิดได้'); };
      img.src = url;
    });
  }
  /* ขนาดไฟล์รูปภาพ/GIF แยกตามประเภท (ครูตั้งเองได้ที่ ตั้งค่า › ขนาดไฟล์รูปภาพ) */
  var UPG_DEF = {
    cover: { mb: 10, px: 2400, q: 86, gif: true, orig: false, t: 'ภาพปกและสไลด์หน้าแรก', u: 'ภาพปกหน้าแรก สไลด์ภาพปก' },
    avatar: { mb: 3, px: 1100, q: 86, gif: false, orig: false, t: 'รูปครู', u: 'รูปโปรไฟล์ครู' },
    logo: { mb: 2, px: 512, q: 90, gif: false, orig: false, t: 'โลโก้', u: 'โลโก้โรงเรียน โลโก้สถานศึกษา โลโก้ที่ทำงาน' },
    photo: { mb: 6, px: 2000, q: 86, gif: false, orig: false, t: 'ภาพกิจกรรม', u: 'อัลบั้มภาพกิจกรรม' },
    paphoto: { mb: 6, px: 1600, q: 86, gif: false, orig: false, t: 'ภาพประกอบตัวชี้วัด PA', u: 'ภาพในแฟ้ม PA รายตัวชี้วัด' },
    content: { mb: 5, px: 2000, q: 86, gif: false, orig: false, t: 'รูปในคลังผลงาน', u: 'รูปผลงาน เกียรติบัตร ภาพหน้าจอระบบ ปกวิดีโอ ปกเล่มเอกสาร' }
  };
  function upc(g) {
    var d = UPG_DEF[g], s = (D.admin && D.admin.upCfg && D.admin.upCfg[g]) || {}, o = {};
    ['mb', 'px', 'q', 'gif', 'orig'].forEach(function (k) { o[k] = s[k] != null ? s[k] : d[k]; });
    return o;
  }
  function upOpt(c) { return { q: c.q / 100, orig: c.orig, maxBytes: c.mb * 1048576 }; }
  function upAccept(g) { return 'image/png,image/jpeg,image/webp' + (upc(g).gif ? ',image/gif' : ''); }
  var UP = {
    cover: { g: 'cover', png: false, label: 'ภาพปก' },
    logo: { g: 'logo', png: true, label: 'โลโก้' },
    avatar: { g: 'avatar', png: false, label: 'รูปครู' },
    edu: { g: 'logo', png: true, label: 'โลโก้สถานศึกษา' },
    car: { g: 'logo', png: true, label: 'โลโก้ที่ทำงาน' },
    slide: { g: 'cover', png: false, label: 'สไลด์ภาพปก' }
  };
  /** ตรวจชนิด/ขนาดไฟล์ก่อนเปิดหน้าตรวจภาพ · คืนข้อความผิดพลาด หรือ '' ถ้าใช้ได้ */
  function upCheck(kind, file) {
    var u = UP[kind], c = upc(u.g);
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return 'รองรับเฉพาะ JPG PNG WebP' + (c.gif ? ' และ GIF' : '');
    if (file.type === 'image/gif' && !c.gif) return u.label + ' ยังไม่เปิดให้ใช้ GIF (เปิดได้ที่ ตั้งค่า › ขนาดไฟล์รูปภาพ)';
    if (file.type === 'image/gif' && file.size > c.mb * 1048576) return 'ไฟล์ GIF ใหญ่ ' + fix(file.size / 1048576, 1) + ' MB เกินที่ตั้งไว้ ' + c.mb + ' MB';
    if (file.size > 60 * 1048576) return 'ไฟล์ใหญ่เกินไป';
    return '';
  }
  function doUpload(kind, file, extra, cb) {
    var u = UP[kind], c = upc(u.g);
    if (!file) return;
    var bad = upCheck(kind, file); if (bad) { toast(bad); return; }
    showLoader('กำลังเตรียมไฟล์');
    prepImage(file, c.px, c.px, u.png, function (err, img) {
      hideLoader();
      if (err) { toast(err); return; }
      if (img.size > c.mb * 1048576) { toast(u.label + ' ใหญ่ ' + fix(img.size / 1048576, 1) + ' MB เกินที่ตั้งไว้ ' + c.mb + ' MB' + (img.orig ? '' : ' (หลังย่อแล้ว)') + ' · ปรับได้ที่ ตั้งค่า › ขนาดไฟล์รูปภาพ'); return; }
      var data = { kind: kind, mime: img.mime, b64: img.b64, stillB64: img.stillB64 || '', name: file.name.replace(/\.[^.]+$/, '') };
      for (var k in extra || {}) if (k !== 'quiet') data[k] = extra[k];
      api('upload', data, { timeout: 180000 }, function (e2, res) {
        if (e2) { toast(e2); return; }
        var keys = ['cover', 'coverId', 'coverType', 'coverSize', 'coverStill', 'coverStillId', 'logo', 'logoId', 'avatar', 'avatarId', 'coverSlides'];
        D.settings = res.settings;
        if (S.draft) keys.forEach(function (k2) { S.draft.s[k2] = res.settings[k2]; });
        cachePublic(); cb(res); if (!extra || !extra.quiet) toast('อัปโหลด' + u.label + 'แล้ว (' + (img.size > 1048576 ? fix(img.size / 1048576, 1) + ' MB' : Math.round(img.size / 1024) + ' KB') + ')');
      });
    }, upOpt(c));
  }
  function imgFallback(e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG' || t.getAttribute('data-fb')) return;
    if (/i\.ytimg\.com/.test(t.src || '')) { t.parentNode.classList.remove('has-img'); t.parentNode.removeChild(t); return; }
    var m = /lh3\.googleusercontent\.com\/d\/([\w-]+)/.exec(t.src || '');
    if (m) { t.setAttribute('data-fb', '1'); t.src = 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w2000'; }
  }
  document.addEventListener('error', imgFallback, true);

  /* ---------- วันเวลา ---------- */
  var TH_DAY = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  var TH_MF = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function thaiDate(d) { return 'วัน' + TH_DAY[d.getDay()] + 'ที่ ' + d.getDate() + ' ' + TH_MF[d.getMonth()] + ' ' + (d.getFullYear() + 543); }
  function thaiTime(d) { return p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + ' น.'; }
  function fyNow(d) { return d.getMonth() >= 9 ? d.getFullYear() + 544 : d.getFullYear() + 543; }
  function semNow(d) { var m = d.getMonth() + 1, y = d.getFullYear() + 543; if (m >= 5 && m <= 10) return 'ภาคเรียนที่ 1/' + y; if (m >= 11) return 'ภาคเรียนที่ 2/' + y; if (m <= 3) return 'ภาคเรียนที่ 2/' + (y - 1); return 'ปิดภาคเรียน'; }
  function clock() { return '<span class="clock">' + ic('cal', 14) + '<span class="js-date"></span><b class="js-time"></b></span>'; }
  function tick() {
    var d = new Date(), i, els;
    els = document.querySelectorAll('.js-date'); for (i = 0; i < els.length; i++) els[i].textContent = thaiDate(d);
    els = document.querySelectorAll('.js-time'); for (i = 0; i < els.length; i++) els[i].textContent = thaiTime(d);
    els = document.querySelectorAll('.js-fy'); for (i = 0; i < els.length; i++) els[i].textContent = fyNow(d);
    els = document.querySelectorAll('.js-sem'); for (i = 0; i < els.length; i++) els[i].textContent = semNow(d);
  }
  setInterval(tick, 1000);

  /* ---------- แบ่งหน้า ---------- */
  function perP() { return +st().perPublic || 8; }
  function perA() { return +st().perAdmin || 10; }
  function pageOf(list, key, per) {
    per = S.perKey[key] || per;
    var n = list.length, pages = Math.max(1, Math.ceil(n / per)), p = Math.min(Math.max(1, S.pages[key] || 1), pages);
    S.pages[key] = p; S.pageInfo[key] = { n: n, per: per, p: p, pages: pages };
    return list.slice((p - 1) * per, p * per);
  }
  function pagerNav(key) {
    var f = S.pageInfo[key]; if (!f || !f.n) return '';
    var a = (f.p - 1) * f.per + 1, b = Math.min(f.n, f.p * f.per);
    var opts = key.indexOf('a-') === 0 ? [5, 10, 20, 50] : (key.indexOf('album-') === 0 ? [12, 24, 48] : [6, 8, 9, 12, 24]);
    if (opts.indexOf(f.per) < 0) { opts.push(f.per); opts.sort(function (x, y) { return x - y; }); }
    var perSel = f.n > opts[0] ? '<label class="pg-per small muted">แสดง <select data-pp="' + key + '" aria-label="จำนวนรายการต่อหน้า">' + opts.map(function (o) { return '<option value="' + o + '"' + (o === f.per ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select> ต่อหน้า</label>' : '';
    var info = '<span class="pg-info"><span class="small muted">แสดง ' + a + '–' + b + ' จาก ' + f.n + ' รายการ' + (f.pages > 1 ? ' · หน้า ' + f.p + '/' + f.pages : '') + '</span>' + perSel + '</span>';
    if (f.pages <= 1) return '<div class="pager" data-k="' + key + '">' + info + '</div>';
    var nums = [], last = 0;
    for (var i = 1; i <= f.pages; i++) {
      if (i === 1 || i === f.pages || Math.abs(i - f.p) <= 1) {
        if (i - last > 1) nums.push('<span class="gap">…</span>');
        nums.push('<button data-act="page" data-k="' + key + '" data-p="' + i + '" class="' + (i === f.p ? 'on' : '') + '"' + (i === f.p ? ' aria-current="page"' : '') + ' aria-label="หน้า ' + i + '">' + i + '</button>');
        last = i;
      }
    }
    return '<nav class="pager" data-k="' + key + '" aria-label="เลือกหน้า">' + info + '<div class="pg-btns"><button data-act="page" data-k="' + key + '" data-p="' + (f.p - 1) + '"' + (f.p === 1 ? ' disabled' : '') + '>' + ic('left', 14) + ' ก่อนหน้า</button>' + nums.join('') + '<button data-act="page" data-k="' + key + '" data-p="' + (f.p + 1) + '"' + (f.p === f.pages ? ' disabled' : '') + '>ถัดไป ' + ic('chev', 14) + '</button></div></nav>';
  }
  function pagerScroll(key) {
    var pg = document.querySelector('.pager[data-k="' + key + '"]'); if (!pg) return;
    var list = pg.previousElementSibling || pg.parentNode, top = list.getBoundingClientRect().top;
    if (top < 70) window.scrollTo({ top: window.pageYOffset + top - 90, behavior: motionOff() ? 'auto' : 'smooth' });
  }

  /* ---------- วงแหวนโหลด modal toast ---------- */
  function openModal(title, body, foot, wide) {
    $('modal-root').innerHTML = '<div class="ov" data-act="ov"><div class="modal ' + (wide ? 'wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="modal-h"><h3>' + title + '</h3><button class="btn icon sm" data-act="close-modal" aria-label="ปิด">' + ic('x', 18) + '</button></div><div class="modal-b">' + body + '</div>' + (foot ? '<div class="modal-f">' + foot + '</div>' : '') + '</div></div>';
    var f = $('modal-root').querySelector('input:not([type=hidden]),textarea,select'); if (f) f.focus();
  }
  function closeModal() { $('modal-root').innerHTML = ''; }
  function confirmBox(msg, yesText, fn, danger) {
    S.confirmFn = fn;
    openModal('ยืนยัน', '<p>' + msg + '</p>', '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn ' + (danger ? 'danger' : 'primary') + '" data-act="confirm-yes">' + yesText + '</button>');
  }
  function toast(msg) {
    var t = document.createElement('div'); t.textContent = msg; $('toast').appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3200);
  }
  function seal(cls) { var s = st(); return '<span class="seal ' + (cls || '') + '">' + (s.logo ? frImg(s.logo, s.logoPos, 'โลโก้ ' + s.school, false, 'contain') : esc(s.initials || 'บล')) + '</span>'; }
  function setFavicon() {
    var l = document.getElementById('fav'), s = D.settings || {};
    if (!s.logo) { if (l) l.parentNode.removeChild(l); return; }
    if (!l) { l = document.createElement('link'); l.id = 'fav'; l.rel = 'icon'; document.head.appendChild(l); }
    l.href = s.logo;
  }
  function fySelect(id) {
    var ys = D.years.slice().sort(function (a, b) { return b.fy - a.fy; });
    if (!ys.length) return '';
    return '<label class="fy-pick" title="เปลี่ยนปีงบประมาณ"><span class="fy-dot"></span><select id="' + id + '" class="fy-sel" data-fy-sel="1" aria-label="เลือกปีงบประมาณ">' + ys.map(function (y) { return '<option value="' + y.fy + '"' + (y.fy === S.fy ? ' selected' : '') + '>ปีงบ ' + y.fy + '</option>'; }).join('') + '</select></label>';
  }
  function ph(h, icon, cap, cls, img, pos) {
    return '<div class="ph ' + (cls || '') + '" style="--h:' + h + '">' + (img ? frImg(img, pos, cap || '') : ic(icon || 'image', 30)) + (cap ? '<span class="cap">' + esc(cap) + '</span>' : '') + '</div>';
  }
  function chk(id, on, label) { return '<label class="row small" style="gap:8px"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> ' + label + '</label>'; }
  function profileScore() {
    var s = D.settings || {}, items = [
      ['ภาพปก', !!s.cover, 'admin-profile'], ['รูปครู', !!s.avatar, 'admin-profile'],
      ['ข้อมูลส่วนตัวครบ', (s.profileFields || []).length && !(s.profileFields || []).some(function (f) { return /\[/.test(f[1]) || !f[1]; }), 'admin-profile'],
      ['ปรัชญาการสอน', !!s.philosophy, 'admin-profile'], ['ความเชี่ยวชาญ', (s.skills || []).length > 0, 'admin-profile'],
      ['ประวัติการศึกษา', D.education.length > 0, 'admin-profile'], ['โลโก้สถานศึกษาครบ', D.education.length > 0 && D.education.every(function (e) { return !!e.logoUrl; }), 'admin-profile'],
      ['ประวัติการทำงาน', D.career.length > 0, 'admin-profile'], ['โลโก้โรงเรียน', !!s.logo, 'admin-settings']
    ];
    var ok = items.filter(function (x) { return x[1]; }).length;
    return { pct: Math.round(ok / items.length * 100), items: items };
  }
