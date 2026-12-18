// Section anchors match the eight components of the CSA30203 brief.
const sources=[
 ['Primark · SOC Analyst, job advertisement','https://jobs.smartrecruiters.com/Primark/744000164032889'],
 ['Microsoft Learn · Security Operations Analyst Associate (SC-200)','https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/'],
 ['NCS · Network & Security Engineer, job advertisement','https://jobs.smartrecruiters.com/NCS3/6000000001498209-network-security-engineer'],
 ['Cisco · CCNA exam topics','https://www.cisco.com/web/go/ccna/'],
 ['OWASP · Application Security Verification Standard','https://asvs.owasp.org/'],
 ['ISC2 · CSSLP experience requirements','https://www.isc2.org/Certifications/CSSLP/CSSLP-Experience-Requirements'],
 ['NIST (2025) · Incident Response Recommendations and Considerations, SP 800-61 Rev. 3','https://csrc.nist.gov/pubs/sp/800/61/r3/final'],
 ['Microsoft Learn · Summarize Sentinel incidents with Security Copilot','https://learn.microsoft.com/en-us/azure/sentinel/sentinel-security-copilot-incident-summary'],
 ['Microsoft Learn · Troubleshooting sign-in problems with Conditional Access','https://learn.microsoft.com/en-us/azure/active-directory/conditional-access/troubleshoot-conditional-access'],
 ['NIST (2006) · Guide to Integrating Forensic Techniques into Incident Response, SP 800-86','https://csrc.nist.gov/pubs/sp/800/86/final'],
 ['NIST (2024) · Module-Lattice-Based Digital Signature Standard, FIPS 204','https://csrc.nist.gov/pubs/fips/204/final']
];
const ref=(...ids)=>ids.map(i=>'<a class="ref" aria-label="Reference '+i+'" href="#r'+i+'">['+i+']</a>').join(' ');
const roles=[
 ['SOC Analyst · My choice','Triage security alerts, correlate evidence, record the likely impact and escalate incidents.','SIEM queries, endpoint events, packet analysis and incident timelines.','Attention to detail, calm prioritisation and precise shift handovers.','My degree and Google training give me a starting point. SC-200 is a possible later credential.','Managed security services, retail and banking.','Junior analyst → Incident responder → Forensics specialist or SOC lead.',ref(1,2,7)],
 ['Network Security Engineer','Maintain secure connectivity, monitor equipment, review change requests and coordinate fixes.','TCP/IP, VLANs, VPNs, firewalls, routing and troubleshooting.','Change planning, teamwork and clear customer updates.','Networking degree or equivalent experience. CCNA is a practical foundation.','Telecoms, managed infrastructure and manufacturing.','Network support → Security engineer → Network security architect.',ref(3,4)],
 ['Application Security Engineer','Review designs, investigate access-control flaws, agree fixes with developers and verify the results.','Code review, application testing, API authorisation and threat modelling.','Constructive feedback, negotiation and reproducible reporting.','Software or computing background. CSSLP is a later option subject to experience requirements.','Fintech, software services and online retail.','Tester or developer → Application security engineer → Product security lead.',ref(5,6)]
];
const gaps=[
 ['Alert triage','SIEM and Wazuh · 3/5','Filtered accepted and rejected AIS test events in Wazuh and completed Google detection coursework. I have yet to own a live alert queue.','Moderate · Classify five lab events and defend each decision.'],
 ['Incident response','2/5','My AIS prototype rejected altered signed data. I have limited practice deciding what to do next.','Major · Write two escalation notes with impact, evidence and next steps.'],
 ['Traffic analysis','Wireshark · 2/5','My Cisco course and TCP sender/receiver test gave me network context. I still need to interpret a capture.','Major · Trace one normal session and explain a failed connection.'],
 ['Digital forensics','2/5','MM-05 records a precise observation. I have little formal experience preserving evidence.','Major · Retain an original lab log, work on a copy and record collection details.'],
 ['Automation','Python · 2/5','I used Python for simulated AIS messages and completed a Google automation course. Independent scripting is harder.','Moderate · Write a small event counter and check it against a manual tally.'],
 ['Handover','Communication · 3/5, teamwork · 5/5','I presented financial records and coordinated media work at PMFIK. I still need technical handover practice.','Moderate · Ask a peer to reconstruct one incident from my notes.']
];
const plans=[
 ['Jan 2027','Preserve the first record','During the next FYP lab, save one normal and one altered-message result. Record time, source and what changed. Keep originals separate.','Two sanitised records and one evidence log.'],
 ['Feb','Understand the connection','Use Wireshark on my local simulation. Compare a working TCP session with a failed connection and identify the last successful step.','Two annotated traces with a short explanation.'],
 ['Mar–Apr','Make a triage decision','Work through a Microsoft Learn SC-200 investigation module. Compare five synthetic alerts against the original test logs in my Wazuh lab. Write two escalation notes.','Module record, five decisions with reasons and two incident briefs.'],
 ['May','Check my analysis','Count verification outcomes in Python and compare the result with a manual count. Give a classmate one anonymised case to reconstruct.','A script tested on three inputs, peer feedback and a revised timeline.'],
 ['Jun','Build an application portfolio','Publish two sanitised case studies, update my CV and speak to one SOC practitioner at a careers session. Compare three internship descriptions and apply to suitable openings.','Two reports, one conversation summary and a private application tracker.']
];
const table=(cols,rows)=>'<table><thead><tr>'+cols.map(col=>'<th scope="col">'+col+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>i?'<td data-label="'+cols[i]+'">'+v+'</td>':'<th scope="row">'+v+'</th>').join('')+'</tr>').join('')+'</tbody></table>';
const sections=[
 ['background','Background','Why I changed fields',`
 <img class="headshot" src="images/portrait.webp" alt="Akmal Hazim">
 <p class="lead">I started out editing images. Today I’m interested in reconstructing events from digital evidence.</p>
 <p>I’m Muhammad Akmal Hazim bin Elmi, a fifth-semester Computer Network Security student at Universiti Sultan Zainal Abidin, Besut. I completed a Diploma in Information Technology (Multimedia) at UniSZA in 2024 and expect to graduate with my honours degree in 2027.</p>
 <p>My USM design internship taught me how to listen to people outside my field. As a treasurer I learned to explain records that others needed to trust. In my degree I’ve used Linux, VLANs and Python, and started learning Wazuh. I enjoy comparing logs and using diagrams to make a sequence clear.</p>
 <p>Digital forensics interests me most. My first goal is a supervised Security Operations Centre (SOC) role where I can learn to investigate, document and escalate unusual activity.</p>`],
 ['careers','Career exploration','Three ways to investigate',`
 <p class="lead">A customer sees someone else’s order. Which part of that incident would I want to handle?</p>
 ${roles.map(([name,task,technical,personal,qualifications,sectors,path,refs])=>'<article><h3>'+name+'</h3><p>'+task+' '+refs+'</p><dl>'+['Technical skills','Professional skills','Qualifications','Industries','Possible progression'].map((key,i)=>'<dt>'+key+'</dt><dd>'+[technical,personal,qualifications,sectors,path][i]+'</dd>').join('')+'</dl></article>').join('')}
 <h3>My comparison</h3>
 <p>Networking gives me the strongest head start because I already practise VLANs. Application security is closest to my Meja Marmar testing experience, although frequent code review would stretch my motivation. SOC work puts the part I enjoy most at the centre of the job. I can investigate who accessed what, reconstruct the sequence and pass useful evidence to the people who own the fix.</p>
 <p>These progression routes are possibilities. The job adverts are examples of responsibilities and may close.</p>`],
 ['selected','Selected career','What an alert can prove',`
 <p class="lead">In my vessel-tracking project, a receiver rejected a modified message. My next question was what I could honestly tell someone on the next shift.</p>
 <p>Primark’s SOC vacancy includes ticket management and triage. Microsoft’s analyst pathway connects investigation with querying telemetry across different systems. This combination appeals to me because my degree helps me understand the traffic and my design work helps me present evidence clearly. ${ref(1,2)}</p>
 <h3>Network security in practice</h3>
 <p>I would compare timestamps, source and destination addresses, ports and firewall decisions with endpoint and identity logs. An allowed connection tells me traffic reached a service. A separate application event tells me how the service treated the message. I would record the scope, preserve the evidence and escalate under the organisation’s incident process. ${ref(7,10)}</p>
 <p><a href="index.html#lab">See my two Wazuh test records ↗</a> · These records show how my lab rules classified a pair of sample events. The three scenarios below are a separate exercise.</p>
 <div class="case"><small>Interactive case · Illustrative data</small><h3>One receiver, three outcomes</h3>
 <p>Select an event to see how my investigation would change.</p>
 <div class="filters" id="scenario"><button aria-pressed="true">Valid</button><button aria-pressed="false">Rejected</button><button aria-pressed="false">Repeated</button></div>
 <div id="finding" aria-live="polite"></div></div>
 <p>My prototype uses ML-DSA-44 signatures. With a trusted key, verification supports a conclusion about message integrity and origin. It cannot establish the vessel’s physical location or guarantee freshness. These are simulated cases, separate from live AIS radio traffic. ${ref(11)}</p>`],
 ['future','Future prospects','What changes next',`
 <h3>01 / AI-assisted investigations</h3>
 <p>Incident summaries can shorten the first read of a long case. I expect analysts to spend more time checking what an automated summary left out. In freelance design I saw demand change as AI tools spread. That experience makes me want to understand what I can verify independently. ${ref(8)}</p>
 <p><b>Skills to develop</b> · Query raw logs, verify timestamps and explain uncertainty. I would compare a summary against the source timeline and mark each unsupported claim.</p>
 <h3>02 / Cloud identity and access</h3>
 <p>A sign-in can involve a valid password, an unfamiliar device and a policy block. Analysts need to understand which decision actually stopped access before declaring an account compromised. ${ref(9)}</p>
 <p><b>Skills to develop</b> · Read cloud sign-in records, interpret conditional access results and correlate identity activity with endpoint and network logs. I would compare a blocked and a successful sign-in to the same application.</p>`],
 ['gaps','Skills and gaps','How ready am I?',`
 <p class="lead">I’m ready for supervised practice. My biggest gap is deciding when the evidence justifies escalation.</p><p>These are personal ratings from 1 (beginner) to 5 (expert). I use the gap column to describe what I still need to demonstrate.</p>
 ${table(['Requirement','Self-rating','Evidence and limits','Gap and next step'],gaps)}
 <p>My strongest transferable skill is switching between roles. As an editor I notice sequence, as a tester I compare expected and actual behaviour, and as a treasurer I keep records another person can check.</p>`],
 ['plan','Development plan','A six-month trial',`
 <p>I currently have no regular cybersecurity study time outside class. My proposed plan uses existing project sessions and coursework. I’ll review progress at the end of each month and carry unfinished tasks into the next available lab.</p>
 ${plans.map(([month,title,task,proof])=>'<article><small>'+month+'</small><h3>'+title+'</h3><p>'+task+'</p><b>Evidence</b> · '+proof+'</article>').join('')}
 <p>After completing Google’s Cybersecurity Professional Certificate, I want to test whether SOC work suits me through practical exercises before paying for an exam. SecurityX and DataX are longer-term interests. My choice will depend on whether I move toward security operations or data analysis. ${ref(2)}</p>
 <p><b>Five-year direction</b> · I hope to work for an international company overseas, ideally in Europe. Switzerland interests me. For an internship, I’d prioritise overseas experience if practical, then a local placement close to family.</p>`],
 ['reflection','Reflection','Empathy and evidence',`
 <p class="lead">I can feel sorry for someone who may have broken a rule. That makes it especially important for me to apply the same standard of evidence to everyone.</p>
 <p>When someone offers a convincing explanation, I might want to give them the benefit of the doubt. In a SOC I would record their account separately from the log evidence, use the agreed escalation criteria and ask for a second review when uncertain.</p>
 <p>I chose computer network security to explore another side of computing. I still find programming hard to enjoy. Preparing my research proposal showed me how easily I could name an algorithm without explaining what a fair comparison would measure. The same lesson applies to alerts. I need to explain how I reached a conclusion.</p>
 <p>I used to think mainly about stopping unwanted traffic. I now see how much network security depends on keeping enough evidence to reconstruct an event. My experience editing film, documenting test results and working with teams gives me a starting point. My first step is to use my next project session to compare two verification results and write down what each one proves.</p>
 <p>My family is what I’m proudest of. I want a career with international opportunities that still leaves room for the people who supported me.</p>`],
 ['evidence','Evidence and references','Records and sources',`
 <h3>My evidence</h3><ul>
 <li><a href="https://www.coursera.org/account/accomplishments/specialization/EOJB6J5AW9OM">Google Cybersecurity Professional Certificate ↗</a> · Training in detection, response and automation.</li>
 <li><a href="index.html#testing">CloverX test record MM-05</a> · A documented boundary between two access checks.</li>
 <li><a href="index.html#lab">Wazuh lab screenshots</a> · Accepted and rejected AIS test events, plus the monitoring dashboard.</li>
 <li><a href="index.html#ais">AIS prototype</a> · Signature verification and planned performance comparison.</li>
 <li><a href="index.html#indonesia">International mobility</a> · PMFIK representation at UNPAD and UMTAS.</li>
 <li><a href="index.html#pmfik">PMFIK and MPP photo journal</a> · Committee work, outreach and industry exposure.</li>
 <li><a href="index.html#archive">Leadership and outreach</a> · Financial records, communication and teamwork.</li>
 <li><a href="index.html#warisan">Warisan Ritma</a> · University announcement and design work.</li>
 <li><a href="index.html#skills">Course record and language credentials</a> · Includes my Cisco Networking Academy course.</li>
 </ul><h3>References</h3><ol>${sources.map(([title,url],i)=>'<li id="r'+(i+1)+'"><a href="'+url+'">'+title+' ↗</a></li>').join('')}</ol>`]
];
sections.forEach(([id,name,title,body],i)=>{
 const letter='ABCDEFGH'[i];
 document.querySelector('#contents').insertAdjacentHTML('beforeend','<a href="#'+id+'">'+letter+' · '+name+'</a>');
 document.querySelector('#essay').insertAdjacentHTML('beforeend','<section id="'+id+'"><small>'+letter+' / '+name+'</small><h2>'+title+'</h2>'+body+'</section>');
});
const decisions=[
 ['09:14:00 · Signature valid','Record the normal event. The signed bytes match the trusted key. I cannot infer that the position itself is accurate.'],
 ['09:14:03 · Verification failed','Keep the rejected message and check the expected key and data format. Compare nearby failures before escalating possible tampering. A failure alone does not identify an attacker.'],
 ['09:14:10 · Valid signature, duplicate payload','Check sequence, time and receiver logs. A duplicate might be a retransmission or replay. I need freshness evidence to tell them apart.']
];
const options=document.querySelectorAll('#scenario button');
options.forEach((button,i)=>button.onclick=()=>{
 options.forEach(el=>el.setAttribute('aria-pressed',el===button));
 document.querySelector('#finding').innerHTML='<h4>'+decisions[i][0]+'</h4>'+decisions[i][1];
});
options[0].click();
