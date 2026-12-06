/* ===== DATA ===== */
const PROGRAMS=[{code:'ESM',name:'Bachelor of Science in Energy Systems and Management',campus:'USTP Jasaan',students:0},{code:'IT',name:'Bachelor of Science in Information Technology',campus:'USTP Jasaan',students:0},{code:'MET',name:'Bachelor of Science in Manufacturing Engineering Technology',campus:'USTP Jasaan',students:0},{code:'NAME',name:'Bachelor of Science in Naval Architecture and Marine Engineering',campus:'USTP Jasaan',students:0},{code:'TCM',name:'Bachelor of Science in Technology Communication Management',campus:'USTP Jasaan',students:0}];
const facultyDepartmentLabel=program=>program?program.name:'Not assigned';
const user={name:'Student',id:'',program:'',dept:'USTP Jasaan Campus'};
const uni=[];
const prog=[];
const myProgramCode=()=>PROGRAMS.find(program=>program.name==user.program)?.code;
const myProgramAnnouncements=()=>prog.filter(announcement=>announcement.cat==myProgramCode());
const events=[];
const eventAttendance=[];
let attendanceExpected=0;
let eventImageData='';
const react={};      // {itemId:{Like:true,...}}
const interest={};
let evTab='uni',eventDateFilter='all',route='login',openId=null;
let loginInProgress=false;
let pageSearch='';
let studentAccountTab='add';
const q={uni:'',prog:'',unic:'',progc:''};
const navs={student:[['home','Home','home'],['university','University','uni'],['program','My Program','prog'],['events','Events','events'],['history','Attendance History','history']],admin:[['adminhome','Dashboard','home'],['adminann','Announcements','uni'],['adminevents','Events','events']],superadmin:[['sahome','Dashboard','home'],['sausers','Users & Roles','prog'],['saann','All Announcements','uni'],['saevents','All Events','events']]};
let role='student';
const people={student:{name:'Student',id:''},admin:{name:'Faculty',id:''},superadmin:{name:'Super Admin',id:'SA-001'},orgofficer:{name:'Org Officer',id:'ORG-001'},usg:{name:'USG Officer',id:'USG-001'},osa:{name:'OSA Staff',id:'OSA-001'}};
let activeFaculty=null;
let activeStaffAccount=null;
const users=[];
const studentAccounts=[];
let activeStudent=null;
const P={home:'M3 11l9-8 9 8M5 10v10h14V10',uni:'M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6',prog:'M3 5h18v14H3zM3 9h18',events:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',history:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2',help:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',out:'M9 4H4v16h5M16 8l4 4-4 4M20 12H9',bell:'M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',scan:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12h8',check:'M5 12l5 5 9-10',x:'M6 6l12 12M18 6L6 18',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',book:'M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z',chart:'M5 20v-8M12 20V5M19 20v-5',gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',plus:'M12 5v14M5 12h14',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',down:'M12 4v12M6 11l6 6 6-6M5 21h14',left:'M19 12H5M11 6l-6 6 6 6',upload:'M12 16V4M6 10l6-6 6 6M5 20h14',refresh:'M20 12a8 8 0 1 1-3-6.2M20 4v5h-5',camera:'M3 8h4l2-3h6l2 3h4v12H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4'};
const ic=n=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-4px;flex:none">${'<path d="'+P[n]+'"/>'}</svg>`;
const $=s=>document.querySelector(s);
P.sun='M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.95 16.95l1.41 1.41M18.36 5.64l-1.41 1.42M7.05 16.95l-1.41 1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z';
P.moon='M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5z';
const themeStorageKey='campus-link-theme';
let darkMode=false;
try{darkMode=localStorage.getItem(themeStorageKey)==='dark'}catch(error){console.warn('Could not restore the theme preference.',error)}
document.documentElement.dataset.theme=darkMode?'dark':'light';
function toggleTheme(){
 darkMode=!darkMode;
 document.documentElement.dataset.theme=darkMode?'dark':'light';
 try{localStorage.setItem(themeStorageKey,darkMode?'dark':'light')}catch(error){console.error('Could not save the theme preference.',error)}
 const button=$('#themeToggle');
 if(button){
  const label=`Switch to ${darkMode?'light':'dark'} mode`;
  button.setAttribute('aria-label',label);button.title=label;button.innerHTML=ic(darkMode?'sun':'moon');
 }
}
function notificationItems(){
 const items=[],add=(title,detail,icon,destination)=>items.push({title,detail,icon,destination});
 if(role==='student'){
  uni.slice(0,2).forEach(item=>add('University announcement',`${item.title} • ${item.date}`,'bell','university'));
  myProgramAnnouncements().slice(0,2).forEach(item=>add('Program announcement',`${item.title} • ${item.date}`,'bell','program'));
  upcomingEvents(events.filter(event=>event.status!=='Attended')).slice(0,2).forEach(event=>add('Upcoming campus event',`${event.title} • ${event.m} ${event.d}`,'events','events'));
 }else if(role==='osa'){
  requests.filter(request=>request.st==='Pending').slice(0,6).forEach(request=>add(`${request.type} request awaiting review`,`${request.t} • ${request.by}`,'check',request.type==='Event'?'osa-ev':'osa-ann'));
 }else if(isOff()){
  requests.filter(request=>request.dept===myd()).slice(0,6).forEach(request=>{
   const state=request.st==='Pending'?'Awaiting OSA review':`Request ${String(request.st).toLowerCase()}`;
   add(state,`${request.type}: ${request.t}`,'check','o-requests');
  });
 }else if(role==='superadmin'){
  logs.slice(0,5).forEach(log=>add(log[2],`${log[1]} • ${log[0]}`,'history','sa-logs'));
 }else if(role==='admin'){
  annA.slice(0,3).forEach(item=>add('New campus announcement',`${item.t} • ${item.dt}`,'bell','a-ann'));
  upcomingEvents(events).slice(0,3).forEach(event=>add('Upcoming campus event',`${event.title} • ${event.m} ${event.d}`,'events','a-events'));
 }
 return items.slice(0,6);
}
function headerUserActions(name,id){
 const items=notificationItems(),themeLabel=`Switch to ${darkMode?'light':'dark'} mode`;
 return `<div class="header-user-actions"><button type="button" class="theme-toggle" id="themeToggle" title="${themeLabel}" aria-label="${themeLabel}" onclick="toggleTheme()">${ic(darkMode?'sun':'moon')}</button><div class="notification-menu"><button type="button" class="notification-control" id="notificationToggle" aria-label="Notifications" aria-haspopup="true" aria-expanded="false" onclick="toggleNotifications(event)">${ic('bell')}${items.length?`<span class="notification-count" aria-hidden="true">${items.length>9?'9+':items.length}</span>`:''}</button><div class="notification-panel" id="notificationPanel" role="region" aria-label="Notifications" hidden><div class="notification-panel-heading"><div><h2>Notifications</h2><p>${items.length?`${items.length} recent update${items.length===1?'':'s'} for your workspace`:'You are all caught up.'}</p></div><button type="button" class="notification-dismiss" aria-label="Close notifications" onclick="toggleNotifications(event)">${ic('x')}</button></div>${items.length?`<div class="notification-list">${items.map(item=>`<button type="button" class="notification-item" onclick="go('${item.destination}')"><span class="notification-item-icon">${ic(item.icon)}</span><span class="notification-item-copy"><b>${esc(item.title)}</b><small>${esc(item.detail)}</small></span><span class="notification-item-arrow" aria-hidden="true">›</span></button>`).join('')}</div>`:`<div class="notification-empty">${ic('bell')}<b>Nothing new right now</b><span>Announcements, requests, and events will appear here.</span></div>`}</div></div><div class="user"><div class="user-info"><b class="user-name">${esc(name)}</b><small class="user-meta">${esc(id)}</small></div><div class="user-avatar" aria-hidden="true">${avatarInitials(name)}</div></div></div>`;
}
function toggleNotifications(event){
 event.stopPropagation();
 const panel=$('#notificationPanel'),button=$('#notificationToggle');
 if(!panel||!button)return;
 panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));
}
document.addEventListener('click',event=>{
 if(event.target.closest('.notification-menu'))return;
 const panel=$('#notificationPanel'),button=$('#notificationToggle');
 if(panel&&button){panel.hidden=true;button.setAttribute('aria-expanded','false')}
});
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return;
 const panel=$('#notificationPanel'),button=$('#notificationToggle');
 if(panel&&button){panel.hidden=true;button.setAttribute('aria-expanded','false')}
});
const toBase64=bytes=>btoa(String.fromCharCode(...bytes));
async function passwordHash(password,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:120000,hash:'SHA-256'},key,256);return toBase64(new Uint8Array(bits))}
async function createPasswordRecord(password){const salt=crypto.getRandomValues(new Uint8Array(16));return{salt:toBase64(salt),passwordHash:await passwordHash(password,salt)}}
async function verifyPassword(password,account){const salt=Uint8Array.from(atob(account.salt),c=>c.charCodeAt(0));return await passwordHash(password,salt)===account.passwordHash}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const avatarInitials=name=>String(name||'').trim().split(/\s+/).slice(0,2).map(part=>part[0]||'').join('').toUpperCase()||'U';
const productBrand=context=>`<div class="product-brand"><span class="product-brand__mark" aria-hidden="true">${ic('uni')}</span><span class="product-brand__copy"><b class="product-brand__title">CAMPUS <span>LINK</span></b><small class="product-brand__context">${esc(context)}</small></span></div>`;

function shell(route,body){
 const currentPerson=role=='student'&&activeStudent?activeStudent:people[role];
 const currentPage=route=='help'?'Help & Support':navs[role].find(item=>item[0]==route)?.[1]||'Campus Portal';
 return `<div class="shell"><aside><div class="brand"><div class="logo"></div>CAMPUS LINK</div>
 ${navs[role].map(n=>`<a href="javascript:void 0" onclick="go('${n[0]}')" class="${n[0]==route?'on':''}"><span>${ic(n[2])}</span>${n[1]}</a>`).join('')}
 <div class="sp"></div><a href="javascript:void 0" onclick="go('help')"><span>${ic('help')}</span>Help &amp; support</a><a href="javascript:void 0" onclick="go('login')"><span>${ic('out')}</span>Log out</a></aside>
 <div><header>${productBrand(`USTP JASAAN • ${currentPage}`)}<div class="header-right">${headerSearch()}${headerUserActions(currentPerson.name,currentPerson.id)}</div></header>
 <main>${body}</main></div></div>`;
}
const base=()=>0;
function pill(id,label,icon){const on=react[id]&&react[id][label];return `<button class="pill ${on?'on':''} ${label=='Star'&&on?'fav':''}" onclick="toggle(${id},'${label}')">${icon} ${label} <b>${base(id,label)+(on?1:0)}</b></button>`}
function interestBtns(id){if(role!='student')return '';const v=interest[id];return `<button class="pill ${v=='Interested'?'on':''}" onclick="setInt(${id},'Interested')">${ic('check')} Interested</button><button class="pill ${v=='Not interested'?'on':''}" onclick="setInt(${id},'Not interested')">${ic('x')} Not interested</button>`}
function ann(a,rx,showInt){return `<article class="item ann"><div class="ann__content"><div class="meta ann__meta"><span class="tag">${esc(a.cat)}</span><time>${esc(a.date)}</time></div><h3 class="ann__title">${esc(a.title)}</h3><p class="ann__description">${esc(a.desc)}</p>${showInt?`<div class="acts ann__actions">${interestBtns(a.id)}</div>`:''}</div><button type="button" class="ann__open" aria-label="Read announcement: ${esc(a.title)}" onclick="openAnn(${a.id})"><span aria-hidden="true">›</span></button></article>`}
const RX=[['Like',''],['Love',''],['Haha','']];
function headerSearch(){return `<label class="header-search">${ic('search')}<input id="pageSearch" type="search" aria-label="Search this page" placeholder="Search" value="${esc(pageSearch)}" oninput="pageSearch=this.value;applyPageSearch()"></label>`}
function eventDateInfo(event,now=new Date()){
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(event.date||''));
 if(!match)return null;
 const year=Number(match[1]),month=Number(match[2]),day=Number(match[3]);
 const dateStart=new Date(year,month-1,day);
 if(dateStart.getFullYear()!=year||dateStart.getMonth()!=month-1||dateStart.getDate()!=day)return null;
 const timeMatch=/^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(String(event.time24||event.time||'').trim());
 const eventDate=new Date(year,month-1,day,timeMatch?Number(timeMatch[1]):23,timeMatch?Number(timeMatch[2]):59,timeMatch?Number(timeMatch[3]||0):59,999);
 const days=Math.round((Date.UTC(year,month-1,day)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000);
 return {days,phase:eventDate.getTime()<now.getTime()?'Completed':days===0?'Today':'Upcoming'};
}
function eventPhase(event){return eventDateInfo(event)?.phase||'Date unavailable'}
function eventPhaseBadge(event){const phase=eventPhase(event);return bd(phase,phase=='Completed'?'dk':phase=='Today'?'go':'ok')}
function isEventNew(event){return !!event.isNew&&eventPhase(event)!='Completed'}
function upcomingEvents(source=events){return source.filter(event=>['Today','Upcoming'].includes(eventPhase(event)))}
function nextUpcomingEvent(){return upcomingEvents()[0]||null}
function scopedEventList(scope){return filteredEvents(events.filter(event=>event.scope==scope))}
function filteredEvents(source,filter=eventDateFilter,now=new Date()){
 if(filter=='completed')return source.filter(event=>eventDateInfo(event,now)?.phase=='Completed');
 if(filter=='upcoming30')return source.filter(event=>{const info=eventDateInfo(event,now);return info&&info.days>=0&&info.days<=30&&info.phase!='Completed'});
 if(filter=='thisWeek'){const daysRemaining=6-now.getDay();return source.filter(event=>{const info=eventDateInfo(event,now);return info&&info.days>=0&&info.days<=daysRemaining&&info.phase!='Completed'})}
 return source;
}
function evCard(e,mini){const program=e.programCode?PROGRAMS.find(item=>item.code===e.programCode):null,attendanceStatus=['Attended','Registered'].includes(e.status);return `<div class="item event-card ${isEventNew(e)?'event-new':''}" data-searchable style="border-left:1px solid var(--line)">${e.image?`<img class="event-image" src="${esc(e.image)}" alt="${esc(e.title)} poster">`:''}<div class="ev"><div class="date"><small>${esc(e.m)}</small><span>${esc(e.d)}</span></div><div><div class="event-badges">${isEventNew(e)?bd('New','go'):''}${eventPhaseBadge(e)}</div><h3>${esc(e.title)}</h3><p>${esc(e.m)} ${esc(e.d)} • ${esc(e.time)} • ${esc(e.place)}</p><small style="color:var(--mut)">Organized by ${esc(e.org)}${program?` • ${esc(program.name)}`:''}</small></div></div><div class="evr">${attendanceStatus?`<span class="st ${e.status=='Registered'?'reg':''}">${esc(e.status)}</span>`:''}<div class="b">${interestBtns(e.id)}</div><button class="oln" onclick="alert('Event details: ${e.title.replace(/'/g,"")}')">View details</button></div></div>`}

const views={
login:()=>`<div class="login"><div class="l"><div class="brand"><div class="logo">${ic('uni')}</div><div><b style="font-size:20px">CAMPUS LINK</b><br><small>USTP JASAAN • STUDENT INFORMATION SYSTEM</small></div></div>
 <div class="login-copy"><span class="login-kicker">WELCOME TO USTP JASAAN</span><h1>Your campus, all in <span>one place.</span></h1><p>Stay informed, discover events, and record attendance with Campus Link.</p><div class="login-highlights" aria-label="Campus Link features"><div class="login-highlight">${ic('bell')}<span>Announcements</span></div><div class="login-highlight">${ic('events')}<span>Campus events</span></div><div class="login-highlight">${ic('history')}<span>Attendance</span></div></div></div><small>USTP Jasaan • Student Services</small></div>
 <div class="r"><div class="card lbox"><span class="login-form-kicker">CAMPUS LINK ACCESS</span><h2>Sign in</h2><p class="sub" style="margin-bottom:0">Use your university account to continue.</p>
 <label>University ID</label><input id="u" autocomplete="username" placeholder="Enter your ID or username"><label>Password</label><input id="p" type="password" autocomplete="current-password" placeholder="Enter your password">
 <button class="btn" id="signInButton" type="button" style="width:100%;margin:18px 0 14px" onclick="login()">Sign in</button><div class="fp" style="text-align:center;font-weight:500">Contact your campus administrator if you need a password reset.</div><p style="color:var(--mut);font-size:12px;text-align:center;margin-top:14px">Demo staff usernames: <b>faculty</b>, <b>superadmin</b>, <b>org</b>, <b>usg</b>, <b>osa</b>. Faculty members sign in with their assigned email and temporary password. Students sign in with their student ID.</p></div></div></div>`,
home:()=>shell('home',`<div class="row"><div><h1 class="t">Welcome back, ${user.name.split(' ')[0]}</h1><p class="sub">Here’s what’s happening around campus and your program.</p></div><button class="btn gold" onclick="openStudentQr()">${ic('qr')} My Attendance QR</button></div>
 <div class="quick"><a href="javascript:void 0" onclick="go('university')">University announcements <span>›</span></a><a href="javascript:void 0" onclick="go('program')">My program <span>›</span></a><a href="javascript:void 0" onclick="go('events')">Browse events <span>›</span></a><a href="javascript:void 0" onclick="go('history')">Attendance history <span>›</span></a></div>
 <div class="two"><div><h2 class="s">University Announcements</h2>${uni.length?ann(uni[0],RX,false):'<div class="empty">No university announcements yet.</div>'}</div><div><h2 class="s">My Program Announcements</h2>${myProgramAnnouncements().length?ann(myProgramAnnouncements()[0],RX,true):'<div class="empty">No program announcements yet.</div>'}</div></div>
 <div class="row"><h2 class="s">Upcoming Events</h2><a class="campus-text-link" href="javascript:void 0" onclick="go('events')">View all events →</a></div>${nextUpcomingEvent()?evCard(nextUpcomingEvent(),true):'<div class="empty">No upcoming events yet.</div>'}`),
university:()=>shell('university',`<h1 class="t">University Announcements</h1><p class="sub">News, updates, and important notices for the whole university.</p>
 <div class="tools"><input id="s" placeholder="Search announcements…" value="${esc(q.uni)}" oninput="q.uni=this.value;list()"><select id="c" onchange="q.unic=this.value;list()">${cats(uni,q.unic)}</select></div>
 <div id="list"></div>`),
program:()=>shell('program',`<h1 class="t">My Program Announcements</h1><p class="sub">Updates selected for your academic program.</p>
 <div class="prog"><div><small>Your selected program</small><h3>${user.program}</h3><span style="color:var(--mut)">${user.dept}</span></div><b>Manage program</b></div>
 <div class="tools"><input id="s" placeholder="Search announcements…" value="${esc(q.prog)}" oninput="q.prog=this.value;list()"><select id="c" onchange="q.progc=this.value;list()">${cats(prog,q.progc)}</select></div><div id="list"></div>`),
events:()=>shell('events',`<h1 class="t">Events</h1><p class="sub">Browse published events and check whether they are upcoming, happening today, or completed.</p>
 <div class="row"><div class="tabs"><button class="${evTab=='uni'?'on':''}" onclick="evTab='uni';render()">University Events</button><button class="${evTab=='prog'?'on':''}" onclick="evTab='prog';render()">My Program Events</button></div><div class="event-date-filter-control"><label for="eventDateFilter">Date range</label><div class="event-date-filter-wrap"><select class="event-date-filter" id="eventDateFilter" aria-label="Filter events by date" onchange="eventDateFilter=this.value;render()"><option value="all" ${eventDateFilter=='all'?'selected':''}>All events</option><option value="upcoming30" ${eventDateFilter=='upcoming30'?'selected':''}>Upcoming 30 days</option><option value="thisWeek" ${eventDateFilter=='thisWeek'?'selected':''}>This week</option><option value="completed" ${eventDateFilter=='completed'?'selected':''}>Completed</option></select></div></div></div>
 <p class="sub">At an event, show your personal Attendance QR to an ORG or USG officer to record your attendance.</p>
 <div class="row"><h2 class="s">${eventDateFilter=='completed'?'Completed events':eventDateFilter=='all'?'All events':'Upcoming events'}</h2><span style="color:var(--mut)">${scopedEventList(evTab).length} events</span></div>${scopedEventList(evTab).map(e=>evCard(e)).join('')||'<div class="empty">No events match this date filter.</div>'}`),
history:()=>shell('history',`<h1 class="t">Attendance History</h1><p class="sub">Your saved event check-ins.</p><div class="card cp">${eventAttendance.length?tb(['Event','Date','Attendance','Time'],eventAttendance.map(record=>[esc(record.eventTitle),esc(record.eventDate),bd(record.status,'ok'),esc(record.time)])):'<div class="empty">No attendance records yet.</div>'}</div>`),
help:()=>helpPage()
};
views['change-password']=()=>`<div class="login"><div class="l"><div class="brand"><div class="logo"></div><div><b style="font-size:20px">CAMPUS LINK</b><br><small>USTP JASAAN • STUDENT INFORMATION SYSTEM</small></div></div><div><h1>Create a new password</h1><p>Your temporary password has been used. Set a new password to continue.</p></div><small>USTP Jasaan • Student Services</small></div><div class="r"><div class="card lbox"><h2>Set your password</h2><p class="sub" style="margin-bottom:0">Use at least 8 characters.</p><label>New password</label><input id="newp" type="password" autocomplete="new-password" minlength="8"><label>Confirm new password</label><input id="confirmNewp" type="password" autocomplete="new-password" minlength="8"><button class="btn" style="width:100%;margin:18px 0 0" onclick="finishPasswordChange()">Save new password</button></div></div></div>`;


const tb=(h,r)=>`<table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const sc=s=>`<div class="card sc"><small>${s[0]}</small><h3>${s[1]}</h3><p>${s[2]}</p></div>`;
const bd=(t,c)=>`<span class="bd ${c||''}">${t}</span>`;
const pg=()=>`<div class="pg"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>›</span></div>`;
const bt=(t,i,g,p)=>`<button class="bt ${p?'p':''}" onclick="${g}">${i?ic(i):''}${t}</button>`;
const sel=(id,o,selected)=>`<select id="${id}" ${id=='sy'||id=='ssec'||id=='sp'?'onchange="sum()"':''}>${o.map(x=>`<option ${selected!==undefined&&x==selected?'selected':''}>${x}</option>`).join('')}</select>`;
const anav=[['a-dash','Dashboard','home'],['a-ann','Announcements','bell'],['a-events','Events','events'],['a-programs','Create Announcement','plus'],['help','Help & support','help']];
function ashell(r,title,body){
 const on=r=='a-ledger'?'a-att':r,person=who();
 return `<div class="ash"><div class="as"><div class="brand"><div class="logo"></div><div><b>CAMPUS LINK</b><small>${sub()}</small></div></div>${navFor().map(n=>`<a href="javascript:void 0" onclick="go('${n[0]}')" class="${n[0]==on?'on':''}">${ic(n[2])}${n[1]}</a>`).join('')}<div class="ver">System Version 2.4.0<br>© 2026 University IT</div><a href="javascript:void 0" onclick="go('login')" style="margin-top:auto">${ic('out')}Log out</a></div><div><div class="ah">${productBrand(`USTP JASAAN • ${title}`)}<div class="header-right">${headerSearch()}${headerUserActions(person[0],person[1])}</div></div><div class="am">${body}</div></div></div>`;
}
const pc={IT:'#14307A',NAME:'#F2B705',TCM:'#1E7F5C',ESM:'#5B3FB0',MET:'#1B7F9E'};
const pbd=p=>`<span class="bd" style="background:${pc[p]||'#14307A'};color:${p=='NAME'?'#0E2259':'#fff'};border-radius:20px;padding:4px 14px">${p}</span>`;
const progA=[];
const annA=[];
const scans=[];
const attendanceFilters={program:'',section:'',date:''};
const attendanceRosterCounts=[];
const studs=[];
const filt=(l,id,o)=>`<div class="fl" style="flex:1"><label style="margin-top:0">${l}</label>${sel(id,o)}</div>`;
views['a-dash']=()=>ashell('a-dash','Dashboard Overview',`<h1 class="t">Welcome, Faculty</h1><p class="sub">Here is the current state of university events and announcements.</p>
<div class="g4">${[['Total students',studentAccounts.length,'Registered across programs'],['Active events',upcomingEvents(events).length,'Upcoming campus events'],['Announcements',annA.length,'Published across programs'],['Programs',PROGRAMS.length,'Active academic programs']].map(sc).join('')}</div>
<div class="g2"><div class="card cp"><div class="row"><h3>New &amp; Upcoming Events</h3><b style="text-decoration:underline;cursor:pointer" onclick="go('a-events')">View all</b></div>${upcomingEvents(events).slice(0,3).map(e=>`<div class="item event-card" data-searchable>${e.image?`<img class="event-image" src="${esc(e.image)}" alt="${esc(e.title)} poster">`:''}<div><div class="event-badges">${isEventNew(e)?bd('New','go'):''}${eventPhaseBadge(e)}</div><h3>${esc(e.title)}</h3><p>${esc(e.m)} ${esc(e.d)} • ${esc(e.time)} • ${esc(e.place)}</p></div></div>`).join('')||'<div class="empty">No upcoming events have been added yet.</div>'}</div>
<div class="card cp"><div class="row"><h3>Recent Announcements</h3><b style="text-decoration:underline;cursor:pointer" onclick="go('a-ann')">All Posts</b></div>${annA.slice(0,3).map(a=>`<article class="announcement-preview" data-searchable><div class="announcement-preview__meta"><span class="announcement-preview__audience">${esc(a.sc)}</span><time class="announcement-preview__date">${esc(a.dt)}</time></div><h4 class="announcement-preview__title">${esc(a.t)}</h4><p class="announcement-preview__description">${esc(a.d)}</p></article>`).join('')||'<div class="empty">No announcements have been published yet.</div>'}</div></div>
<div class="card cp"><h3>Quick Faculty Actions</h3><div class="acts" style="margin:0">${bt('Post Announcement','bell',"go('a-programs')")}${bt('View Events','events',"go('a-events')")}</div></div>`);
views['a-ann']=()=>ashell('a-ann','Announcements',`<div class="card cp"><div class="row"><div><h1 class="t" style="font-size:24px">All Announcements</h1><p class="sub" style="margin-bottom:0">View university and program announcements for your campus.</p></div>${bt('Create Announcement','plus',"go('a-programs')",1)}</div><div style="margin-top:16px">${annA.map(a=>a).filter(a=>vis(a.dept)).map(a=>`<div class="ai"><div class="th" style="background:${a.c}">${esc(a.th)}</div><div style="flex:1"><b style="font-size:16px">${esc(a.t)}</b> ${bd('Published','ok')}<p style="color:var(--mut);margin:6px 0">${esc(a.d)}</p><small style="color:var(--mut)">${esc(a.dt)} • ${esc(a.by)}</small></div><span class="tag">${esc(a.sc)}</span>${role=='superadmin'?`<button class="ib r" onclick="removeAnnouncement(${a.id})">${ic('trash')}</button>`:''}</div>`).join('')||'<div class="empty">No announcements have been published yet.</div>'}</div></div>`);
views['a-events']=()=>ashell('a-events','Events',`<div class="row"><div><h1 class="t">Events</h1><p class="sub">Browse published university and program events.</p></div>${isOff()?bt('Request an Event','plus',"go('o-event-request')",1):''}</div>
<div class="card cp event-published-list"><div class="row"><h2 class="s">Published Events</h2><span style="color:var(--mut)">${events.length} events</span></div>${events.map(e=>evCard(e)).join('')||'<div class="empty">No published events yet. Events appear here after OSA approval.</div>'}</div>`);
views['o-event-request']=()=>isOff()?ashell('o-event-request','Request an Event',`<div class="row"><div><h1 class="t">Request an Event</h1><p class="sub">Submit an event to OSA for review before it is published.</p></div>${bt('Back to Events','events',"go('a-events')")}</div>
<div class="card cp fl" style="max-width:760px"><label style="margin-top:0">Event title *</label><input id="et" placeholder="e.g. Annual Department Assembly 2026"><label>Description *</label><textarea id="edesc" placeholder="Provide a detailed description of the event agenda and scanning requirements..."></textarea>
<div class="f2"><div><label>Date *</label><input id="ed" type="date"></div><div><label>Time *</label><input id="etm" type="time" value="${new Date().toTimeString().slice(0,5)}"></div><div><label>Location *</label><input id="el" placeholder="USTP Jasaan Campus"></div><div><label>Event category *</label>${sel('ecat',['Academic','Athletic','Social','Community'])}</div></div>
<label>Event poster (optional)</label><input id="eventPoster" type="file" accept="image/*" onchange="loadEventImage(this)"><small style="color:var(--mut)">Add an image to feature with your event (maximum 5 MB).</small><img id="eventImagePreview" class="event-image-preview" alt="Event poster preview" style="display:none">
<fieldset class="event-scope-field"><legend>Event scope</legend><div class="event-scope-options"><label class="event-scope-option"><input type="radio" name="sc" value="uni" checked onchange="toggleEventProgram()"> <span>University-wide</span></label><label class="event-scope-option"><input type="radio" name="sc" value="prog" onchange="toggleEventProgram()"> <span>Program-specific</span></label></div></fieldset>
<div id="eventProgramField" style="display:none"><label>Program *</label><select id="ep"><option value="">Select Program</option>${PROGRAMS.map(program=>`<option value="${program.code}">${esc(program.name)}</option>`).join('')}</select></div>
<div class="row" style="margin-top:16px"><div><b style="font-size:12px;text-transform:uppercase">Require digital scan for attendance</b><br><small style="color:var(--mut)">System will automatically compile scans from scanners.</small></div><span class="tg"></span></div>
<div class="row" style="justify-content:flex-end;border-top:1px solid var(--line);margin-top:18px;padding-top:18px">${bt('Cancel','',"go('a-events')")}${bt('Submit for Approval','',"pubEvent()",1)}</div></div>`):views['a-events']();
views['a-att']=()=>{
 const availableEvents=attendanceEvents(),selected=Number($('#scanEvent')?.value)||availableEvents[0]?.id;
 const event=availableEvents.find(item=>item.id==selected),eventRows=scans.filter(record=>record[6]==selected);
 const eventProgram=event?.scope=='prog'?event.programCode:'';
 const availableCounts=attendanceRosterCounts.filter(item=>
  (!isOff()||item.campus==myd())&&
  (!eventProgram||item.programCode==eventProgram)&&
  (!attendanceFilters.program||item.programCode==attendanceFilters.program)
 );
 const eligibleCounts=availableCounts.filter(item=>!attendanceFilters.section||item.section==attendanceFilters.section);
 const eligibleStudents=eligibleCounts.reduce((total,item)=>total+item.count,0);
 const scopedRows=eventRows.filter(record=>
  (!attendanceFilters.program||record[1]==attendanceFilters.program)&&
  (!attendanceFilters.section||record[2]==attendanceFilters.section)
 );
 const rows=scopedRows.filter(record=>!attendanceFilters.date||record[7]?.slice(0,10)==attendanceFilters.date);
 const sectionOptions=[...new Set(availableCounts.map(item=>item.section).filter(Boolean))].sort();
 const stats=attStats(rows,event,eligibleStudents,Math.max(0,eligibleStudents-scopedRows.length));
 return ashell('a-att','Attendance',`<div class="gh attendance-layout">
<div class="card cp attendance-card">
 <h3>Scan Student QR</h3>
 <p class="attendance-description">Choose one of your approved events, then scan the student’s personal Attendance QR to record attendance.</p>
 <div class="attendance-event-field"><label for="scanEvent">Event</label><select id="scanEvent" onchange="render()" ${availableEvents.length?'':'disabled'}>${availableEvents.length?availableEvents.map(e=>`<option value="${e.id}" ${e.id==selected?'selected':''}>${esc(e.title)}</option>`).join(''):'<option value="">No approved events yet</option>'}</select></div>
 <div class="attendance-actions">
  <button class="bt p" onclick="startQrScanner()" ${availableEvents.length?'':'disabled'}>${ic('camera')}Scan Student QR</button>
  <video id="qrVideo" playsinline style="display:none"></video>
  <p id="qrScanStatus" class="qr-scan-status" aria-live="polite" style="display:none"></p>
  <button id="stopEventQrScanner" class="bt" style="display:none" onclick="stopQrScanner()">Stop Scanning</button>
 </div>
</div>
<div class="card cp attendance-filter-card"><h3>Attendance Filters</h3><div class="attendance-filter-grid">
 <div class="fl"><label for="fp" style="margin-top:0">Program</label><select id="fp" onchange="attendanceFilters.program=this.value;attendanceFilters.section='';document.querySelector('#fs').value=''"><option value="">All Programs</option>${PROGRAMS.map(program=>`<option value="${esc(program.code)}" ${attendanceFilters.program==program.code?'selected':''}>${esc(program.code)}</option>`).join('')}</select></div>
 <div class="fl"><label for="fs" style="margin-top:0">Section</label><select id="fs" onchange="attendanceFilters.section=this.value"><option value="">All Sections</option>${sectionOptions.map(section=>`<option value="${esc(section)}" ${attendanceFilters.section==section?'selected':''}>${esc(section)}</option>`).join('')}</select></div>
 <div class="fl"><label for="attendanceDate" style="margin-top:0">Scan date (optional)</label><input id="attendanceDate" type="date" value="${esc(attendanceFilters.date)}" onchange="attendanceFilters.date=this.value"></div>
 ${bt('Refresh','refresh',"refreshAttendance()",1)}
</div></div></div>
<div class="g4" style="margin-top:0">${stats.map(sc).join('')}</div>
<div class="card cp"><div class="row"><h3>Students Who Scanned QR Code</h3><span style="color:var(--mut)">Showing ${rows.length} records</span></div>${rows.length?tb(['#','Student Name','Program','Section','Time In','Time Out','Status'],rows.map((r,i)=>[i+1,'<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),esc(r[3]),r[4],bd(r[5]?'Late':'On Time',r[5]?'late':'ok')])):`<div class="empty">${attendanceFilters.program||attendanceFilters.section||attendanceFilters.date?'No attendance records match these filters.':'No student attendance records for this event yet.'}</div>`}<div class="row" style="justify-content:flex-end;margin-top:16px">${bt('View attendance ledger','history',"go('a-ledger')")}${rows.length?pg():''}</div></div>`)
};
function exportAttendanceReport(){
 const selected=Number(document.querySelector('#ledgerEvent')?.value)||0;
 const rows=eventAttendance.filter(record=>!selected||record.eventId==selected);
 const headers=['Event','Date','Student Name','Student ID','Program','Date/Time Scanned','Status'];
 const csvCell=value=>{
  const text=String(value??'');
  const safeText=/^[\t\r\n ]*[=+\-@]/.test(text)?`'${text}`:text;
  return `"${safeText.replace(/"/g,'""')}"`;
 };
 const csv=[headers,...rows.map(record=>[
  record.eventTitle,record.eventDate,record.name,record.studentId,record.program,record.time,record.status
 ])].map(row=>row.map(csvCell).join(',')).join('\r\n');
 const selectedEvent=events.find(event=>Number(event.id)===selected);
 const eventSlug=selectedEvent?selectedEvent.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''):'all-events';
 const fileName=`attendance-${eventSlug||'event'}-${new Date().toISOString().slice(0,10)}.csv`;
 const blob=new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob);
 const link=document.createElement('a');
 link.href=url;
 link.download=fileName;
 document.body.append(link);
 link.click();
 link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),0);
 const exportButton=document.querySelector('button[onclick="exportAttendanceReport()"]');
 if(exportButton){
  const originalContent=exportButton.innerHTML;
  exportButton.disabled=true;
  exportButton.innerHTML=`${ic('check')}Report downloaded`;
  exportButton.setAttribute('aria-live','polite');
  setTimeout(()=>{
   if(!exportButton.isConnected)return;
   exportButton.innerHTML=originalContent;
   exportButton.disabled=false;
   exportButton.removeAttribute('aria-live');
  },2500);
 }
}
views['a-ledger']=()=>{const selected=Number(document.querySelector('#ledgerEvent')?.value)||0,rows=eventAttendance.filter(record=>!selected||record.eventId==selected),present=rows.filter(record=>record.role=='Student').length,expected=selected?attendanceExpected:0;return ashell('a-ledger','Attendance Ledger',`<div class="row"><div><h1 class="t">Attendance Records</h1><p class="sub">Review saved event attendance records.</p></div>${bt('Export Report','down',"exportAttendanceReport()",1)}</div>
<div class="ledger-filter-panel">
 <div class="ledger-filter-icon" aria-hidden="true">${ic('events')}</div>
 <div class="ledger-filter-copy"><strong>Filter attendance</strong><span>Select an event to narrow the records below.</span></div>
 <div class="ledger-filter-field"><label for="ledgerEvent">Event</label><div class="event-date-filter-wrap"><select class="event-date-filter" id="ledgerEvent" aria-label="Filter attendance by event" onchange="render()"><option value="0">All Events</option>${events.map(e=>`<option value="${e.id}" ${e.id==selected?'selected':''}>${esc(e.title)}</option>`).join('')}</select></div></div>
</div>
<div class="g4" style="margin-top:0">${[['Students expected',selected?expected:'--',''],['Present',present,''],['Absent',selected?Math.max(0,expected-present):'--',''],['Attendance rate',selected&&expected?Math.round(present/expected*100)+'%':'--','']].map(x=>`<div class="card sc"><small>${x[0]}</small><h3 style="margin-bottom:0">${x[1]}</h3></div>`).join('')}</div>
<div class="card cp">${rows.length?tb(['Event','Date','Student Name','Student ID','Program','Date/Time Scanned','Status'],rows.map(record=>[esc(record.eventTitle),esc(record.eventDate),'<b>'+esc(record.name)+'</b>',esc(record.studentId),esc(record.program),esc(record.time),bd(record.status,'ok')])):'<div class="empty">No student attendance records yet.</div>'}</div>`)};
function studentAccountForm(){return `<div style="display:flex;gap:14px;align-items:center;margin-bottom:20px"><button class="ib" onclick="go('sa-dash')">${ic('left')}</button><div><h1 class="t" style="font-size:24px">Add Student</h1><p class="sub" style="margin:0">Create a student account and assign a program, year, and section.</p></div></div>
<div style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:20px"><div class="card cp fl"><h3>Student Information</h3><div class="f2"><div><label style="margin-top:0">Student ID *</label><input id="sid" placeholder="e.g. 2026-00123" oninput="sum()"></div><div><label style="margin-top:0">Full name *</label><input id="sfn" placeholder="e.g. Juan Miguel Dela Cruz" oninput="sum()"></div><div><label>Email address *</label><input id="sem" placeholder="e.g. juan.delacruz@ustp.edu.ph" oninput="sum()"></div><div><label>Phone number *</label><input id="sphone" type="tel" placeholder="e.g. 09xx xxx xxxx"></div></div>
<h3 style="margin-top:24px">Academic Information</h3><div class="f2"><div><label style="margin-top:0">Course / Program *</label>${sel('sp',PROGRAMS.map(p=>p.name))}</div><div><label style="margin-top:0">Year level *</label>${sel('sy',['1st Year','2nd Year','3rd Year','4th Year'])}</div><div><label>Section *</label><select id="ssec" onchange="sum()"></select></div><div><label>Gender (optional)</label>${sel('sg',['Select Gender','Male','Female'])}</div></div>
<h3 style="margin-top:24px">Account Settings</h3><div class="f2"><div><label style="margin-top:0">Temporary password *</label><input id="stp" type="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters"></div><div><label style="margin-top:0">Account status *</label>${sel('sst',['Active','Inactive'])}</div><div class="row" style="padding-top:12px"><b>Generate QR Code</b><span class="tg"></span></div></div>
<div class="row" style="justify-content:flex-end;margin-top:20px">${bt('Cancel','',"go('sa-dash')")}${bt('Save Student','',"saveStud()",1)}</div></div>
<div class="card cp"><h3>Attendance QR</h3><p style="color:var(--mut);font-size:13px">A unique attendance QR is generated from the saved student account and shown to the student after sign-in.</p><div class="empty" style="text-align:center;margin:16px 0">Generated after saving</div><h3>Student Summary</h3><div class="info" style="line-height:2"><b id="sn">Not entered</b><br><span id="si">Not entered</span><hr style="border:0;border-top:1px solid var(--line)">Program: <b id="sp2">Not selected</b><br>Section: <b id="ss">Not selected</b><br>Year level: <b id="sy2">1st Year</b><br>Email: <b id="se">Not entered</b><br>Status: ${bd('Active','ok')}</div></div></div>`}
function studentAccountsList(){
 const rows=studentAccounts.map((student,index)=>[
  esc(student.id),
  `<b>${esc(student.name)}</b>`,
  esc(student.email||'—'),
  `<b>${esc(student.programCode||'—')}</b>${student.program?`<br><small>${esc(student.program)}</small>`:''}`,
  esc(student.year||'—'),
  esc(student.section||'—'),
  bd(student.active?'Active':'Inactive',student.active?'ok':'ol'),
  `<button class="bt" style="height:32px" onclick="openStudentDetails(${index})">View</button> <button class="bt" style="height:32px" onclick="editAccountContacts('student',${index})">Edit Contact</button> <button class="bt" style="height:32px" onclick="openStudentPasswordReset(${index})">Set Temporary Password</button>`
 ]);
 return `<div class="card cp"><div class="row"><div><h3>Students</h3><p class="sub" style="margin:0">Student contact and academic information from the database.</p></div><span style="color:var(--mut)">${studentAccounts.length} students</span></div>${rows.length?tb(['Student ID','Name','Email','Department / Program','Year','Section','Status',''],rows):'<div class="empty">No student accounts found.</div>'}</div>`;
}
function openStudentDetails(index){
 const student=studentAccounts[index];
 if(!student)return;
 const program=PROGRAMS.find(item=>item.code===student.programCode);
 const details=[
  ['Student ID',student.id],
  ['Full name',student.name],
  ['Email',student.email],
  ['Phone',student.phone||'—'],
  ['Department / program',student.program||'—'],
  ['Program code',student.programCode||'—'],
  ['Campus',program?.campus||'—'],
  ['Year level',student.year||'—'],
  ['Section',student.section||'—'],
  ['Gender',student.gender||'—'],
  ['Account status',student.active?'Active':'Inactive']
 ];
 $('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" onclick="event.stopPropagation()"><div class="row"><h2>Student Information</h2><button class="ib" onclick="closeM()">×</button></div>${tb(['Details','Information'],details.map(([label,value])=>[label,esc(value)]))}<div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="openStudentPasswordReset(${index})">Set Temporary Password</button><button class="btn" onclick="closeM()">Close</button></div></div></div>`;
}
function openStudentPasswordReset(index){
 const student=studentAccounts[index];
 if(role!='superadmin'||!student)return;
 $('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" onclick="event.stopPropagation()"><h2>Set Temporary Password</h2><p class="sub">Current passwords are stored as hashes and cannot be viewed. The student must change this temporary password after signing in.</p><label>Temporary password *</label><input id="studentTempPassword" type="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters"><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="closeM()">Cancel</button><button class="btn" onclick="setStudentTemporaryPassword(${index})">Save Temporary Password</button></div></div></div>`;
}
async function setStudentTemporaryPassword(index){
 if(role!='superadmin'){alert('Only a Super Admin can set a temporary password.');return}
 const student=studentAccounts[index],password=$('#studentTempPassword').value;
 if(!student?.dbId){alert('Could not find this student account. Reload the student list and try again.');return}
 if(password.length<8){alert('The temporary password must be at least 8 characters.');return}
 try{
  await backendRequest('api/admin-users.php','PATCH',{id:student.dbId,action:'password',password});
  await loadAdminUsersFromBackend();
 }catch(error){alert(error.message);return}
 closeM();render();alert('Temporary password set. The student must change it after signing in.');
}
views['sa-students']=()=>ashell('sa-students','Student Accounts',`<div class="row"><div><h1 class="t">Student Accounts</h1><p class="sub">Create student accounts or browse their information.</p></div><button class="ib" onclick="go('sa-dash')">${ic('left')}</button></div>
<div class="tabs" style="margin-bottom:20px"><button class="${studentAccountTab=='add'?'on':''}" onclick="studentAccountTab='add';render()">Add Student</button><button class="${studentAccountTab=='list'?'on':''}" onclick="studentAccountTab='list';render()">Students</button></div>
${studentAccountTab=='list'?studentAccountsList():studentAccountForm()}`);
views['a-programs']=()=>ashell('a-programs',isOff()?'Request Announcement':'Create Announcement',`<h1 class="t">${isOff()?'Request an Announcement':'Create an Announcement'}</h1><p class="sub">${isOff()?'Submit a program announcement to OSA for review.':'Faculty announcements are automatically posted to the assigned department.'}</p>
<div class="card cp fl"><h3>Post Announcement</h3><div class="gh" style="margin:0">${isOff()?`<div><label style="margin-top:0">Program *</label><select id="pp"><option value="">Select Program</option>${PROGRAMS.filter(p=>vis(p.campus)).map(p=>`<option value="${p.code}">${p.name}</option>`).join('')}</select></div>`:`<div><label style="margin-top:0">Assigned Department</label><input value="${esc(facultyDepartmentLabel(PROGRAMS.find(p=>p.code==activeFaculty?.department)))}" readonly></div>`}<div><label style="margin-top:0">Title *</label><input id="pt" placeholder="e.g. IT Program Orientation"></div></div>
<div style="display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:20px"><div><label>Content *</label><textarea id="pc" placeholder="Write your announcement here..."></textarea><div class="f2"><div><label>Publish date *</label><input id="pd" type="date"></div><div><label>Time *</label><input id="ptm" type="time"></div></div><div class="info" style="margin-top:16px">${isOff()?'This announcement will be sent to OSA for review.':'This announcement will be visible to students in the assigned department only.'}</div>${!isOff()&&!activeFaculty?'<div class="empty">Ask a Super Admin to assign a department to your faculty account, then sign in with that email.</div>':''}</div>
<div><label>Attach poster (optional)</label><div class="dz"><div>${ic('upload')}<br>Click to upload or drag and drop<br><small>PNG, JPG (Max 5MB)</small></div></div><div class="row" style="justify-content:flex-end;margin-top:24px">${bt('Cancel','',"go('a-ann')")}${bt(isOff()?'Submit for Approval':'Publish Announcement','',"pubProg()",1)}</div></div></div></div>
<div class="card cp"><div class="row"><h3>Program Announcements</h3><select class="oln"><option>All Programs</option></select></div>${progA.length?tb(['Title','Program','Posted By','Date &amp; Time','Status','Actions'],progA.map((a,i)=>({a,i})).filter(x=>vis(D[x.a.p])).map(({a,i})=>[`<div style="display:flex;gap:12px;align-items:center"><div class="th" style="background:${pc[a.p]||'#14307A'};width:48px;height:48px;font-size:10px">${a.p}</div><div><b>${esc(a.t)}</b><br><small style="color:var(--mut)">${esc(a.c)}</small></div></div>`,pbd(a.p),`${a.by}<br><small style="color:var(--mut)">${a.sub}</small>`,`${a.dt}<br><small style="color:var(--mut)">${a.tm}</small>`,bd('Approved by OSA','ok'),`<button class="ib" onclick="alert('Edit coming soon')">${ic('edit')}</button><button class="ib r" onclick="progA.splice(${i},1);render()">${ic('trash')}</button>`])):'<div class="empty">No program announcements yet.</div>'}</div>`);
const ints=[],nints=[];
views['a-reports']=()=>ashell('a-reports','Reports',`<div class="row"><div><h1 class="t">Reports</h1><p class="sub">Track student engagement and event participation. View who is interested or not interested in events and see overall statistics.</p></div><select class="oln"><option>All Dates</option></select></div>
<div class="g4" style="margin-top:0">${[['Total Event Views','0','Students who viewed event details','#14307A'],['Interested Students','0','Students who marked Interested','#1E7F5C'],['Not Interested Students','0','Students who marked Not Interested','#B58900'],['Total Registered Students',studentAccounts.length,'Students in the system','#5B3FB0']].map(x=>`<div class="card sc" style="display:flex;gap:14px"><div class="th" style="background:${x[3]};width:48px;height:48px;border-radius:12px">${ic('user')}</div><div><small style="text-transform:none;font-weight:500">${x[0]}</small><h3>${x[1]}</h3><p>${x[2]}</p></div></div>`).join('')}</div>
<div class="g3"><div class="card cp" style="margin:0"><h3>Event Interest Overview</h3><svg viewBox="0 0 300 140" width="100%"><g stroke="#D5DCEB">${[10,40,70,100,130].map(y=>`<line x1="0" x2="300" y1="${y}" y2="${y}"/>`).join('')}</g><polyline fill="none" stroke="#14307A" stroke-width="3" points="0,130 40,130 80,130 120,130 160,130 200,130 240,130 300,130"/><polyline fill="none" stroke="#F2B705" stroke-width="3" points="0,130 40,130 80,130 120,130 160,130 200,130 240,130 300,130"/></svg><small style="color:var(--mut)">No event interest data yet.</small></div>
<div class="card cp" style="margin:0"><h3>Event Interest Rate</h3><div style="display:flex;gap:16px;align-items:center"><svg viewBox="0 0 160 160" width="150"><circle cx="80" cy="80" r="60" fill="none" stroke="#E5E9F2" stroke-width="22"/><circle cx="80" cy="80" r="60" fill="none" stroke="#14307A" stroke-width="22" stroke-dasharray="0 377" transform="rotate(-90 80 80)"/><text x="80" y="82" text-anchor="middle" font-weight="800" font-size="22">0%</text><text x="80" y="100" text-anchor="middle" font-size="11">Interested</text></svg><div>${bd('Interested 0','dk')}<br><br>${bd('Not interested 0','go')}</div></div></div>
<div class="card cp" style="margin:0"><h3>Interest by Program</h3>${PROGRAMS.map(p=>`<div style="display:flex;gap:12px;align-items:center;margin:14px 0"><b style="width:44px">${p.code}</b><div class="bar"><i style="width:0%;background:${pc[p.code]}"></i></div><span>0</span></div>`).join('')}</div></div>
<div class="gh"><div class="card cp" style="margin:0"><h3>Students Interested in Events</h3>${tb(['Student ID','Name','Program','Event Title','Date'],ints)}<div class="empty">No interested students yet.</div></div><div class="card cp" style="margin:0"><h3>Students Not Interested in Events</h3>${tb(['Student ID','Name','Program','Event Title','Date'],nints)}<div class="empty">No students have marked not interested.</div></div></div>
<div class="info" style="margin-top:20px">These reports help you see how effective the system is in reaching and engaging students with important updates and events.</div>`);
views['a-settings']=()=>ashell('a-settings','Settings',`<h1 class="t">Settings</h1><p class="sub">Coming next.</p>`);
const snav=[['sa-dash','Dashboard','home'],['sa-admins','Staff & Officer Accounts','user'],['sa-students','Student Accounts','user'],['sa-progs','Programs','book'],['sa-logs','Audit Logs','history'],['sa-settings','System Settings','gear'],['help','Help & support','help']];
const saAdmins=[];
const progs=PROGRAMS.map(p=>({c:p.code,n:p.name,l:p.campus,s:p.students}));
const logs=[];
const systemSettings={
 academicYear:'AY 2026–2027',
 semester:'1st Semester',
 lateMinutes:'15',
 qrValidity:'60',
 requireSuperAdminApproval:true,
 allowStudentInterest:true
};
function loadSystemSettings(){
 try{
  const saved=JSON.parse(localStorage.getItem('campus-link-system-settings')||'{}');
  Object.assign(systemSettings,saved);
 }catch(error){console.error('Could not restore system settings.',error)}
}
function saveSystemSettings(){
 const academicYear=$('#sya')?.value,semester=$('#ssm')?.value;
 const lateMinutes=$('#lateMinutes')?.value.trim(),qrValidity=$('#qrValidity')?.value.trim();
 if(!academicYear||!semester||lateMinutes===''||Number(lateMinutes)<0||qrValidity===''||Number(qrValidity)<1){
  alert('Enter a valid academic year, semester, late threshold, and QR validity.');
  return;
 }
 Object.assign(systemSettings,{
  academicYear,
  semester,
  lateMinutes:String(Number(lateMinutes)),
  qrValidity:String(Number(qrValidity)),
  requireSuperAdminApproval:$('#requireSuperAdminApproval')?.checked===true,
  allowStudentInterest:$('#allowStudentInterest')?.checked===true
 });
 try{localStorage.setItem('campus-link-system-settings',JSON.stringify(systemSettings))}
 catch(error){console.error('Could not save system settings.',error);alert('Settings could not be saved in this browser.');return}
 alert('Settings saved.');
 render();
}
function editAccountContacts(type,index){
 if(role!='superadmin'){alert('Only a Super Admin can update account contact details.');return}
 const student=type=='student'?studentAccounts[index]:null,staff=type=='staff'?saAdmins[index]:null,account=student||staff;
 if(!account)return;
 const emailField=student?`<label>Email *</label><input id="contactEmail" type="email" value="${esc(student.email)}">`:`<p class="sub">Email: ${esc(staff.e)}</p>`;
 $('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box fl" onclick="event.stopPropagation()"><h2>Edit Contact Details</h2><p class="sub">${esc(account.name||account.n)}</p>${emailField}<label>Phone number</label><input id="contactPhone" type="tel" value="${esc(account.phone||'')}" placeholder="e.g. +639171234567 or 09xx xxx xxxx"><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="closeM()">Cancel</button><button class="btn" onclick="saveAccountContacts('${type}',${index})">Save Contact</button></div></div></div>`;
}
async function saveAccountContacts(type,index){
 if(role!='superadmin')return;
 const account=type=='student'?studentAccounts[index]:saAdmins[index];
 if(!account)return;
 const payload={id:account.dbId||account.id,action:'contacts',phone:$('#contactPhone').value.trim()};
 if(type=='student')payload.email=$('#contactEmail').value.trim();
 try{await backendRequest('api/admin-users.php','PATCH',payload);await loadAdminUsersFromBackend()}catch(error){alert(error.message);return}
 closeM();render();
}
function staffAccountActions(account,index){return `<div class="account-actions">${account.r=='Faculty'?`<button class="bt" onclick="openFacultyDepartmentEdit(${index})">Edit Department</button>`:'<span class="account-action-placeholder" aria-hidden="true"></span>'}<button class="bt" onclick="editAccountContacts('staff',${index})">Edit Contact</button><button class="bt" onclick="toggleAccount(${index})">${account.a?'Deactivate':'Activate'}</button><button class="bt" onclick="openAccountPasswordReset(${index})">Set Temporary Password</button><button class="ib r account-action-delete" aria-label="Remove ${esc(account.n)}" title="Remove account" onclick="removeAccount(${index})">${ic('trash')}</button></div>`}
views['sa-dash']=()=>{const pn=requests.filter(r=>r.st=='Pending');return ashell('sa-dash','System Overview',`<h1 class="t">Welcome, Super Admin</h1><p class="sub">System-wide control over accounts, programs and settings.</p>
<div class="g4">${[['Student accounts',studentAccounts.length,'Currently registered'],['Staff & officer accounts',saAdmins.length,'Faculty, ORG and USG'],['Pending requests',pn.length,'Awaiting OSA review'],['Programs',progs.length,'Active academic programs']].map(sc).join('')}</div>
<div class="g2"><div class="card cp"><div class="row"><h3>Recent System Activity</h3><b style="text-decoration:underline;cursor:pointer" onclick="go('sa-logs')">All Logs</b></div>${tb(['Time','User','Action'],logs.slice(0,5))}</div><div class="card cp"><h3>Approval Queue</h3><p style="color:var(--mut);font-size:13px;margin-bottom:12px">Announcements and events are approved by the Office of Student Affairs.</p>${pn.length?tb(['Request','Type','From'],pn.map(r=>[esc(r.t),bd(r.type),esc(r.by)])):'<div class="empty">Nothing pending.</div>'}</div></div>
<div class="card cp"><h3>Quick Super Admin Actions</h3><div class="acts" style="margin:0">${bt('Add Staff / Officer Account','plus',"go('sa-admins')")}${bt('Add Student Account','user',"go('sa-students')")}${bt('Add Program','book',"go('sa-progs')")}${bt('View Audit Logs','history',"go('sa-logs')")}${bt('System Settings','gear',"go('sa-settings')")}</div></div>`)};
views['sa-admins']=()=>ashell('sa-admins','Staff & Officer Accounts',`<h1 class="t">Staff &amp; Officer Accounts</h1><p class="sub">Create Faculty, ORG and USG accounts; department assignments can only be changed by a Super Admin.</p>
<div class="card cp fl"><h3>Add Account</h3><div class="faculty-form"><div><label style="margin-top:0">Full name *</label><input id="an" placeholder="e.g. Ana Reyes"></div><div><label style="margin-top:0">Email *</label><input id="ae" placeholder="name@ustp.edu.ph"></div><div><label style="margin-top:0">Phone *</label><input id="aphone" type="tel" placeholder="e.g. 09xx xxx xxxx"></div><div><label style="margin-top:0">Account type *</label><select id="arole" onchange="updateAccountForm()"><option value="Faculty">Faculty</option><option value="ORG">ORG</option><option value="USG">USG</option></select></div><div id="facultyDepartmentField"><label style="margin-top:0">Department / program *</label><select id="adept"><option value="">Select department</option>${PROGRAMS.map(p=>`<option value="${p.code}">${esc(facultyDepartmentLabel(p))}</option>`).join('')}</select></div><div><label style="margin-top:0">Campus</label><input id="acampus" value="USTP Jasaan" readonly></div><div><label style="margin-top:0">Temporary password *</label><input id="aftp" type="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters"></div>${bt('Add Account','plus',"addStaffAccount()",1)}</div></div>
<div class="card cp">${tb(['Name','Email','Phone','Account type','Department / program','Campus','Status','Actions'],saAdmins.map((a,i)=>['<b>'+esc(a.n)+'</b>',esc(a.e),esc(a.phone||'—'),bd(a.r,'ol'),a.r=='Faculty'?esc(facultyDepartmentLabel(PROGRAMS.find(p=>p.code==a.department))):'--',esc(a.campus||a.o||'USTP Jasaan'),bd(a.a?'Active':'Inactive',a.a?'ok':'ol'),staffAccountActions(a,i)]))}</div>`);
views['sa-progs']=()=>ashell('sa-progs','Programs',`<h1 class="t">Programs</h1><p class="sub">Manage the academic programs available in the system.</p>
<div class="card cp fl"><h3>Add Program</h3><div style="display:grid;grid-template-columns:1fr 2fr 1fr auto;gap:12px;align-items:end"><div><label style="margin-top:0">Code *</label><input id="pcd" placeholder="e.g. IT"></div><div><label style="margin-top:0">Program name *</label><input id="pnm" placeholder="e.g. Bachelor of Science in Information Technology"></div><div><label style="margin-top:0">Campus</label><input id="pcl" value="USTP Jasaan"></div>${bt('Add','plus',"addProg()",1)}</div></div>
<div class="card cp">${tb(['Code','Program','Campus','Students',''],progs.map(p=>[pbd(p.c),esc(p.n),esc(p.l),p.s,`<button class="ib r" onclick="removeProgram('${p.c}')">${ic('trash')}</button>`]))}</div>`);
views['sa-logs']=()=>ashell('sa-logs','Audit Logs',`<div class="row"><div><h1 class="t">Audit Logs</h1><p class="sub">A record of important actions taken in the system.</p></div>${bt('Export Logs','down',"alert('Exporting logs...')",1)}</div><div class="card cp">${tb(['Time','User','Action'],logs)}</div>`);
views['sa-settings']=()=>{loadSystemSettings();const settings=systemSettings;return ashell('sa-settings','System Settings',`<h1 class="t">System Settings</h1><p class="sub">Global settings for attendance and announcements.</p><div class="card cp fl" style="max-width:700px"><div class="f2"><div><label for="sya" style="margin-top:0">Academic year</label>${sel('sya',['AY 2026–2027','AY 2025–2026'],settings.academicYear)}</div><div><label for="ssm" style="margin-top:0">Semester</label>${sel('ssm',['1st Semester','2nd Semester'],settings.semester)}</div><div><label for="lateMinutes">Late after (minutes)</label><input id="lateMinutes" type="number" min="0" value="${esc(settings.lateMinutes)}"></div><div><label for="qrValidity">QR code validity (minutes)</label><input id="qrValidity" type="number" min="1" value="${esc(settings.qrValidity)}"></div></div>
<label style="text-transform:none;font-size:14px;font-weight:500;display:flex;gap:10px"><input id="requireSuperAdminApproval" type="checkbox" ${settings.requireSuperAdminApproval?'checked':''} style="width:auto"> Require super admin approval for announcements</label><label style="text-transform:none;font-size:14px;font-weight:500;display:flex;gap:10px"><input id="allowStudentInterest" type="checkbox" ${settings.allowStudentInterest?'checked':''} style="width:auto"> Allow students to mark Interested / Not interested</label>
<div class="row" style="justify-content:flex-end;margin-top:20px">${bt('Save Settings','',"saveSystemSettings()",1)}</div></div>`)};
function updateAccountForm(){const isFaculty=$('#arole').value=='Faculty';$('#facultyDepartmentField').style.display=isFaculty?'':'none';if(!isFaculty)$('#adept').value=''}
async function addStaffAccount(){
 if(role!='superadmin'){alert('Only a Super Admin can create staff and officer accounts.');return}
 const name=$('#an').value.trim(),identifier=$('#ae').value.trim(),phone=$('#aphone').value.trim(),accountType=$('#arole').value,departmentCode=accountType=='Faculty'?$('#adept').value:'',password=$('#aftp').value;
 if(!name||!identifier||!phone||!password||!['Faculty','ORG','USG'].includes(accountType)||accountType=='Faculty'&&!departmentCode){alert('Please complete all required account fields.');return}
 if(password.length<8){alert('The temporary password must be at least 8 characters.');return}
 if(saAdmins.some(account=>account.e.toLowerCase()==identifier.toLowerCase())){alert('An account with this email already exists.');return}
 try{
  await backendRequest('api/admin-users.php','POST',{type:'staff',identifier,name,phone,password,role:accountType=='Faculty'?'faculty':accountType.toLowerCase(),departmentCode,campus:$('#acampus').value,organization:accountType=='ORG'?'USTP Jasaan Organization':accountType=='USG'?'USG – USTP Jasaan':''});
  await loadAdminUsersFromBackend();
 }catch(error){alert(error.message);return}
 render()
}
function openFacultyDepartmentEdit(index){if(role!='superadmin'){alert('Only a Super Admin can change a faculty department.');return}const account=saAdmins[index];if(!account||account.r!='Faculty')return;$('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" onclick="event.stopPropagation()"><h2>Edit Department / Program</h2><p class="sub">Change the department assigned to ${esc(account.n)}.</p><label>Department / program</label><select id="facultyDepartmentEdit"><option value="">Unassigned</option>${PROGRAMS.map(p=>`<option value="${p.code}" ${account.department==p.code?'selected':''}>${esc(facultyDepartmentLabel(p))}</option>`).join('')}</select><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="closeM()">Cancel</button><button class="btn" onclick="saveFacultyDepartment(${index})">Save Department</button></div></div></div>`}
function saveFacultyDepartment(index){const field=$('#facultyDepartmentEdit');if(!field)return;const department=field.value;closeM();setFacultyDepartment(index,department)}
async function setFacultyDepartment(index,department){
 if(role!='superadmin'){alert('Only a Super Admin can change a faculty department.');return}
 if(department&&!PROGRAMS.some(program=>program.code==department)){alert('Select a valid department.');return}
 const account=saAdmins[index];
 if(!account||account.r!='Faculty')return;
 try{await backendRequest('api/admin-users.php','PATCH',{id:account.id,action:'department',departmentCode:department});await loadAdminUsersFromBackend()}
 catch(error){alert(error.message);return}
 render()
}
async function toggleAccount(index){
 if(role!='superadmin'){alert('Only a Super Admin can change account status.');return}
 const account=saAdmins[index];if(!account)return;
 try{await backendRequest('api/admin-users.php','PATCH',{id:account.id,action:'status',active:!account.a});await loadAdminUsersFromBackend()}
 catch(error){alert(error.message);return}
 render()
}
async function removeAccount(index){
 if(role!='superadmin'){alert('Only a Super Admin can remove staff and officer accounts.');return}
 const account=saAdmins[index];if(!account)return;
 try{await backendRequest('api/admin-users.php','DELETE',{id:account.id});await loadAdminUsersFromBackend()}
 catch(error){alert(error.message);return}
 render()
}
function openAccountPasswordReset(index){if(role!='superadmin'||!saAdmins[index])return;$('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" onclick="event.stopPropagation()"><h2>Set Temporary Password</h2><p class="sub">The account holder will need to change this password after signing in.</p><label>Temporary password *</label><input id="facultyTempPassword" type="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters"><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="closeM()">Cancel</button><button class="btn" onclick="setAccountTemporaryPassword(${index})">Save Temporary Password</button></div></div></div>`}
async function setAccountTemporaryPassword(index){
 if(role!='superadmin'){alert('Only a Super Admin can set a temporary password.');return}
 const account=saAdmins[index],password=$('#facultyTempPassword').value;
 if(!account)return;
 if(password.length<8){alert('The temporary password must be at least 8 characters.');return}
 try{await backendRequest('api/admin-users.php','PATCH',{id:account.id,action:'password',password});await loadAdminUsersFromBackend()}
 catch(error){alert(error.message);return}
 closeM();alert('Temporary password set. The account holder must change it after signing in.')
}
async function addProg(){
 const code=$('#pcd').value.trim().toUpperCase(),name=$('#pnm').value.trim(),campus=$('#pcl').value.trim();
 if(!code||!name||!campus){alert('Please enter a code, program name, and campus.');return}
 try{await backendRequest('api/programs.php','POST',{code,name,campus});await loadProgramsFromBackend()}
 catch(error){alert(error.message);return}
 render()
}
async function removeProgram(code){
 if(role!='superadmin')return;
 try{await backendRequest('api/programs.php','DELETE',{code});await loadProgramsFromBackend()}
 catch(error){alert(error.message);return}
 render()
}
const OFF={orgofficer:{n:'Org Officer',o:'USTP Jasaan Organization',d:'USTP Jasaan',l:'Organization Officer'},usg:{n:'USG Officer',o:'USG – USTP Jasaan',d:'USTP Jasaan',l:'USG Officer'}};
const isOff=()=>!!OFF[role],myd=()=>OFF[role].d,vis=d=>!isOff()||d==myd();
const D=Object.fromEntries(PROGRAMS.map(p=>[p.code,p.campus]));
const who=()=>role=='superadmin'?['Super Admin','Super Administrator']:role=='osa'?['OSA Staff','Office of Student Affairs']:isOff()?[activeStaffAccount?.n||OFF[role].n,OFF[role].l]:activeFaculty?[activeFaculty.n,'Faculty']:['Faculty User','Faculty'];
const sub=()=>role=='superadmin'?'SYSTEM ADMINISTRATION':role=='osa'?'STUDENT AFFAIRS':isOff()?OFF[role].l.toUpperCase():'FACULTY';
const fnav=[['o-dash','Dashboard','home'],['a-ann','Announcements','bell'],['a-events','Events','events'],['a-att','Attendance','history'],['o-event-request','Request an Event','plus'],['a-programs','Create Announcement','plus'],['o-requests','My Requests','check'],['help','Help & support','help']];
const onav=[['osa-dash','Dashboard','home'],['osa-ann','Announcement Requests','bell'],['osa-ev','Event Requests','check'],['osa-events','Events & Reviews','events'],['osa-att','Event Attendance','history'],['osa-enrollment','Enrollment','user'],['osa-analytics','Analytics','chart'],['osa-create-ann','Create Announcement','plus'],['help','Help & support','help']];
const navFor=()=>role=='superadmin'?snav:role=='osa'?onav:isOff()?fnav:anav;
const helpProfiles={
 student:{title:'Student',intro:'Find quick answers for announcements, campus events, and attendance.',links:[['Browse events','events','events'],['Attendance history','history','history'],['University announcements','university','uni'],['My program','program','prog']]},
 admin:{title:'Faculty',intro:'Find guidance for publishing department announcements and browsing campus updates.',links:[['Dashboard','a-dash','home'],['Announcements','a-ann','bell'],['Browse events','a-events','events'],['Create announcement','a-programs','plus']]},
 orgofficer:{title:'Organization Officer',intro:'Find guidance for event requests, program announcements, and attendance for your approved events.',links:[['Dashboard','o-dash','home'],['Events','a-events','events'],['Request an event','o-event-request','plus'],['My requests','o-requests','check'],['Attendance','a-att','history']]},
 usg:{title:'USG Officer',intro:'Find guidance for event requests, program announcements, and attendance for your approved events.',links:[['Dashboard','o-dash','home'],['Events','a-events','events'],['Request an event','o-event-request','plus'],['My requests','o-requests','check'],['Attendance','a-att','history']]},
 osa:{title:'OSA Staff',intro:'Find guidance for reviewing requests and viewing published event attendance.',links:[['Dashboard','osa-dash','home'],['Announcement requests','osa-ann','bell'],['Event requests','osa-ev','check'],['View attendance','osa-att','history']]},
 superadmin:{title:'Super Admin',intro:'Find guidance for account administration, programs, and system settings.',links:[['Dashboard','sa-dash','home'],['Staff & officer accounts','sa-admins','user'],['Student accounts','sa-students','user'],['Programs','sa-progs','book']]}
};
function helpViewContent(){
 const profile=helpProfiles[role]||helpProfiles.student;
 const attendanceHelp=role=='student'
  ?'At an event, show your personal Attendance QR to an ORG or USG officer. Your saved check-ins appear in Attendance History.'
  :role=='osa'
   ?'OSA can view participant lists from Event Attendance. Showing event QR codes and scanning student QR codes are not available to OSA.'
   :role=='admin'
    ?'Faculty accounts do not have attendance tools. If your account role seems incorrect, contact a Super Admin.'
    :role=='orgofficer'||role=='usg'
     ?'Use Attendance to scan students’ personal Attendance QR codes for your own approved events. Do not display event QR codes; students show their personal QR to you.'
     :'Students show their personal Attendance QR to an ORG or USG officer, who scans it for an approved event. OSA has view-only access.';
 const requestHelp=role=='orgofficer'||role=='usg'
  ?'Submit event and announcement requests from the matching pages, then follow their review status in My Requests. OSA must approve requests before they are published.'
  :role=='osa'
   ?'Review submitted announcement and event requests from the request queues. Approved content is published to students.'
   :role=='admin'
    ?'Faculty announcements publish to the department assigned to your account. Ask a Super Admin to update the assignment if it is missing or incorrect.'
    :'ORG and USG officers submit event and announcement requests to OSA for review before publication.';
 const faqs=[
  ['How do I sign in?','Students use their student ID. Faculty and officers use the university email or identifier assigned to their account. Enter the temporary password provided by your administrator.'],
  ['I forgot my password or cannot sign in. What should I do?','Contact your campus administrator or a Super Admin to request a password reset. Never share your current or temporary password with anyone.'],
  ['How does event attendance work?',attendanceHelp],
  ['How do announcements and event requests get published?',requestHelp]
 ];
 return `<div class="help-center">
  <section class="help-hero"><div class="help-hero-copy"><span class="help-kicker">CAMPUS LINK SUPPORT</span><h1>Help &amp; Support</h1><p>${esc(profile.intro)}</p><span class="help-role">${esc(profile.title)} workspace</span></div><div class="help-hero-mark" aria-hidden="true">${ic('help')}</div></section>
  <section class="card help-panel"><div class="help-section-title"><div><h2>Quick links</h2><p>Jump directly to a page in your workspace.</p></div></div><div class="help-links">${profile.links.map(([label,destination,icon])=>`<button class="help-link" onclick="go('${destination}')"><span class="help-link-icon">${ic(icon)}</span><span class="help-link-label">${esc(label)}</span><span class="help-link-arrow" aria-hidden="true">→</span></button>`).join('')}</div></section>
  <div class="help-columns">
   <section class="card help-panel"><div class="help-section-title help-faq-title"><div><h2>Common questions</h2><p>Search answers about accounts, requests, and attendance.</p></div><label class="help-search">${ic('search')}<input type="search" placeholder="Search help" aria-label="Search help questions" oninput="filterHelp(this.value)"></label></div><div class="help-faqs">${faqs.map(([question,answer])=>`<details class="help-faq" data-help-item><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}</div><p id="helpNoResults" class="help-no-results" style="display:none">No matching help topics. Try another search.</p></section>
   <section class="help-support"><div class="help-support-icon">${ic('user')}</div><h2>Still need help?</h2><p>For account access or campus assistance, contact USTP Jasaan. For event questions, contact the event organizer.</p><div class="help-contact-list"><a class="help-contact-link" href="mailto:jasaan.campus@ustp.edu.ph"><span>Email USTP Jasaan</span><b>jasaan.campus@ustp.edu.ph</b></a><a class="help-contact-link" href="tel:+63888571738"><span>Call USTP main line</span><b>+63 (088) 8571738</b></a></div><div class="help-support-note"><b>When asking for help</b><span>Share your role, account ID or email, the page you were using, and what happened. A screenshot can help.</span></div><p class="help-safety">Only show your personal Attendance QR to an ORG or USG officer for check-in. Never post or send it publicly.</p></section>
  </div>
 </div>`;
}
function filterHelp(query){
 const term=query.trim().toLowerCase();
 let visible=0;
 document.querySelectorAll('[data-help-item]').forEach(item=>{
  const matches=!term||item.innerText.toLowerCase().includes(term);
  item.hidden=!matches;
  if(matches)visible++;
 });
 const noResults=$('#helpNoResults');
 if(noResults)noResults.style.display=visible?'none':'block';
}
function helpPage(){
 const content=helpViewContent();
 return role=='student'?shell('help',content):ashell('help','Help & Support',content);
}
const roster=[];
const requests=[];
const scansF=()=>isOff()?scans.filter(r=>D[r[2].split('-')[0]]==myd()):scans;
const attStats=(records,event,expectedOverride,notScannedOverride)=>{const f=records||scansF(),late=f.filter(r=>r[5]).length,program=event&&event.scope=='prog'?PROGRAMS.find(item=>item.code==event.programCode):null,expected=expectedOverride??(isOff()?roster.filter(student=>program?student.p==program.name:student.d==myd()).length:attendanceExpected),notScanned=notScannedOverride??Math.max(0,expected-f.length);return [['Total scanned',f.length,'students'],['On time',f.length-late,'students'],['Late',late,'students'],['Not yet scanned',notScanned,'students']]};
const stb=r=>bd(r.st,r.st=='Approved'?'ok':r.st=='Declined'?'no':'late');
const attendanceEvents=()=>isOff()?requests.filter(request=>request.type=='Event'&&request.st=='Approved'&&request.ev).map(request=>request.ev):events;
const rItem=r=>`<div class="item" style="display:block;border-left:5px solid var(--gold)">${r.type=='Event'&&r.ev&&r.ev.image?`<img class="event-image" src="${esc(r.ev.image)}" alt="${esc(r.t)} poster">`:''}<div class="row"><span>${bd(r.type,'dk')} ${bd(r.dept)}</span><small style="color:var(--mut)">${esc(r.by)} • ${esc(r.dt)}</small></div><small style="color:var(--mut)">Audience: ${esc(r.sc||'—')}</small><h3 style="font-size:15px">${esc(r.t)}</h3><p style="font-size:12px">${esc(r.d)}</p><div class="acts review-actions"><button class="bt p" onclick="decide(${r.id},1)">Approve</button><button class="bt" onclick="decide(${r.id},0)">Decline</button></div></div>`;
const rList=t=>{const l=requests.filter(r=>r.st=='Pending'&&(!t||r.type==t));return l.length?l.map(rItem).join(''):'<div class="empty">No pending requests.</div>'};
function approvalNotificationMessage(result){const describe=(name,channel)=>`${name}: ${channel.sent} sent, ${channel.failed} failed, ${channel.skipped} skipped${channel.error?` (${channel.error})`:''}`;return `Request approved.\n${describe('Email',result.email)}\n${describe('SMS',result.sms)}`}
async function decide(id,approved){const request=requests.find(item=>item.id==id);if(role!='osa'||!request||request.st!='Pending')return;let note='';if(!approved){try{note=prompt('Add a note for the submitter (optional):')||''}catch(error){}}let result;try{result=await backendRequest('api/campus-data.php','POST',{action:'review-request',id,status:approved?'Approved':'Declined',note});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}if(result.notifications)alert(approvalNotificationMessage(result.notifications));render()}
function editReview(id){const request=requests.find(item=>item.id==id);if(role!='osa'||!request||request.st=='Pending')return;reviewEditingId=request.id;$('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box fl" style="max-width:480px;width:calc(100% - 32px)" onclick="event.stopPropagation()"><h2>Change review status</h2><p class="sub">Update the approval status and note for this request.</p><label>Review status</label><select id="reviewOutcome"><option value="Approved" ${request.st=='Approved'?'selected':''}>Approved</option><option value="Declined" ${request.st=='Declined'?'selected':''}>Declined</option></select><label>Note for submitter</label><textarea id="reviewNote" placeholder="Add guidance or a reason">${esc(request.why||'')}</textarea><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="closeM()">Cancel</button><button class="bt p" onclick="saveReviewOutcome()">Save status</button></div></div></div>`}
let reviewEditingId=null;
async function saveReviewOutcome(){const request=requests.find(item=>item.id==reviewEditingId),outcome=$('#reviewOutcome').value,note=$('#reviewNote').value.trim();if(role!='osa'||!request||!['Approved','Declined'].includes(outcome)){alert('Could not update this review.');return}let result;try{result=await backendRequest('api/campus-data.php','POST',{action:'review-request',id:request.id,status:outcome,note});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}reviewEditingId=null;closeM();if(result.notifications)alert(approvalNotificationMessage(result.notifications));render()}
views['o-dash']=()=>{const o=OFF[role],d=o.d,st=roster.filter(x=>x.d==d),f=scansF(),l=f.filter(r=>r[5]).length,allEvs=events.filter(e=>e.dept==d),evs=upcomingEvents(allEvs),an=annA.filter(a=>a.dept==d).slice(0,3),mine=requests.filter(r=>r.dept==d);
return ashell('o-dash','Dashboard Overview',`<div class="row"><div><h1 class="t">Welcome, ${o.n}</h1><p class="sub">Showing only students and activity under ${d}.</p></div>${bd(o.o,'go')}</div>
<div class="g4">${[['Students in '+d,st.length,'Registered under your department'],['Events',allEvs.length,'Events for your department'],['Attendance rate',f.length?Math.round((f.length-l)/f.length*100)+'%':'--','On-time scans'],['Pending requests',mine.filter(r=>r.st=='Pending').length,'Awaiting OSA approval']].map(sc).join('')}</div>
<div class="g2"><div class="card cp"><h3>Upcoming Events</h3>${evs.length?tb(['Event','Date','Location','Status'],evs.map(e=>['<b>'+e.title+'</b>',e.m+' '+e.d+' • '+e.time,e.place,eventPhaseBadge(e)])):'<div class="empty">No upcoming events.</div>'}</div>
<div class="card cp"><h3>Recent Announcements</h3>${an.length?an.map(a=>`<article class="announcement-preview" data-searchable><div class="announcement-preview__meta"><span class="announcement-preview__audience">${esc(a.sc)}</span><time class="announcement-preview__date">${esc(a.dt)}</time></div><h4 class="announcement-preview__title">${esc(a.t)}</h4></article>`).join(''):'<div class="empty">No announcements yet.</div>'}</div></div>
<div class="card cp"><h3>Quick Actions</h3><div class="acts" style="margin:0">${bt('Request Event','plus',"go('o-event-request')")}${bt('Request Announcement','bell',"go('a-programs')")}${bt('My Requests','check',"go('o-requests')")}</div></div>`)};
views['o-students']=()=>ashell('o-students','Students',`<h1 class="t">Students</h1><p class="sub">Students enrolled under ${myd()}.</p><div class="card cp">${tb(['Student ID','Name','Program','Year level','Status'],roster.filter(x=>x.d==myd()).map(x=>[x.id,'<b>'+x.n+'</b>',x.p,x.y,bd('Active','ok')]))}</div>`);
views['o-requests']=()=>ashell('o-requests','My Requests',`<h1 class="t">My Requests</h1><p class="sub">Announcements and events you submitted to the Office of Student Affairs for approval.</p><div class="row" style="margin-bottom:16px;justify-content:flex-start">${bt('New Event','plus',"go('o-event-request')")}${bt('New Announcement','plus',"go('a-programs')")}</div><div class="card cp">${requests.some(r=>r.dept==myd())?tb(['Type','Title','Audience','Details','Status','OSA note'],requests.filter(r=>r.dept==myd()).map(r=>[bd(r.type),'<b>'+esc(r.t)+'</b>',esc(r.sc||'—'),r.dt,stb(r),esc(r.why||'--')])):'<div class="empty">You have not submitted any requests yet.</div>'}</div>`);
views['osa-dash']=()=>{const p=requests.filter(r=>r.st=='Pending');return ashell('osa-dash','OSA Dashboard',`<h1 class="t">Welcome, OSA</h1><p class="sub">Review requests from Faculty, Org Officers, and USG; monitor events, attendance, and enrollment.</p>
<div class="g4">${[['Announcements awaiting review',p.filter(r=>r.type=='Announcement').length,'Require your review'],['Events awaiting review',p.filter(r=>r.type=='Event').length,'Require your review'],['Approved requests',requests.filter(r=>r.st=='Approved').length,'Published to students'],['Declined requests',requests.filter(r=>r.st=='Declined').length,'Returned to submitters']].map(sc).join('')}</div>
<div class="g2"><div class="card cp"><div class="row"><h3>Requests awaiting review</h3>${bt('Event requests','check',"go('osa-ev')")}${bt('Announcement requests','bell',"go('osa-ann')")}</div>${p.slice(0,3).map(rItem).join('')||'<div class="empty">No requests are awaiting review.</div>'}</div><div class="card cp"><h3>New &amp; upcoming events</h3>${upcomingEvents(events).slice(0,3).map(e=>`<div class="item event-card" data-searchable>${e.image?`<img class="event-image" src="${e.image}" alt="${esc(e.title)} poster">`:''}<div><div class="event-badges">${isEventNew(e)?bd('New','go'):''}${eventPhaseBadge(e)}</div><h3>${esc(e.title)}</h3><p>${esc(e.m)} ${esc(e.d)} • ${esc(e.time)} • ${esc(e.place)}</p></div></div>`).join('')||'<div class="empty">No upcoming events.</div>'}</div></div>`)};
views['osa-ann']=()=>ashell('osa-ann','Announcement Requests',`<h1 class="t">Announcement Requests</h1><p class="sub">Approved announcements become visible to students.</p><div class="card cp">${rList('Announcement')}</div>`);
views['osa-ev']=()=>ashell('osa-ev','Event Requests',`<h1 class="t">Event Requests</h1><p class="sub">Approved events appear in the students’ Events page.</p><div class="card cp">${rList('Event')}</div>`);
function reviewHistoryTable(){const reviewed=requests.filter(r=>r.st!='Pending');return `<div class="card cp"><h3>Review history</h3>${reviewed.length?tb(['Type','Title','Submitted by','Department','Review status','Submitter note','Actions'],reviewed.map(r=>[bd(r.type),'<b>'+esc(r.t)+'</b>',esc(r.by),esc(r.dept),stb(r),esc(r.why||'--'),`<div class="acts" style="margin:0"><button class="bt" onclick="editReview(${r.id})">${ic('edit')} Change review</button>${r.type=='Event'?`<button class="bt" onclick="osaEditEvent(${r.st=='Declined'?r.id:'null'},${r.st=='Approved'?events.find(e=>e.requestId==r.id)?.id||'null':'null'})">${ic('edit')} Edit event</button>`:''}</div>`])):'<div class="empty">No requests have been reviewed yet.</div>'}</div>`}
views['osa-events']=()=>ashell('osa-events','Events & Reviews',`<h1 class="t">Events &amp; Reviews</h1><p class="sub">View and edit events, and manage the review status of completed requests.</p><div class="card cp"><h3>Published &amp; upcoming events</h3>${events.length?events.map(e=>`<div class="item event-card" data-searchable">${e.image?`<img class="event-image" src="${e.image}" alt="${esc(e.title)} poster">`:''}<div class="ev"><div class="date"><small>${esc(e.m)}</small><span>${esc(e.d)}</span></div><div><div class="event-badges">${e.isNew?bd('New','go'):''}${bd('Upcoming','ok')}</div><h3>${esc(e.title)}</h3><p>${esc(e.m)} ${esc(e.d)} • ${esc(e.time)} • ${esc(e.place)}</p><small style="color:var(--mut)">Organized by ${esc(e.org)}</small></div></div><button class="bt" onclick="osaEditEvent(null,${e.id})">${ic('edit')} Edit event</button></div>`).join(''):'<div class="empty">No published events.</div>'}</div>${reviewHistoryTable()}`);
views['osa-att']=()=>{const selected=Number(document.querySelector('#attEvent')?.value)||events[0]?.id,rows=eventAttendance.filter(a=>a.eventId==selected),event=events.find(e=>e.id==selected);return ashell('osa-att','Event Attendance',`<h1 class="t">Event Attendance</h1><p class="sub">View event participants and their saved attendance records.</p><div class="tools"><select id="attEvent" onchange="render()">${events.map(e=>`<option value="${e.id}" ${e.id==selected?'selected':''}>${esc(e.title)}</option>`).join('')}</select><span class="tag">${rows.length} participants</span></div><div class="card cp"><h3>${event?esc(event.title):'Event'} participant list</h3>${event?tb(['Name','Participant type','Department / program','Attendance','Time'],rows.map(a=>[`<b>${esc(a.name)}</b>`,bd(a.role,a.role=='Faculty'?'dk':'ol'),esc(a.department),bd(a.status,'ok'),esc(a.time)])):'<div class="empty">No events have been added yet.</div>'}</div>`)};
views['osa-enrollment']=()=>ashell('osa-enrollment','Department Enrollment',`<h1 class="t">Enrollment by Department</h1><p class="sub">Student enrollment totals by academic program.</p><div class="card cp">${tb(['Department / Program','Enrolled students'],PROGRAMS.map(p=>[esc(p.name),p.students]))}</div>`);
views['osa-analytics']=()=>{const counts=events.map(e=>({event:e,participants:eventAttendance.filter(a=>a.eventId==e.id)}));return ashell('osa-analytics','Report Analytics',`<h1 class="t">Report Analytics</h1><p class="sub">Event attendance and participation summary for students and faculty.</p><div class="g4">${[['Events',events.length,'Published events'],['Participants',eventAttendance.length,'Students and faculty'],['Student participants',eventAttendance.filter(a=>a.role=='Student').length,'Across listed events'],['Faculty participants',eventAttendance.filter(a=>a.role=='Faculty').length,'Across listed events']].map(sc).join('')}</div><div class="card cp">${counts.length?tb(['Event','Date','Students','Faculty','Total'],counts.map(({event,participants})=>[esc(event.title),`${esc(event.m)} ${esc(event.d)}`,participants.filter(a=>a.role=='Student').length,participants.filter(a=>a.role=='Faculty').length,participants.length])):'<div class="empty">No event reports are available yet.</div>'}</div>`)};
views['osa-create-ann']=()=>ashell('osa-create-ann','Create Announcement',`<h1 class="t">Create Announcement</h1><p class="sub">Publish a university-wide or department announcement.</p><div class="card cp fl" style="max-width:760px"><label style="margin-top:0">Title *</label><input id="osaAnnTitle" placeholder="Announcement title"><label>Message *</label><textarea id="osaAnnBody" placeholder="Write the announcement"></textarea><div class="f2"><div><label>Audience</label>${sel('osaAnnScope',['University-wide',...PROGRAMS.map(p=>p.name)])}</div><div><label>Publish date</label><input id="osaAnnDate" type="date"></div></div><div class="row" style="justify-content:flex-end;margin-top:18px">${bt('Publish Announcement','bell',"publishOsaAnnouncement()",1)}</div></div>`);
views['osa-events']=()=>ashell('osa-events','Events & Reviews',`<h1 class="t">Events &amp; Reviews</h1><p class="sub">View published events, including completed events, and manage review history.</p><div class="card cp"><h3>Published Events</h3>${events.length?events.map(e=>`<div class="item event-card" data-searchable>${e.image?`<img class="event-image" src="${esc(e.image)}" alt="${esc(e.title)} poster">`:''}<div class="ev"><div class="date"><small>${esc(e.m)}</small><span>${esc(e.d)}</span></div><div><div class="event-badges">${isEventNew(e)?bd('New','go'):''}${eventPhaseBadge(e)}</div><h3>${esc(e.title)}</h3><p>${esc(e.m)} ${esc(e.d)} • ${esc(e.time)} • ${esc(e.place)}</p><small style="color:var(--mut)">Organized by ${esc(e.org)}</small></div></div><button class="bt" onclick="osaEditEvent(null,${e.id})">${ic('edit')} Edit event</button></div>`).join(''):'<div class="empty">No published events.</div>'}</div>${reviewHistoryTable()}`);
views['osa-hist']=()=>views['osa-events']();
function updateStudentSections(){const section=$('#ssec'),program=PROGRAMS.find(item=>item.name===$('#sp').value),year=$('#sy').value[0];if(!section||!program||!year)return;const previous=section.value,options=['A','B','C'].map(letter=>`${program.code}-${year}${letter}`);section.innerHTML=options.map(value=>`<option value="${value}">${value}</option>`).join('');if(options.includes(previous))section.value=previous}
function sum(){const v=i=>$('#'+i).value;updateStudentSections();$('#sn').textContent=v('sfn')||'Not entered';$('#si').textContent=v('sid')||'Not entered';$('#se').textContent=v('sem')||'Not entered';$('#sp2').textContent=v('sp');$('#ss').textContent=v('ssec');$('#sy2').textContent=v('sy')}
function loadEventImage(input){const file=input.files&&input.files[0];if(!file)return;eventImageData='';if(!file.type.startsWith('image/')){alert('Please choose an image file.');input.value='';return}if(file.size>5*1024*1024){alert('Event images must be 5 MB or smaller.');input.value='';return}const reader=new FileReader();reader.onload=()=>{eventImageData=String(reader.result);const preview=$('#eventImagePreview');if(preview){preview.src=eventImageData;preview.style.display='block'}};reader.onerror=()=>alert('Could not read the selected event image.');reader.readAsDataURL(file)}
function osaEditEvent(requestId,eventId){let request=requestId?requests.find(r=>r.id==requestId):null;const event=requestId?(request&&events.find(e=>e.requestId==request.id)):events.find(e=>e.id==eventId);if(!request&&event&&event.requestId)request=requests.find(r=>r.id==event.requestId)||null;const data=request&&request.st=='Declined'?request.ev:(event||request&&request.ev);if(!data){alert('Could not find this event to edit.');return}const dateValue=data.date||`${data.yr||2026}-${String(new Date(`${data.m} ${data.d}, ${data.yr||2026}`).getMonth()+1).padStart(2,'0')}-${String(data.d).padStart(2,'0')}`;osaEditing={requestId:request?request.id:null,eventId:event?event.id:null};editEventImageData=data.image||'';$('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box fl" style="max-width:560px;width:calc(100% - 32px);max-height:90vh;overflow:auto" onclick="event.stopPropagation()"><h2>Edit event</h2><label>Title</label><input id="osaEditTitle" value="${esc(data.title||request.t)}"><label>Description</label><textarea id="osaEditDescription">${esc(data.description||request&&request.d||'')}</textarea><label>Date</label><input id="osaEditDate" type="date" value="${dateValue}"><label>Time</label><input id="osaEditTime" value="${esc(data.time||'')}"><label>Location</label><input id="osaEditPlace" value="${esc(data.place||'')}"><label>Replace poster</label><input type="file" accept="image/*" onchange="loadEditEventImage(this)"><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt" onclick="closeM()">Cancel</button><button class="bt p" onclick="saveOsaEventEdit()">Save event</button></div></div></div>`}
let osaEditing=null,editEventImageData='';
function loadEditEventImage(input){const file=input.files&&input.files[0];if(!file)return;if(!file.type.startsWith('image/')){alert('Please choose an image file.');input.value='';return}if(file.size>5*1024*1024){alert('Event images must be 5 MB or smaller.');input.value='';return}const reader=new FileReader();reader.onload=()=>{editEventImageData=String(reader.result)};reader.onerror=()=>alert('Could not read the selected event image.');reader.readAsDataURL(file)}
async function saveOsaEventEdit(){const title=$('#osaEditTitle').value.trim(),description=$('#osaEditDescription').value.trim(),date=$('#osaEditDate').value,time=$('#osaEditTime').value,place=$('#osaEditPlace').value.trim();if(!title||!description||!date||!place){alert('Please enter an event title, description, date, and location.');return}const requestId=osaEditing.requestId||osaEditing.eventId;try{await backendRequest('api/campus-data.php','POST',{action:'edit-event',id:requestId,title,body:description,date,time,location:place,image:editEventImageData});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}closeM();render()}
async function publishOsaAnnouncement(){const title=$('#osaAnnTitle').value.trim(),description=$('#osaAnnBody').value.trim(),audience=$('#osaAnnScope').value,program=PROGRAMS.find(p=>p.name==audience);if(!title||!description){alert('Please enter an announcement title and message.');return}try{await backendRequest('api/campus-data.php','POST',{action:'publish-announcement',title,body:description,publishDate:$('#osaAnnDate').value,programCode:program?program.code:''});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}alert('Announcement published.');go('osa-dash')}
async function saveStud(){
 if(role!='superadmin'){alert('Only a Super Admin can create student accounts.');return}
 const id=$('#sid').value.trim(),name=$('#sfn').value.trim(),email=$('#sem').value.trim(),temporaryPassword=$('#stp').value;
 const phone=$('#sphone').value.trim();
 if(!id||!name||!email||!phone||!temporaryPassword){alert('Please enter the student ID, name, email, phone number and temporary password.');return}
 if(temporaryPassword.length<8){alert('The temporary password must be at least 8 characters.');return}
 if(studentAccounts.some(account=>account.id.toLowerCase()==id.toLowerCase())||roster.some(student=>student.id.toLowerCase()==id.toLowerCase())){alert('A student account with this ID already exists.');return}
 const selectedProgram=PROGRAMS.find(program=>program.name==$('#sp').value),section=$('#ssec').value,year=$('#sy').value,gender=$('#sg').value;
 if(!selectedProgram){alert('Select a valid program.');return}
 try{
  await backendRequest('api/admin-users.php','POST',{
   type:'student',identifier:id,name,email,password:temporaryPassword,
   programCode:selectedProgram.code,section,year,phone,
   gender:gender=='Select Gender'?'':gender,active:$('#sst').value=='Active'
  });
  await loadBackendData();
 }catch(error){alert(error.message);return}
 alert('Student account created. Give the student their ID and temporary password.');
 go('sa-dash');
}
async function pubProg(){const title=$('#pt').value.trim(),body=$('#pc').value.trim(),programCode=isOff()?$('#pp').value:activeFaculty?.department;if(!isOff()&&!activeFaculty){alert('Sign in with a faculty email assigned to a department before posting.');return}if(!title||!body||!programCode){alert(isOff()?'Please select a program and fill in the title and content.':'Please fill in the title and content.');return}const action=isOff()?'submit-request':'publish-announcement',payload=isOff()?{action,type:'Announcement',title,body,programCode}:{action,title,body,programCode,publishDate:$('#pd').value};try{await backendRequest('api/campus-data.php','POST',payload);await loadCampusDataFromBackend()}catch(error){alert(error.message);return}if(isOff()){alert('Submitted to OSA for approval.');go('o-requests');return}alert('Announcement published to '+(PROGRAMS.find(program=>program.code==programCode)?.name||'your program')+'.');go('a-dash')}
function toggleEventProgram(){const field=$('#eventProgramField'),scope=document.querySelector('input[name=sc]:checked')?.value;if(field)field.style.display=scope==='prog'?'':'none'}
async function pubEvent(){if(!isOff()){alert('Only Org and USG Officers can submit event requests.');return}const title=$('#et').value.trim(),date=$('#ed').value,body=$('#edesc').value.trim(),scope=document.querySelector('input[name=sc]:checked').value,programCode=scope==='prog'?$('#ep').value:'';if(!title||!body||!date){alert('Please enter an event title, description, and date.');return}if(scope==='prog'&&!programCode){alert('Select a program for this program-specific event.');return}const payload={action:'submit-request',type:'Event',title,body,date,time:$('#etm').value,location:$('#el').value.trim()||'TBA',scope,programCode,category:$('#ecat').value,image:eventImageData};try{await backendRequest('api/campus-data.php','POST',payload);await loadCampusDataFromBackend()}catch(error){alert(error.message);return}eventImageData='';alert('Submitted to OSA for approval.');go('o-requests')}
function cats(arr,sel){return '<option value="">All categories</option>'+[...new Set(arr.map(a=>a.cat))].map(c=>`<option ${c==sel?'selected':''}>${c}</option>`).join('')}
function list(){
 const isUni=route=='university',src=isUni?uni:prog,t=(isUni?q.uni:q.prog).toLowerCase(),c=isUni?q.unic:q.progc;
 const r=src.filter(a=>(isUni||a.cat==myProgramCode())&&(!c||a.cat==c)&&(a.title+a.desc).toLowerCase().includes(t));
 $('#list').innerHTML=(isUni?`<div class="row" style="color:var(--mut);margin-bottom:12px"><span>Showing ${r.length} announcements</span><span>Newest first ▾</span></div>`:'')+
  (r.length?r.map(a=>ann(a,isUni?[['Like',''],['Love',''],['Star','']]:[['Like',''],['Heart','']],!isUni&&a.ev)).join(''):'<div class="empty">No announcements found.</div>');
}
async function toggle(id,l){try{await backendRequest('api/campus-data.php','POST',{action:'engagement',type:'announcement',id,value:l});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}render(true);if(openId)openAnn(openId)}
function openAnn(id){openId=id;const a=[...uni,...prog].find(x=>x.id==id),u=id<10;$('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" onclick="event.stopPropagation()"><div class="meta"><span class="tag">${a.cat}</span>${a.date}</div><h2 style="margin:10px 0">${esc(a.title)}</h2><p style="color:var(--mut)">${esc(a.desc)}</p><button class="btn" style="margin-top:20px" onclick="closeM()">Close</button></div></div>`}
function closeM(){openId=null;$('#modal').innerHTML=''}
async function openStudentQr(){if(role!='student')return;try{const data=await backendRequest('api/student-qr.php');$('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" style="text-align:center" onclick="event.stopPropagation()"><h2>Attendance QR</h2><p class="sub">${esc(user.name)} • ${esc(user.id)}</p><div id="studentQrCode" class="student-qr-code" style="display:inline-block;padding:12px;background:#fff;max-width:100%"></div><p class="sub">Show this personal QR to an ORG or USG officer at the event to record your attendance. Keep your screen bright and avoid glare.</p><button class="btn" onclick="closeM()">Close</button></div></div>`;new QRCode($('#studentQrCode'),{text:data.code,width:320,height:320,colorDark:'#0E2259',colorLight:'#FFFFFF',correctLevel:QRCode.CorrectLevel.M})}catch(error){alert(error.message)}}
async function openEventQr(eventId){
 if(role!=='superadmin'){alert('Event QR display is reserved for Super Admin.');return}
 try{
  const data=await backendRequest(`api/event-qr.php?eventId=${encodeURIComponent(eventId)}`);
  $('#modal').innerHTML=`<div class="ov" onclick="closeM()"><div class="card box" style="text-align:center" onclick="event.stopPropagation()"><h2>Event QR</h2><p class="sub">${esc(data.event)}</p><div id="eventQrCode" style="display:inline-block;padding:12px;background:#fff"></div><p class="sub">Do not use this code for attendance. ORG or USG officers record attendance by scanning each student’s personal Attendance QR.</p><button class="btn" onclick="closeM()">Close</button></div></div>`;
  new QRCode($('#eventQrCode'),{text:data.code,width:240,height:240,colorDark:'#0E2259',colorLight:'#FFFFFF',correctLevel:QRCode.CorrectLevel.M});
 }catch(error){alert(error.message)}
}
let qrStream=null,qrScanTimer=null,qrCanvas=null,qrContext=null,qrStartToken=0;
function setQrScanStatus(message){const status=$('#qrScanStatus');if(!status)return;status.textContent=message;status.style.display=message?'block':'none'}
function stopQrScanner(){qrStartToken++;if(qrScanTimer){clearTimeout(qrScanTimer);qrScanTimer=null}if(qrStream){qrStream.getTracks().forEach(track=>track.stop());qrStream=null}const video=$('#qrVideo'),stopButton=$('#stopEventQrScanner');if(video){video.pause();video.srcObject=null;video.style.display='none'}if(stopButton)stopButton.style.display='none';setQrScanStatus('')}
async function startQrScanner(){
 if(qrStream)return;
 if(!isOff()){alert('Only ORG and USG officers can scan student Attendance QR codes.');return}
 const video=$('#qrVideo'),eventSelect=$('#scanEvent')||$('#attEvent');
 if(!video||!eventSelect||!eventSelect.value){alert('Select an approved event before scanning.');return}
 if(typeof jsQR!='function'){alert('The local QR scanner could not be loaded. Reload Campus Link and try again.');return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert('Camera access is unavailable. Open Campus Link on localhost or HTTPS and allow camera access.');return}
 const startToken=++qrStartToken;
 setQrScanStatus('Starting camera…');
 try{
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
  if(startToken!==qrStartToken||!video.isConnected){stream.getTracks().forEach(track=>track.stop());return}
  qrStream=stream;video.muted=true;video.autoplay=true;video.playsInline=true;video.srcObject=stream;video.style.display='block';const stopButton=$('#stopEventQrScanner');if(stopButton)stopButton.style.display='inline-flex';await video.play();
  if(startToken!==qrStartToken)return;
  qrCanvas=document.createElement('canvas');qrContext=qrCanvas.getContext('2d',{willReadFrequently:true});
  if(!qrContext)throw new Error('Could not initialize the camera image reader.');
  setQrScanStatus('Camera ready. Center the full student Attendance QR, move close enough for it to fill much of the preview, avoid glare, and hold steady.');
  scanQrFrame(startToken);
 }catch(error){
  if(startToken!==qrStartToken)return;
  stopQrScanner();
  const message=error.name==='NotAllowedError'||error.name==='PermissionDeniedError'
   ?'Camera access is blocked. In Chrome or Edge, open Site settings for localhost, set Camera to Allow, and reload Campus Link.'
   :error.name==='NotFoundError'
    ?'No camera was found. Connect a camera and try again.'
    :error.name==='AbortError'
     ?'Camera startup was interrupted. Allow camera access for localhost and close any other app using the camera, then try again.'
    :'Could not start the camera: '+error.message;
  alert(message);
 }
}
async function scanQrFrame(startToken){
 if(!qrStream||startToken!==qrStartToken)return;
 const video=$('#qrVideo');if(!video||!video.isConnected)return;
 try{
  if(video.readyState>=2&&video.videoWidth&&video.videoHeight){
   if(qrCanvas.width!=video.videoWidth||qrCanvas.height!=video.videoHeight){qrCanvas.width=video.videoWidth;qrCanvas.height=video.videoHeight}
   qrContext.drawImage(video,0,0,qrCanvas.width,qrCanvas.height);
   const image=qrContext.getImageData(0,0,qrCanvas.width,qrCanvas.height),code=jsQR(image.data,image.width,image.height,{inversionAttempts:'attemptBoth'});
   if(code){
    const qrData=code.data.trim();
    if(!/^campus-link:student:[a-f0-9]{64}$/i.test(qrData)){
     const eventQr=/^campus-link:event:/i.test(qrData);
     setQrScanStatus(eventQr?'Event QR detected. Officers need the student’s personal Attendance QR; scanning continues.':'QR detected, but it is not a student Attendance QR. Keep the student’s My Attendance QR centered; scanning continues.');
     qrScanTimer=setTimeout(()=>scanQrFrame(startToken),250);
     return
    }
    setQrScanStatus('Student QR found. Recording attendance…');
    await processQrAttendance(qrData);
    return
   }
  }
  qrScanTimer=setTimeout(()=>scanQrFrame(startToken),100);
 }catch(error){
  if(startToken!==qrStartToken)return;
  stopQrScanner();alert('The camera could not read a QR code: '+error.message)
 }
}
async function processQrAttendance(code){if(!isOff()){alert('Only ORG and USG officers can record event attendance.');return}const eventSelect=$('#scanEvent')||$('#attEvent'),eventId=Number(eventSelect?.value);stopQrScanner();try{const data=await backendRequest('api/campus-data.php','POST',{action:'record-attendance',eventId,code});await loadCampusDataFromBackend();alert(`Attendance recorded for ${data.student.name}.`)}catch(error){alert(error.message)}render()}
async function refreshAttendance(){attendanceFilters.program=$('#fp')?.value||'';attendanceFilters.section=$('#fs')?.value||'';attendanceFilters.date=$('#attendanceDate')?.value||'';try{await loadCampusDataFromBackend()}catch(error){alert('Could not refresh attendance: '+error.message);return}render()}
async function setInt(id,v){try{await backendRequest('api/campus-data.php','POST',{action:'engagement',type:'event',id,value:v});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}render(true)}
async function removeAnnouncement(id){if(role!='superadmin')return;if(!confirm('Remove this announcement?'))return;try{await backendRequest('api/campus-data.php','DELETE',{id});await loadCampusDataFromBackend()}catch(error){alert(error.message);return}render()}
async function login(){
 if(loginInProgress)return;
 const identifier=($('#u').value||'').trim(),password=$('#p').value;
 if(!identifier||!password){alert('Enter your ID or username and password.');return}
 loginInProgress=true;
 const button=$('#signInButton');
 if(button){button.disabled=true;button.innerHTML='<span class="login-button-spinner" aria-hidden="true"></span>Signing in…'}
 let data;
 try{
  data=await backendRequest('api/login.php','POST',{identifier,password});
 }catch(error){loginInProgress=false;if(button){button.disabled=false;button.textContent='Sign in'}alert(error.message);return}
 applyBackendSession(data.user);
 try{await loadBackendData()}catch(error){console.error('Could not load database records after sign-in.',error);alert('Signed in, but some database records could not be loaded: '+error.message)}
 const destination=data.user.must_change_password?'change-password':data.user.role=='student'?'home':data.user.role=='faculty'?'a-dash':data.user.role=='superadmin'?'sa-dash':data.user.role=='osa'?'osa-dash':'o-dash';
 await showLoginTransition(data.user.name,destination);
 loginInProgress=false;
}
async function showLoginTransition(name,destination){
 const overlay=document.createElement('div');
 overlay.className='login-transition';
 overlay.setAttribute('role','status');
 overlay.setAttribute('aria-live','polite');
 overlay.innerHTML=`<div class="login-transition__content"><div class="login-transition__emblem">${ic('uni')}</div><span class="login-transition__eyebrow">USTP JASAAN • CAMPUS LINK</span><h2>Welcome, ${esc(name||'Campus Link')}</h2><p>Preparing your campus workspace</p><div class="login-transition__progress" aria-hidden="true"><span></span></div><span class="login-transition__hint">Connecting you to what matters</span></div>`;
 document.body.appendChild(overlay);
 requestAnimationFrame(()=>overlay.classList.add('is-visible'));
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 await new Promise(resolve=>setTimeout(resolve,reducedMotion?420:1050));
 go(destination);
 overlay.classList.add('is-leaving');
 await new Promise(resolve=>setTimeout(resolve,reducedMotion?0:340));
 overlay.remove();
}
async function finishPasswordChange(){
 const password=$('#newp').value,confirmation=$('#confirmNewp').value;
 if(password.length<8){alert('Your new password must be at least 8 characters.');return}
 if(password!==confirmation){alert('The passwords do not match.');return}
 let response,data;
 try{
  response=await fetch('api/change-password.php',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({password,confirmation})});
  data=await response.json();
 }catch(error){console.error('Could not complete the password-change request.',error);alert('Could not read a response from the backend. Check XAMPP and try again.');return}
 if(!response.ok||!data.ok){alert(data.error||'Could not update the password.');return}
 if(activeStudent)activeStudent.mustChangePassword=false;
 if(activeFaculty)activeFaculty.mustChangePassword=false;
 if(activeStaffAccount)activeStaffAccount.mustChangePassword=false;
 alert('Your password has been updated.');
 go(role=='student'?'home':role=='faculty'?'a-dash':role=='superadmin'?'sa-dash':role=='osa'?'osa-dash':'o-dash');
}
function render(keep){
 stopQrScanner();
 const r=route,v=views[r]||views.login;
 const y=scrollY,f=document.activeElement&&document.activeElement.id;
 $('#app').innerHTML=v();
 if(r=='sa-students'&&studentAccountTab=='add')sum();
 if(r=='university'||r=='program')list();
 applyPageSearch();
 if(keep){scrollTo(0,y)}
}
function applyPageSearch(){const term=pageSearch.trim().toLowerCase();document.querySelectorAll('.am .item,.am .ai,.am tbody tr,.am [data-searchable],main .item,main .ai,main tbody tr,main [data-searchable]').forEach(element=>{element.style.display=!term||element.innerText.toLowerCase().includes(term)?'':'none'})}
async function backendRequest(url,method='GET',body){
 const options={method,credentials:'same-origin'};
 if(body!==undefined){options.headers={'Content-Type':'application/json'};options.body=JSON.stringify(body)}
 const response=await fetch(url,options),data=await response.json();
 if(!response.ok||!data.ok)throw new Error(data.error||`Request failed (${response.status})`);
 return data;
}
async function loadProgramsFromBackend(){
 const data=await backendRequest('api/programs.php');
 const programs=data.programs.map(program=>({code:program.code,name:program.name,campus:program.campus,students:Number(program.students)}));
 PROGRAMS.splice(0,PROGRAMS.length,...programs);
 progs.splice(0,progs.length,...programs.map(program=>({c:program.code,n:program.name,l:program.campus,s:program.students})));
 Object.keys(D).forEach(code=>delete D[code]);
 programs.forEach(program=>{D[program.code]=program.campus});
}
async function loadAdminUsersFromBackend(){
 const data=await backendRequest('api/admin-users.php');
 studentAccounts.splice(0,studentAccounts.length,...data.students.map(account=>({
  id:account.identifier,name:account.name,email:account.email||'',phone:account.phone||'',
  program:account.program||'',programCode:account.program_code||'',year:account.year||'',
  section:account.section||'',gender:account.gender||'',active:account.active,
  mustChangePassword:account.must_change_password,dbId:account.id
 })));
 saAdmins.splice(0,saAdmins.length,...data.staff.map(account=>({
  id:account.id,e:account.identifier,n:account.name,phone:account.phone||'',
  r:account.role=='faculty'?'Faculty':account.role.toUpperCase(),
  campus:account.campus||'USTP Jasaan',department:account.department||'',
  a:account.active?1:0,mustChangePassword:account.must_change_password
 })));
 roster.splice(0,roster.length,...studentAccounts.map(account=>({
  id:account.id,n:account.name,p:account.program,d:'USTP Jasaan',y:account.year,section:account.section
 })));
}
async function loadCampusDataFromBackend(){
 const data=await backendRequest('api/campus-data.php');
 if(Array.isArray(data.roster)){
  roster.splice(0,roster.length,...data.roster.map(student=>({
   id:student.id,n:student.name,p:student.program,d:student.campus,y:student.year,section:student.section
  })));
 }else if(role!='superadmin'){
  roster.splice(0,roster.length);
 }
 uni.splice(0,uni.length,...data.universityAnnouncements);
 prog.splice(0,prog.length,...data.programAnnouncements);
 annA.splice(0,annA.length,...data.announcementCards);
 progA.splice(0,progA.length,...data.programCards);
 events.splice(0,events.length,...data.events);
 requests.splice(0,requests.length,...data.requests);
 eventAttendance.splice(0,eventAttendance.length,...data.attendance);
 attendanceRosterCounts.splice(0,attendanceRosterCounts.length,...(data.attendanceRosterCounts||[]).map(item=>({
  programCode:item.programCode,section:item.section,campus:item.campus,count:Number(item.count)
 })));
 if(role=='student'){
  const attendedEvents=new Set(eventAttendance.map(record=>record.eventId));
  events.forEach(event=>{if(attendedEvents.has(event.id))event.status='Attended'});
 }
 attendanceExpected=data.studentCount;
 logs.splice(0,logs.length,...data.logs);
 Object.keys(interest).forEach(id=>delete interest[id]);
 Object.keys(react).forEach(id=>delete react[id]);
 data.engagement.forEach(item=>{
  if(item.content_type=='event')interest[item.content_id]=item.value;
  else{react[item.content_id]=react[item.content_id]||{};react[item.content_id][item.value]=true}
 });
 scans.splice(0,scans.length,...data.attendance.filter(record=>record.role=='Student').map(record=>[
  record.name,record.program,record.section,record.time,'',record.late,record.eventId,record.scannedAt
 ]));
}
async function loadBackendData(){
 await loadProgramsFromBackend();
 if(role=='superadmin')await loadAdminUsersFromBackend();
 await loadCampusDataFromBackend();
}
function applyBackendSession(account){
 role=account.role=='faculty'?'admin':account.role=='org'?'orgofficer':account.role=='usg'?'usg':account.role=='osa'?'osa':account.role=='superadmin'?'superadmin':'student';
 people[role].name=account.name;people[role].id=account.identifier;
 activeStudent=null;activeFaculty=null;activeStaffAccount=null;
 if(role=='student'){
  activeStudent={id:account.identifier,name:account.name,program:account.program||'',active:true,mustChangePassword:account.must_change_password};
  user.name=account.name;user.id=account.identifier;user.program=account.program||'';user.dept='USTP Jasaan Campus';
 }
 if(role=='admin')activeFaculty={e:account.identifier,n:account.name,r:'Faculty',department:account.department||'',mustChangePassword:account.must_change_password};
 if(role=='orgofficer'||role=='usg')activeStaffAccount={e:account.identifier,n:account.name,r:role=='orgofficer'?'ORG':'USG',mustChangePassword:account.must_change_password};
 if(role=='osa')activeStaffAccount={e:account.identifier,n:account.name,r:'OSA',mustChangePassword:account.must_change_password};
 if(role=='superadmin')people.superadmin.name=account.name;
}
async function restoreBackendSession(){
 let data;
 try{
  data=await backendRequest('api/session.php');
 }catch(error){console.error('Could not restore the server session.',error);render();return}
 if(data.authenticated){
  applyBackendSession(data.user);
  try{await loadBackendData()}catch(error){console.error('Could not load database records for the current session.',error);alert('Signed in, but some database records could not be loaded: '+error.message)}
  route=data.user.must_change_password?'change-password':role=='student'?'home':role=='admin'?'a-dash':role=='superadmin'?'sa-dash':role=='osa'?'osa-dash':'o-dash';
 }
 render();
}
function go(r){
 if(['a-att','a-ledger','adminatt'].includes(r)&&!isOff()){alert(role==='admin'?'Attendance tools are not available to faculty.':'Only ORG and USG officers can access attendance tools.');return}
 if(r==='o-event-request'&&!isOff()){alert('Only ORG and USG officers can request events.');return}
 stopQrScanner();
 if(r=='login'){
  fetch('api/logout.php',{method:'POST',credentials:'same-origin'}).catch(error=>console.error('Could not end the server session.',error));
  role='student';activeStudent=null;activeFaculty=null;activeStaffAccount=null;
 }
 if(r=='a-events'||r==='o-event-request')eventImageData='';
 route=r;pageSearch='';closeM();render();scrollTo(0,0)
}
restoreBackendSession();
