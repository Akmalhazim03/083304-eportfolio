// The home page is assembled from editable chapters and lists.
const gallery = [
 ['portrait','Portrait','Formal portrait in a suit and tie'],
 ['filmteam','Warkah Pusaka','The team at the short film exhibition booth'],
 ['senivasi','SENIVASI','Akmal holding the Creative Tourism runner-up award'],
 ['childhood','Growing up','A childhood photograph with a school bag'],
 ['deer','An unexpected co-star','A selfie with two deer'],
 ['diploma','Graduation','Diploma graduation at UniSZA'],
 ['crest','Industry','At a CREST industry event'],
 ['hackathon','Joki Dek','Team photo at the 2024 weekend hackathon'],
 ['mdec','Freelancing','Group at the MOHE–MDEC Global Outsourcing Talent programme'],
 ['bootcamp','Boot camp','A group holding certificates at a boot camp'],
 ['poster','Film artwork','Warkah Pusaka theatrical poster'],
 ['night','After hours','Evening group photo beside a motorcycle'],
 ['stage','On stage','A UniSZA delegation at DICE'],
 ['announcement','University news','UniSZA congratulates Nusa Atma on second place for Warisan Ritma'],
 ["mobility", "International student mobility", "Participants in the summer course at UMTAS in Tasikmalaya"],
 ["parliament", "Parlimen Mahasiswa UniSZA", "Akmal at the student parliament session on 22–23 May 2026"],
 ["unpad", "Universitas Padjadjaran", "Akmal at the Faculty of Mathematics and Natural Sciences, Universitas Padjadjaran"],
 ["delegation", "PMFIK in Tasikmalaya", "Five PMFIK delegates at the international summer course"],
 ["flags", "Universitas Padjadjaran", "Akmal in front of the university flags at UNPAD"],
 ["sembang", "Sembang Santai · UniSZA", "Group photograph with YB Dato’ Seri Diraja Dr. Zambry Abd Kadir"],
 ["zambry", "With Dr. Zambry Abd Kadir", "Selfie with YB Dato’ Seri Diraja Dr. Zambry Abd Kadir at Sembang Santai"],
 ["wazuh-events", "Wazuh · AIS test events", "Wazuh lists rejected authentication under rule 100102 at level 10 and accepted authentication under rule 100101 at level 3"],
 ["wazuh-dashboard", "Wazuh · Threat Hunting", "Monitoring overview with alert levels, agent activity and MITRE ATT&CK categories"],
 ["agm", "PMFIK · Annual general meeting", "Committee members with certificates at the AGM"],
 ["outreach", "Future Leaders · School outreach", "Students and facilitators gathered at a school"],
 ["committee", "PMFIK · The committee", "PMFIK members posing together in a classroom"],
 ["sports", "PMFIK · Sports day", "A group gathering on an indoor sports court"],
 ["google", "Google · Kuala Lumpur", "PMFIK visitors holding the colourful Google logo"]
];
const image = (n,c='') => '<button class="image '+c+'" data-photo="'+n+'" aria-label="Enlarge '+gallery[n][1]+'"><img loading="lazy" src="images/'+gallery[n][0]+'.webp" alt="'+gallery[n][2]+'"></button>';

const framePhoto = (n, label, cls='') => '<figure class="'+cls+'">'+image(n)+'<figcaption>'+label+'</figcaption></figure>';
const events = [
 ['Leadership','2025–26','PMFIK · Honorary Treasurer','I monitored income and spending across a session in which I joined more than 20 programmes. My hardest decision was how much we could commit to one event while keeping enough for the next.'],
 ['Leadership','2024–25','PMFIK · Head of Multimedia','I led the media team for Persatuan Mahasiswa Fakulti Informatik dan Komputeran and coordinated design work for faculty events.'],
 ['Leadership','2025–26','MPP · Multimedia Secretariat','My work on Parlimen Mahasiswa UniSZA, Moh Ngail, STAR and LEAD-SZA included cameras, event coverage and public address systems.'],
 ['Leadership','2023','Esports UniSZA · Working Secretary','I supported committee administration, meeting records and communication.'],
 ['Outreach','2025–26','IT4U 15.0 · Assistant Director','At UniSZA we introduced AI and robotics to 200+ participants from 10+ schools in Besut. The programme received recognition from PPD Besut.'],
 ['Outreach','2025–26','Jejak Kasih · Facilitator','I joined PMFIK’s visit to an orphanage in Kuala Terengganu as a facilitator.'],
 ['Outreach','Media','Kembara Digital Perhentian','I covered a visit to a school on Pulau Perhentian where our team taught robotics and AI through hands-on activities.'],
 ['Outreach','2024','SDG Young Educator Challenge','I edited educational videos about the Sustainable Development Goals, including sustainable cities and communities.'],
 ['Outreach','Pitcher','Langur Project Penang','I learned about langur conservation and presented the project to an audience.'],
 ['Visits','2026','International Summer Course · Indonesia','From 25 April to 1 May I represented the faculty through PMFIK at UNPAD in Bandung and UMTAS in Tasikmalaya.'],
 ['Visits','PMFIK','Google Industry Visit · Kuala Lumpur','Visiting Google and learning about AI gave me a sense of the scale of a global technology company.'],
 ['Campus','Treasurer','Finance for student programmes','Unity Sport, SmartThink Olympiad, Capture The Flag, Jualan Ambang Tahun Baru, Pek Makanan Prihatin, Grab N Go Breakie and Alumni Inspire Talk.'],
 ['Campus','Media','Sport and culture','I supported media work for SUFIK and Raya Sarong.'],
 ['Campus','2024','SCUTTLE Hackathon · Top 5','I represented UniSZA as a designer and our team reached the national top five.']
];

const skills = {
 'Security':'Wireshark 2|Kali Linux 4|Linux 3|Wazuh 3|SIEM 3|Cryptography 3|Network security 2|Vulnerability assessment 3|Software testing 2|Incident response 2|Log analysis 3|Digital forensics 2',
 'Networking':'Cisco Packet Tracer 4|TCP/IP 3|Routing and switching 3|VLAN 4|Firewalls 3|Network troubleshooting 3',
 'Code':'Python 2|Java 3|C++ 1|HTML 2|CSS 2|JavaScript 1|PHP 2|SQL 2',
 'Tools':'GitHub 4|VS Code 4|VirtualBox 3|Streamlit 3|Arduino 4|Wokwi 4',
 'Creative':'Photoshop 4|Illustrator 4|Premiere Pro 3|After Effects 3|Animate 3|Lightroom 3|Maya 3|Canva 5|CapCut 5|Blender 3|Figma 3',
 'Professional':'Leadership 3|Teamwork 5|Communication 3|Problem solving 4|Financial management 4|Project management 5|Critical thinking 5|Time management 4|Adaptability 5|Creativity 5',
 'Languages':'Bahasa Melayu 5|English 4|Japanese 3'
};
const credentials = {
 'Google · Cybersecurity, 2026':[
 'Foundations of Cybersecurity|OURUMVO47PDK','Play It Safe: Manage Security Risks|P0E4K7ITE92B','Connect and Protect: Networks and Network Security|S18LEWYDZ9Y7','Tools of the Trade: Linux and SQL|TLZ13R68KLXN','Assets, Threats, and Vulnerabilities|X2GLIPFEDIW6','Sound the Alarm: Detection and Response|ZWMFYE1T5NSM','Automate Cybersecurity Tasks with Python|D4A8FUYSWX6G','Put It to Work: Prepare for Cybersecurity Jobs|NH55TVWXGNRE'],
 'Google · AI and prompting, 2026':[
 'Google Prompting Essentials Specialization|AF64D52QA02X','Start Writing Prompts like a Pro|PLMIOLUKVK9Y','Design Prompts for Everyday Work Tasks|0Q00Q468ZA5G','Speed Up Data Analysis and Presentation Building|MUPEUNVSJ8EJ','Use AI as a Creative or Expert Partner|YL0PAXEZVJ4S','Use AI Responsibly|IV5IXRKEGK3Y','Introduction to AI|R69M8FIN6ZT1','Accelerate Your Job Search with AI|GANEKRTIJX1D'],
 'Networking, testing and security':[
 'Cisco Networking Academy · CCNA: Switching, Routing, and Wireless Essentials (course completion, Sep 2026)|2642b82a-b9b2-42cb-bdcd-5d15f7248fcf','Malaysia Testing Cup · Participation, Malaysia Software Testing Board (Nov 2026)|136591862','The Open University · Network Security','The Open University · Information Security','The Open University · Gamified Intelligent Cyber Aptitude and Skills Training (GICAST)'],
 'Languages and digital skills':[
 'JLPT · Japanese N3','EF SET · English C2, 71/100 (Mar 2024)','MyDIGITAL · Understanding Digital Transformation (Oct 2026)|P9SMKAS8PUX7','MyDIGITAL and Intel · AI Appreciate (Apr 2024)|WRRKLRSTR2','MyDIGITAL and Intel · AI Aware (Apr 2024)|WRRKLRSTR1']
};
const filters = (id,list) => '<div class="filters" id="'+id+'">'+list.map((x,i)=>'<button aria-pressed="'+(i===0)+'">'+x+'</button>').join('')+'</div>';
document.querySelector('#chapters').innerHTML = `
<section id="work" class="sheet">
 <small>01 &nbsp; / &nbsp; Projects and awards</small>
 <h2>Selected <i>work.</i></h2>
 <article class="spread" id="film">
  <div class="duo">${image(1)}${image(10)}</div>
  <div><small>01.01 &nbsp; / &nbsp; Film editing</small>
  <h3>Warkah Pusaka</h3>
  <p class="lead">An old book. A grandfather’s shadow. A wayang kulit performance that should have ended years ago.</p>
  <p>I edited this Malay heritage short film with Nusa Atma. The challenge was deciding when to let the audience see what Ahboi sees, and when to leave the mystery in the shadows.</p>
  <p><b>Gold Award · Top 3 in Short Film</b><br>DICE 4.0, Festival of Idea · PICC, Putrajaya<br>17–19 November 2026</p>
  <a class="cta" href="https://youtu.be/19UMs-PQ6v0">▶ &nbsp; Watch on YouTube ↗</a></div>
 </article>
 <article class="spread reverse" id="warisan">
  ${image(2,'tall')}
  <div><small>01.02 &nbsp; / &nbsp; Lead designer</small><h3>Warisan Ritma</h3>
  <p class="lead">Eight districts of Terengganu, one board and a turtle to guide the way.</p>
  <p>I led design for Nusa Atma’s heritage board game. We combined augmented reality with local traditions, from squid jigging in Marang to spinning tops in Hulu Terengganu. The companion comic, <i>Lapan Petak Si Penyu</i>, turns each district into an episode.</p>
  <p><b>Second place · Creative Tourism</b><br>SENIVASI · Kota Kinabalu, Sabah · 2–3 December 2026</p>
  <div class="links"><a href="https://sites.google.com/view/citrakala-officialstore">Explore the project ↗</a><button data-photo="13">UniSZA announcement ↗</button></div></div>
 </article>
</section>
<section class="ink spread" id="ais">
 <div class="radar" aria-hidden="true"><span>01</span><span>02</span><span>03</span></div>
 <div><small>01.03 &nbsp; / &nbsp; Individual degree project · In development</small>
 <h3>Can I trust a vessel’s message?</h3>
 <p><b>Smart Port Vessel Tracking Security Using ML-DSA-Based AIS Verification and SIEM-Based Security Monitoring</b></p>
 <p>My Python prototype generates Automatic Identification System (AIS) messages. The sender signs the data with ML-DSA-44 and the receiver checks the signature. In a local test, changing the signed data caused verification to fail.</p>
 <p>I tested TCP/IP transport and displayed three simulated vessels in Streamlit. I also sent test events to Wazuh. Next, I plan to compare signature size and verification time against ECDSA. The animated radar is illustrative. No live maritime data is used.</p>
 <div class="links"><a class="cta" href="#lab">View lab evidence ↓</a><a href="career.html#selected">SOC investigation ↗</a></div></div>
</section>
<section class="lab ink" id="lab">
 <small>01.03 / Research notebook &nbsp; · &nbsp; 14 December 2026</small>
 <h3>From a test log to a Wazuh alert</h3>
 <div class="labgrid">
  <div>
   <p>For this logging test, I generated two sample authentication events. Filtering Wazuh by <code>rule.groups: ais_pys</code> returned both records.</p>
   <dl class="results">
    <dt>Accepted</dt><dd>Rule 100101 · Level 3</dd>
    <dt>Rejected</dt><dd>Rule 100102 · Level 10</dd>
   </dl>
   <p>The higher level helps me find the rejection first. The test confirms that Wazuh can distinguish the two log entries. It does not measure detection accuracy or vessel throughput.</p>
  </div>
  ${framePhoto(21,'01 &nbsp; / &nbsp; AIS-PYS-Windows · Filtered Events view','screen')}
 </div>
 <div class="labgrid secondary">
  ${framePhoto(22,'02 &nbsp; / &nbsp; Wazuh · Threat Hunting overview','screen')}
  <div><h4>Two views, different questions</h4><p>The dashboard shows broader activity from the monitored agents. I use it to spot patterns, then open the filtered Events view to check individual rules. The dashboard total includes activity outside the AIS test.</p></div>
 </div>
</section>
<section class="sheet pair">
 <article><small>01.04 &nbsp; / &nbsp; Solo diploma project · Grade A</small>
 <h3>EDUMATH</h3><p>I built an educational game for Year 1–3 pupils who need extra support with maths. I used Adobe Animate, Illustrator, Photoshop and Maya to combine movement, sound and video so learners could follow a concept in several ways.</p></article>
 <article id="testing"><small>01.05 &nbsp; / &nbsp; Software testing · 14 Nov 2026</small>
 <h3>Meja Marmar</h3><p>My partner and I competed as CloverX in World Best Tester. I supported testing as we identified around 20 bugs and placed <b>76th of 351 teams</b>. One diner could view another diner’s tray, yet the separate receipt check passed. That distinction changed how I write up a finding.</p>
 <details><summary>Read the test note</summary>Team plan MEJ-TP-001 · MM-05. Expected access was limited to the owner. We observed another diner’s sent tray. This finding applies to the tested tray view only.</details></article>
</section>
<section id="about" class="sheet">
 <small>02 &nbsp; / &nbsp; Biography</small><h2>From <i>Aichi.</i></h2>
 <div class="spread">${image(5,'tall')}
 <div><p class="lead">I grew up in Aichi, Japan. In Malaysia, I found my way into computing through design.</p>
 <p>Photoshop has been my favourite tool since I started designing in 2020. After my multimedia diploma, I chose a subject that felt unfamiliar. Cryptography is now both my favourite class and the one I find hardest.</p>
 <h4>2016–2020 · JENAN</h4>SM Sultan Abdul Halim · SPM 2020 · Silver in art, PPD Kubang Pasu.
 <h4>2021–2024 · UniSZA</h4>Diploma Teknologi Maklumat (Multimedia) · CGPA 3.51/4.00 · Dean’s List five times.
 <h4>2024–2027 · UniSZA, Besut</h4>Ijazah Sarjana Muda Sains Komputer (Keselamatan Rangkaian Komputer) dengan Kepujian · Semester 5 · Current CGPA 3.30/4.00 · Expected graduation 2027.
 </div></div>
 <blockquote>“A jack of all trades is a master of none, but oftentimes better than a master of one.”</blockquote>
 <article id="experience" class="spread reverse">${image(6,'tall')}
 <div><small>02.01 &nbsp; / &nbsp; Industry experience</small>
 <h3>Design at USM</h3>
 <p>I joined the Aerospace Business Unit at Universiti Sains Malaysia, Nibong Tebal, as a graphic design intern from October 2023 to March 2024. I handled social media, photography, video editing and event equipment. For the ABU convocation, I was the main designer and also worked on the PA system.</p>
 <p>Representing ABU at CREST’s upskilling grant event helped me learn how to speak with people outside academia. Through ABU, I met industry representatives from Samtec, Honda, Western Digital and Boeing. I continue to design for ABU on a freelance basis.</p>
 <h4>Independent work · Since 2023</h4>I’ve designed for lecturers, friends and clients in the US and China through Freelancer.com. Working across time zones taught me to check the brief before opening Photoshop.</div></article>
</section>
<section id="archive" class="ink">
 <small>03 &nbsp; / &nbsp; Leadership and events</small><h2>Beyond <i>class.</i></h2>
 <div class="pair"><p class="lead">From balancing a society’s accounts to keeping the sound running at a student parliament.</p><p>I’ve worked in finance, media and administration. On some days I was behind a camera. On others I had to stand in front of the team and explain what we could afford.</p></div>
 <nav class="journalnav" aria-label="Photo stories"><a href="#sembang">Sembang Santai ↓</a><a href="#indonesia">Indonesia ↓</a><a href="#pmfik">PMFIK ↓</a><a href="#records">Event list ↓</a></nav>
 <article id="sembang" class="story">
  <small>03.01 / UniSZA &nbsp; · &nbsp; Sembang Santai</small>
  <h3>A conversation on campus</h3>
  <p class="lead">Two moments from Sembang Santai with YB Dato’ Seri Diraja Dr. Zambry Abd Kadir.</p>
  <div class="frames encounter">
   ${framePhoto(19,'01 / The group photograph')}
   ${framePhoto(20,'02 / A selfie with Dr. Zambry')}
  </div>
 </article>
 <article id="indonesia" class="story">
  <small>03.02 / International mobility &nbsp; · &nbsp; 25 April – 1 May 2026</small>
  <h3>Seven days in <i>Indonesia.</i></h3>
  <p class="lead">I represented my faculty through PMFIK at Universitas Padjadjaran and Universitas Muhammadiyah Tasikmalaya.</p>
  <div class="frames travel">
   ${framePhoto(18,'01 / The flags at UNPAD')}
   ${framePhoto(16,'02 / Faculty of Mathematics and Natural Sciences')}
   ${framePhoto(17,'03 / PMFIK delegates at UMTAS')}
   ${framePhoto(14,'04 / International Student Mobility Summer Course Series')}
  </div>
 </article>
 <article id="pmfik" class="story">
  <small>03.03 / Student leadership &nbsp; · &nbsp; 2025–2026</small>
  <h3>Inside <i>PMFIK.</i></h3>
  <p class="lead">One committee, a year of events. I served as honorary treasurer and also worked with the MPP multimedia team at university events.</p>
  <div class="frames campus">
   ${framePhoto(25,'01 / The PMFIK team')}
   ${framePhoto(23,'02 / Annual general meeting')}
   ${framePhoto(27,'03 / Google Industry Visit · Kuala Lumpur')}
   ${framePhoto(15,'04 / MPP · Parlimen Mahasiswa, 22–23 May')}
   ${framePhoto(24,'05 / School outreach · Future Leaders')}
   ${framePhoto(26,'06 / On the indoor court')}
  </div>
 </article>
 <div class="story" id="records"><small>03.04 / Programme index</small><h3>Roles and events</h3></div>
 ${filters('eventfilters',['All','Leadership','Visits','Outreach','Campus'])}
 <div id="events">${events.map(([group,year,name,desc],i)=>'<details data-group="'+group+'" '+(i===0?'open':'')+'><summary><small>'+year+'</small>'+name+'</summary><p>'+desc+'</p></details>').join('')}</div>
 <h3 class="album">Photo journal</h3><p>Open a frame to see the original in colour.</p>
 <div class="gallery">${[3,4,7,8,9,11,12,13].map(n=>image(n)).join('')}</div>
</section>
<section class="sheet" id="skills">
 <small>04 &nbsp; / &nbsp; Skills and credentials</small><h2>My <i>toolkit.</i></h2>
 <p>Self-assessment · 1 beginner, 2 basic, 3 intermediate, 4 advanced, 5 expert.</p>
 ${filters('skillfilters',Object.keys(skills))}
 <div class="ratings"></div>
 <h3 class="album">Training &amp; recognition</h3>
 <p><a href="https://www.coursera.org/account/accomplishments/specialization/EOJB6J5AW9OM">Google Cybersecurity Professional Certificate ↗</a></p>
 ${Object.entries(credentials).map(([group,items])=>'<details><summary>'+group+'</summary><ul>'+items.map(entry=>{const [title,id]=entry.split('|');return '<li>'+title+(id?' <code>'+id+'</code>':'')+'</li>'}).join('')+'</ul></details>').join('')}
</section>
<a class="careerlink" href="career.html"><small>05 &nbsp; / &nbsp; CSA30203 &nbsp; · &nbsp; Career e-portfolio</small><h2>SOC <i>Analyst</i> ↗</h2></a>
<dialog aria-label="Photograph viewer"><button id="close" aria-label="Close viewer">×</button><img alt=""><div><button id="back" aria-label="Previous image">←</button><span aria-live="polite"></span><button id="forward" aria-label="Next image">→</button></div></dialog>`;

let frame=0;
function move(step){
 frame=(frame+step+3)%3;
 const [file,label,alt]=gallery[frame];
 const photo=document.querySelector('#photo');
 photo.src='images/'+file+'.webp';photo.alt=alt;
 document.querySelector('#caption').textContent='0'+(frame+1)+' / 03   '+label;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   photo.animate([{opacity:.4},{opacity:1}],{duration:500});
}
document.querySelector('#prev').onclick=()=>move(-1);
document.querySelector('#next').onclick=()=>move(1);
const modal=document.querySelector('dialog');
let current=0;
function show(i){
 current=(i+gallery.length)%gallery.length;
 const [file,label,alt]=gallery[current];
 modal.querySelector('img').src='images/'+file+'.webp';
 modal.querySelector('img').alt=alt;
 modal.querySelector('img').title=alt;
 modal.querySelector('span').textContent=String(current+1).padStart(2,'0')+' / '+gallery.length+' · '+label;
 if(!modal.open)modal.showModal();
}
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>show(+b.dataset.photo));
modal.querySelector('#close').onclick=()=>modal.close();
modal.querySelector('#back').onclick=()=>show(current-1);
modal.querySelector('#forward').onclick=()=>show(current+1);
modal.onkeydown=e=>{
 if(e.key==='ArrowLeft')show(current-1);
 if(e.key==='ArrowRight')show(current+1);
};
modal.onclick=e=>{if(e.target===modal)modal.close()};
function choose(selector,action){
 const buttons=document.querySelectorAll(selector+' button');
 buttons.forEach(b=>b.onclick=()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
   action(b.textContent);
 });
 buttons[0].click();
}
choose('#eventfilters',key=>document.querySelectorAll('#events details').forEach(row=>{
 row.hidden=key!=='All'&&key!==row.dataset.group;
}));
choose('#skillfilters',key=>{
 document.querySelector('.ratings').innerHTML=skills[key].split('|').map(item=>{
   const value=item.slice(-1);
   return '<div>'+item.slice(0,-2)+'<b>'+value+'/5</b><div style="--score:'+value*20+'%"></div></div>';
 }).join('');
});

// The KZ title plays on entry. Direct links to sections bypass it.
const opening=document.querySelector('.opening');
const replay=document.querySelector('.replay');
function finishIntro(){
 opening.classList.remove('run');
}
function playIntro(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 finishIntro();
 void opening.offsetWidth;
 opening.classList.add('run');
}
opening.addEventListener('animationend',e=>{
 if(e.animationName==='curtain')finishIntro();
});
opening.addEventListener('click',finishIntro);
window.addEventListener('keydown',finishIntro);
window.addEventListener('wheel',finishIntro,{passive:true});
window.addEventListener('touchmove',finishIntro,{passive:true});
window.addEventListener('hashchange',finishIntro);
replay.onclick=playIntro;
if(!location.hash||location.hash==='#top')playIntro();
