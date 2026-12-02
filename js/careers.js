const careerCatalog = [
 {name:'Full Stack Developer',category:'Technology',icon:'⌘',description:'Build web applications across frontend, backend, databases and APIs.',aliases:'web developer software developer'},
 {name:'Data Analyst',category:'Technology',icon:'▥',description:'Turn data into insights, reports and decisions.',aliases:'business intelligence analyst'},
 {name:'Data Scientist',category:'Technology',icon:'✳',description:'Use statistics, coding and machine learning to understand complex data.',aliases:'analytics scientist'},
 {name:'AI / Machine Learning Engineer',category:'Technology',icon:'✧',description:'Build intelligent systems, models and AI-powered applications.',aliases:'artificial intelligence engineer'},
 {name:'Cybersecurity Analyst',category:'Technology',icon:'⬡',description:'Protect systems, investigate threats and strengthen security.',aliases:'security analyst information security'},
 {name:'DevOps Engineer',category:'Technology',icon:'⟳',description:'Automate delivery, infrastructure and reliable software operations.',aliases:'site reliability engineer'},
 {name:'UI/UX Designer',category:'Design',icon:'◈',description:'Design intuitive, accessible and engaging digital experiences.',aliases:'product designer user experience designer'},
 {name:'Graphic Designer',category:'Design',icon:'▧',description:'Create visual identities, layouts and communication design.',aliases:'visual designer'},
 {name:'Product Manager',category:'Business',icon:'◉',description:'Guide products from user needs and strategy through delivery.',aliases:'product owner'},
 {name:'Business Analyst',category:'Business',icon:'⌁',description:'Translate business needs into insights, processes and requirements.',aliases:'business systems analyst'},
 {name:'Marketing Manager',category:'Business',icon:'↗',description:'Plan campaigns, positioning, growth and customer communication.',aliases:'digital marketing manager'},
 {name:'Human Resources Manager',category:'Business',icon:'♧',description:'Manage people operations, hiring, culture and employee development.',aliases:'hr manager human resource'},
 {name:'Project Manager',category:'Business',icon:'◷',description:'Plan and coordinate people, scope, timelines and delivery.',aliases:'program manager'},
 {name:'Financial Analyst',category:'Finance',icon:'＄',description:'Analyze financial performance, forecasts and investment decisions.',aliases:'finance analyst'},
 {name:'Accountant',category:'Finance',icon:'▤',description:'Manage financial records, reporting, reconciliations and compliance.',aliases:'accounts professional'},
 {name:'Investment Analyst',category:'Finance',icon:'◌',description:'Research markets, companies, securities and investment opportunities.',aliases:'equity analyst'},
 {name:'Mechanical Engineer',category:'Engineering',icon:'⚙',description:'Design, analyze and improve mechanical systems and products.',aliases:'mechanical design engineer'},
 {name:'Automotive Engineer',category:'Engineering',icon:'⌑',description:'Develop and improve vehicle systems, components and performance.',aliases:'vehicle engineer'},
 {name:'Civil Engineer',category:'Engineering',icon:'▥',description:'Design and oversee infrastructure, structures and construction projects.',aliases:'structural civil engineer'},
 {name:'Electrical Engineer',category:'Engineering',icon:'ϟ',description:'Design electrical systems, circuits, power and control solutions.',aliases:'electronics engineer'},
 {name:'Aerospace Engineer',category:'Engineering',icon:'✈',description:'Develop aircraft, spacecraft and related engineering systems.',aliases:'aviation engineer'},
 {name:'Production Engineer',category:'Engineering',icon:'⛭',description:'Improve manufacturing processes, quality and production efficiency.',aliases:'manufacturing engineer'},
 {name:'Doctor / Physician',category:'Healthcare',icon:'✚',description:'Evaluate health, diagnose conditions and guide patient care.',aliases:'medical doctor physician'},
 {name:'Registered Nurse',category:'Healthcare',icon:'♡',description:'Deliver patient care, monitor health and support clinical teams.',aliases:'nurse nursing'},
 {name:'Pharmacist',category:'Healthcare',icon:'⚕',description:'Support safe medication use, dispensing and patient education.',aliases:'pharmacy'},
 {name:'Physiotherapist',category:'Healthcare',icon:'↻',description:'Help patients restore movement, function and physical wellbeing.',aliases:'physical therapist'},
 {name:'Teacher',category:'Education',icon:'✎',description:'Plan lessons, teach concepts, assess learning and support students.',aliases:'school teacher educator'},
 {name:'Lecturer / Professor',category:'Education',icon:'▣',description:'Teach advanced subjects, mentor learners and conduct academic work.',aliases:'college professor faculty'},
 {name:'Instructional Designer',category:'Education',icon:'▱',description:'Design effective learning experiences, materials and courses.',aliases:'learning designer'},
 {name:'Lawyer',category:'Legal',icon:'§',description:'Advise clients, interpret law and represent interests.',aliases:'advocate attorney'},
 {name:'Compliance Officer',category:'Legal',icon:'✓',description:'Monitor policies, regulations, risk and organizational compliance.',aliases:'regulatory compliance'},
 {name:'Architect',category:'Architecture',icon:'⌂',description:'Plan buildings and spaces with function, safety and aesthetics.',aliases:'building architect'},
 {name:'Quantity Surveyor',category:'Architecture',icon:'▰',description:'Manage construction costs, contracts, estimates and budgets.',aliases:'cost estimator construction'},
 {name:'Supply Chain Analyst',category:'Operations',icon:'⇄',description:'Analyze sourcing, inventory, logistics and supply chain performance.',aliases:'logistics analyst'},
 {name:'Operations Manager',category:'Operations',icon:'⟲',description:'Improve operational systems, workflows, quality and performance.',aliases:'business operations'},
 {name:'Chef',category:'Hospitality',icon:'♨',description:'Plan, prepare and manage food production and kitchen operations.',aliases:'cook culinary'},
 {name:'Hotel Manager',category:'Hospitality',icon:'⌑',description:'Coordinate hospitality operations, service quality and guest experience.',aliases:'hospitality manager'},
 {name:'Journalist',category:'Media',icon:'▣',description:'Research, verify and communicate stories for audiences.',aliases:'reporter news writer'},
 {name:'Video Editor',category:'Media',icon:'▶',description:'Shape video stories through editing, pacing, sound and visual effects.',aliases:'film editor'},
 {name:'Content Writer',category:'Media',icon:'¶',description:'Create clear, engaging content for audiences and platforms.',aliases:'copywriter technical writer'},
 {name:'Environmental Scientist',category:'Science',icon:'♧',description:'Study environmental systems, impacts and sustainability solutions.',aliases:'environment scientist'},
 {name:'Research Scientist',category:'Science',icon:'⚗',description:'Investigate questions through research, experiments and analysis.',aliases:'scientist researcher'},
 {name:'Biotechnologist',category:'Science',icon:'⌬',description:'Apply biological systems and techniques to scientific or industrial problems.',aliases:'biotechnology'},
 {name:'Sales Manager',category:'Business',icon:'↗',description:'Lead sales teams, customer relationships and revenue performance.',aliases:'sales lead'},
 {name:'UX Researcher',category:'Design',icon:'⌕',description:'Understand users through research, interviews and usability studies.',aliases:'user researcher'},
 {name:'Interior Designer',category:'Design',icon:'▦',description:'Plan interior spaces, materials, furnishings and functional experiences.',aliases:'interior design'},
 {name:'Game Developer',category:'Technology',icon:'▣',description:'Develop interactive games, mechanics, systems and experiences.',aliases:'game programmer'},
 {name:'QA Engineer',category:'Technology',icon:'✓',description:'Test software, identify defects and improve product quality.',aliases:'quality assurance tester'},
 {name:'Cloud Engineer',category:'Technology',icon:'☁',description:'Build and maintain cloud infrastructure, services and deployment systems.',aliases:'cloud architect'},
 {name:'Social Worker',category:'Social Services',icon:'♡',description:'Support individuals and communities through advocacy and services.',aliases:'community worker'},
 {name:'Psychologist',category:'Healthcare',icon:'◉',description:'Study behavior and support psychological assessment or care within qualifications.',aliases:'psychology'},
 {name:'Retail Manager',category:'Operations',icon:'▣',description:'Manage retail teams, customer service, stock and store performance.',aliases:'store manager'},
 {name:'Procurement Specialist',category:'Operations',icon:'⇄',description:'Source suppliers, negotiate and manage purchasing processes.',aliases:'buyer purchasing'},
 {name:'Entrepreneur',category:'Business',icon:'✦',description:'Build ventures, validate opportunities and coordinate business growth.',aliases:'founder startup owner'}
];

const categoryColors={Technology:'#9b8cff',Design:'#5eead4',Business:'#c4b5fd',Finance:'#a3e635',Engineering:'#67e8f9',Healthcare:'#fb7185',Education:'#fbbf24',Legal:'#c084fc',Architecture:'#67e8f9',Operations:'#5eead4',Hospitality:'#fb923c',Media:'#f472b6',Science:'#a3e635','Social Services':'#fda4af'};
let dbCareers=[], activeCategory='All';
const careerList=document.getElementById('careerList'), search=document.getElementById('careerSearch'), count=document.getElementById('careerCount'), filters=document.getElementById('categoryFilters'), note=document.getElementById('customCareerNote');
function safe(v){return escapeHTML(v)}
function mergedCatalog(){const merged=careerCatalog.map(c=>({...c,career_id:null}));dbCareers.forEach(db=>{const name=(db.career_name||'').toLowerCase();const match=merged.find(c=>c.name.toLowerCase()===name);if(match)match.career_id=db.career_id;else merged.unshift({name:db.career_name,category:'Database careers',icon:db.icon||'✦',description:db.description||'Explore the skills and requirements for this career.',aliases:'',career_id:db.career_id,skills:db.skills});});return merged;}
function renderFilters(){const cats=['All',...new Set(careerCatalog.map(c=>c.category))];filters.innerHTML=cats.map(c=>`<button class="career-filter ${c===activeCategory?'active':''}" data-category="${safe(c)}">${safe(c)}</button>`).join('');filters.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;renderFilters();renderCareers()}));}
function renderCareers(){const term=search.value.trim().toLowerCase();const all=mergedCatalog();const filtered=all.filter(c=>(activeCategory==='All'||c.category===activeCategory)&&(c.name+' '+c.category+' '+c.description+' '+(c.aliases||'')).toLowerCase().includes(term));count.textContent=`${filtered.length} ${filtered.length===1?'career':'careers'}`;document.getElementById('resultsTitle').textContent=term?`Results for “${term}”`:activeCategory==='All'?'Career paths':activeCategory+' careers';note.hidden=!!(term&&filtered.length);if(!filtered.length){careerList.innerHTML='<div class="career-empty">No matching career in this catalogue yet. Try a broader title or category.</div>';return;}careerList.innerHTML=filtered.map(c=>`<article class="career-tile" style="--glow:${categoryColors[c.category]||'rgba(167,139,250,.14)'}"><div class="career-tile-top"><div class="career-tile-icon">${safe(c.icon||'✦')}</div><span class="career-tile-tag">${safe(c.category)}</span></div><h3>${safe(c.name)}</h3><p>${safe(c.description||'Explore the skills, expectations and learning path for this profession.')}</p><div class="career-tile-action"><span>Explore this path</span><span>↗</span></div><button class="career-select" aria-label="Explore ${safe(c.name)}" data-career-id="${c.career_id??''}" data-career-name="${safe(c.name)}" style="position:absolute;inset:0;opacity:0;cursor:pointer"></button></article>`).join('');careerList.querySelectorAll('[data-career-name]').forEach(btn=>btn.addEventListener('click',()=>selectCareer(btn.dataset.careerId,btn.dataset.careerName)));}
function selectCareer(id,name){localStorage.setItem('selectedCareerName',name);if(id){localStorage.setItem('selectedCareerId',id);location.href=`assessment.html?career=${encodeURIComponent(id)}`;}else{localStorage.removeItem('selectedCareerId');alert(`“${name}” is selected as your career goal. In the next build, we'll add skill profiles and assessments for the full searchable career catalogue. For now, choose a career already in your database to continue into the assessment.`);}}
document.addEventListener('DOMContentLoaded',async()=>{if(!api.requireLogin())return;renderFilters();renderCareers();try{const data=await api.request('/careers');dbCareers=data.careers||[];renderCareers();}catch(e){console.warn('Career database unavailable; showing built-in career catalogue.',e.message);}});
search.addEventListener('input',renderCareers);document.getElementById('clearSearch').addEventListener('click',()=>{search.value='';search.focus();renderCareers();});
