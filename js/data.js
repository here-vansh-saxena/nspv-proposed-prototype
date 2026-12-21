/* NYSP prototype mock data. ALL figures are illustrative, not official. */
(function(){
// Seeded PRNG so the demo looks the same every load
let _s=20261217; const rnd=()=>{_s=(_s*1664525+1013904223)%4294967296;return _s/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];
const ri=(a,b)=>Math.floor(a+rnd()*(b-a+1));

const CONFIG_DEFAULT={stipend:6000,durationMonths:12,collegeHours:120,minAge:18,maxAge:25,creditsEnabled:true,creditsPer:2,orientationDays:10,insuranceCover:'Illustrative group accident cover'};

// Tile map of states and union territories (x,y grid positions, a cartogram, not to scale)
const STATES=[
['Ladakh','LA',5,0],['Jammu & Kashmir','JK',4,1],['Himachal Pradesh','HP',5,1],['Punjab','PB',4,2],['Chandigarh','CH',5,2],['Uttarakhand','UK',6,2],
['Haryana','HR',4,3],['Delhi','DL',5,3],['Uttar Pradesh','UP',6,3],['Bihar','BR',8,3],['Sikkim','SK',9,3],['Arunachal Pradesh','AR',11,3],
['Rajasthan','RJ',3,4],['Madhya Pradesh','MP',5,4],['Chhattisgarh','CG',6,4],['Jharkhand','JH',7,4],['West Bengal','WB',8,4],['Assam','AS',10,4],['Nagaland','NL',11,4],
['Gujarat','GJ',2,5],['Dadra & Nagar Haveli and Daman & Diu','DD',3,5],['Maharashtra','MH',4,5],['Telangana','TS',5,5],['Odisha','OD',7,5],['Meghalaya','ML',10,5],['Manipur','MN',11,5],
['Goa','GA',3,6],['Karnataka','KA',4,6],['Andhra Pradesh','AP',6,6],['Tripura','TR',10,6],['Mizoram','MZ',11,6],
['Lakshadweep','LD',2,7],['Kerala','KL',4,7],['Tamil Nadu','TN',5,7],['Puducherry','PY',6,7],['Andaman & Nicobar Islands','AN',9,8]
].map(([name,code,x,y])=>({name,code,x,y}));

const DISTRICTS={Maharashtra:['Pune','Nagpur','Nashik','Thane'],'Madhya Pradesh':['Sehore','Indore','Mandla','Rewa'],Kerala:['Wayanad','Kozhikode','Alappuzha','Idukki'],Bihar:['Gaya','Darbhanga','Purnia','Muzaffarpur'],Rajasthan:['Barmer','Udaipur','Jodhpur','Alwar'],'Tamil Nadu':['Madurai','Coimbatore','Nagapattinam','Salem'],'Uttar Pradesh':['Lucknow','Varanasi','Bahraich','Gorakhpur'],Odisha:['Koraput','Puri','Ganjam','Kalahandi'],Assam:['Majuli','Dibrugarh','Barpeta','Silchar'],Karnataka:['Bengaluru Urban','Mysuru','Raichur','Dharwad'],Gujarat:['Kutch','Surat','Dahod','Bhavnagar'],'West Bengal':['South 24 Parganas','Darjeeling','Birbhum','Howrah'],Delhi:['New Delhi','North Delhi','South Delhi','East Delhi'],Uttarakhand:['Chamoli','Dehradun','Pithoragarh','Haridwar'],'Himachal Pradesh':['Kullu','Mandi','Chamba','Kangra'],Jharkhand:['Ranchi','Dumka','Gumla','Hazaribagh'],Chhattisgarh:['Bastar','Raipur','Surguja','Korba'],Telangana:['Hyderabad','Warangal','Adilabad','Nizamabad'],'Andhra Pradesh':['Visakhapatnam','Anantapur','Guntur','Chittoor'],Punjab:['Ludhiana','Sangrur','Amritsar','Bathinda'],Haryana:['Gurugram','Nuh','Hisar','Karnal'],'Jammu & Kashmir':['Srinagar','Anantnag','Kathua','Baramulla'],Manipur:['Imphal West','Thoubal','Churachandpur','Ukhrul'],Meghalaya:['East Khasi Hills','West Garo Hills','Ri Bhoi','Jaintia Hills'],Tripura:['West Tripura','Dhalai','Gomati','Unakoti'],Goa:['North Goa','South Goa']};
const distOf=s=>DISTRICTS[s]||['District 1','District 2','District 3'];

const CATS=[
{k:'edu',name:'Education and literacy',icon:'book',color:'#3563C9',blurb:'Reading support, re-enrolment drives and after-school learning.'},
{k:'health',name:'Public health',icon:'heart',color:'#C0434F',blurb:'Non-clinical outreach, screening camps and health awareness.'},
{k:'env',name:'Environment and sustainability',icon:'leaf',color:'#1F8A5F',blurb:'Plantation, waste management and water conservation.'},
{k:'digital',name:'Digital literacy',icon:'monitor',color:'#6B5BB5',blurb:'Helping citizens use phones, UPI and e-governance safely.'},
{k:'fin',name:'Financial literacy',icon:'rupee',color:'#B8860B',blurb:'Savings, insurance, scams awareness and scheme access.'},
{k:'rural',name:'Rural development',icon:'sprout',color:'#4C8C2B',blurb:'Village infrastructure, farm extension and livelihoods.'},
{k:'women',name:"Women's empowerment",icon:'users',color:'#D9488B',blurb:'SHG support, skills and safety awareness.'},
{k:'civic',name:'Civic participation',icon:'flag',color:'#0F766E',blurb:'Gram sabha support, local data and civic awareness.'},
{k:'incl',name:'Social inclusion',icon:'shield',color:'#7C3AED',blurb:'Accessibility audits and inclusive community programmes.'},
{k:'disaster',name:'Disaster preparedness and resilience',icon:'alert',color:'#D99A1E',blurb:'Preparedness drills, early warning and relief logistics.'}];
const catOf=k=>CATS.find(c=>c.k===k)||CATS[0];

// Projects: title, cat, state, district, host, pathway, objective, need
const P=[
['Village Digital Literacy Camps','digital','Madhya Pradesh','Sehore','Sehore Gram Vikas Samiti','A','Teach first-time smartphone users to use UPI, DigiLocker and helpline apps safely.','Low digital confidence among adults aged 40+ in 38 villages.'],
['Re-enrolment Drive for Out-of-School Children','edu','Bihar','Gaya','Pratham Shiksha Trust (demo)','A','Trace and re-enrol children who left school, with bridge classes.','Dropout after Class 8 is high in several Gaya blocks.'],
['ASHA Outreach Support Desk','health','Kerala','Wayanad','Wayanad Health Mission Unit','A','Support ASHAs with household visits, records and awareness sessions. Non-clinical only.','ASHAs cover large households with limited support staff.'],
['Mangrove Nursery and Survival Audit','env','West Bengal','South 24 Parganas','Sundarbans Green Collective','Both','Raise saplings and audit survival after six months.','Coastal erosion and storm exposure near embankments.'],
['Soil Health Sampling for Smallholders','rural','Maharashtra','Nagpur','Vidarbha FPO Federation','A','Collect soil samples and explain health cards to farmers.','Farmers lack local soil data before sowing.'],
['SHG Bookkeeping and Micro-credit Literacy','fin','Rajasthan','Barmer','Marudhara Mahila SHG Federation','A','Digitise ledgers and teach savings and credit basics.','Handwritten records cause errors and loan disputes.'],
['Safe Campus and Neighbourhood Mapping','women','Delhi','North Delhi','Safetipin Style Collective (demo)','B','Map poorly lit areas and submit findings to local bodies.','Safety concerns reported by women commuters.'],
['Gram Sabha Data Desk','civic','Odisha','Koraput','Koraput Panchayat Resource Centre','A','Help gram sabhas record needs and publish decisions.','Minutes and decisions are rarely documented or shared.'],
['Accessibility Audit of Public Buildings','incl','Tamil Nadu','Madurai','Madurai Disability Rights Forum','Both','Audit ramps, signage and toilets, then publish a fix list.','Many public offices are not accessible.'],
['Flood Preparedness Volunteers','disaster','Assam','Majuli','Majuli Community Resilience Group','A','Train households on early warning and safe evacuation routes.','Annual floods displace thousands of families.'],
['After-school Reading Circles','edu','Uttar Pradesh','Bahraich','Bahraich Reading Foundation','A','Run reading circles using simple foundational literacy tools.','Many Class 5 students cannot read a Class 2 text.'],
['Plastic-free Market Initiative','env','Karnataka','Mysuru','Mysuru Eco Warriors','B','Work with vendors on segregation and cloth-bag swaps.','Market waste clogs drains during monsoon.'],
['Heat Action Plan Outreach','disaster','Gujarat','Kutch','Kutch Relief and Resilience Trust','A','Share heat safety guidance and map cooling shelters.','Heatwaves hit outdoor workers hardest.'],
['Jal Mitra Handpump Mapping','rural','Jharkhand','Gumla','Jal Seva Foundation (demo)','A','Map functional handpumps and report repairs.','Many handpumps are broken and unreported.'],
['Anaemia Awareness in Adolescents','health','Uttarakhand','Chamoli','Himalayan Health Network','Both','Run school sessions on nutrition and iron supplementation.','Adolescent anaemia is widespread in hill districts.'],
['Scam-Safe Seniors Programme','fin','Punjab','Ludhiana','Ludhiana Senior Citizens Forum','B','Teach older adults to spot digital fraud and report it.','Senior citizens are common targets of phone scams.'],
['Anganwadi Learning Corners','edu','Chhattisgarh','Bastar','Bastar Early Years Trust','A','Set up play-based learning corners in anganwadis.','Early learning materials are scarce in tribal blocks.'],
['E-Seva Help Kiosk Volunteers','digital','Telangana','Warangal','Warangal Digital Seva Society','Both','Help residents access certificates and welfare schemes online.','Long queues and agent fees for simple services.'],
['Coastal Clean-up and Data Drive','env','Tamil Nadu','Nagapattinam','Coromandel Coast Trust','B','Weekly clean-ups with waste audit data for the panchayat.','Plastic waste on fishing beaches.'],
['Tribal Language Story Archive','incl','Odisha','Koraput','Adivasi Voices Collective (demo)','B','Record and digitise local stories for school use.','Mother-tongue content is missing from classrooms.'],
['Kitchen Garden and Nutrition Mentors','rural','Madhya Pradesh','Mandla','Mandla Livelihood Mission Cell','A','Set up kitchen gardens with SHG households.','Nutrition gaps in remote hamlets.'],
['Citizen Charter Awareness Walks','civic','Haryana','Nuh','Mewat Civic Forum','Both','Explain service charters at block offices and ration shops.','Residents do not know their entitlements.'],
['Women Entrepreneurs Digital Storefronts','women','Gujarat','Dahod','Dahod Mahila Udyog Sangh','A','Help women artisans list products online.','Artisans depend on middlemen.'],
['Hill Road Safety Awareness','civic','Himachal Pradesh','Kullu','Kullu Road Safety Society','Both','Awareness sessions and signage audits on accident-prone stretches.','Road accidents are frequent on hill roads.'],
['School Library Revival','edu','Karnataka','Raichur','Raichur Library Movement','B','Catalogue, repair and reopen school libraries.','Library rooms are locked and unused.'],
['Community First-Aid Training Camps','health','Maharashtra','Pune','Pune Citizens Health Forum','B','Train neighbourhoods in first aid and CPR basics.','Few residents know basic emergency response.'],
['Floating School Support Team','edu','Assam','Majuli','Majuli Boat School Project','A','Support teachers and learners on riverine schools.','Remote riverine communities have limited schooling.'],
['Waste Segregation in Hill Towns','env','Uttarakhand','Dehradun','Doon Clean Hills Trust','Both','Door-to-door segregation drives with composting.','Landfill pressure in tourist towns.'],
['Pension and Entitlement Help Camps','civic','Rajasthan','Udaipur','Udaipur Entitlement Resource Cell','A','Help eligible residents complete pension and scheme forms.','Eligible residents miss benefits because of paperwork.']
];
const HOSTSTATUS=['Open','Open','Open','Ongoing','Ongoing','Completed','Pending review'];
const PROJECTS=P.map((r,i)=>{const slots=ri(6,40),filled=Math.min(slots,ri(0,slots));const status=i<3?'Open':HOSTSTATUS[ri(0,HOSTSTATUS.length-1)];return {id:'PRJ-'+(2600+i),title:r[0],cat:r[1],state:r[2],district:r[3],host:r[4],pathway:r[5],objective:r[6],need:r[7],slots,filled,months:r[5]==='B'?ri(1,4):12,hours:r[5]==='B'?ri(20,60):null,skills:pick([['Communication','Local language'],['Basic computing','Training'],['Field surveys','Data entry'],['Teaching','Patience'],['Community outreach','Teamwork'],['Organising','Documentation']]),outcomes:pick(['120 households reached','45 sessions completed','8 community reports published','60 learners tracked','15 hamlets covered','200 residents assisted']),verify:pick(['Self-reported','Supervisor verified','Community validated','Independently verified']),status}});

// Participants for admin tables
const FN=['Aarav','Diya','Kabir','Meera','Ishaan','Anaya','Rohan','Saanvi','Vihaan','Tara','Arjun','Nisha','Kavya','Imran','Pooja','Harpreet','Lakshmi','Sneha','Rahul','Fatima','Dev','Anjali','Zoya','Manav','Ritu','Karan','Sunita','Prakash','Bhavna','Joseph'];
const LN=['Sharma','Patil','Nair','Reddy','Khan','Singh','Das','Iyer','Gupta','Yadav','Mishra','Bora','Kaur','Thomas','Verma','Menon','Chauhan','Pillai','Mahato','Rao'];
const PSTAT=['Applied','Verified','Oriented','Active','Active','Active','Active','Completed'];
const PARTICIPANTS=Array.from({length:140},(_,i)=>{const st=pick(STATES);const route=rnd()<0.46?'A':'B';return {id:'NYSP-'+(100100+i*7),name:pick(FN)+' '+pick(LN),age:ri(18,25),state:st.name,district:pick(distOf(st.name)),pathway:route,status:route==='A'?pick(PSTAT):pick(['Applied','Verified','Active','Active','Completed']),project:pick(PROJECTS).title,attendance:ri(72,100),stipend:route==='A'?pick(['Paid','Paid','Paid','Pending','Delayed']):'Not applicable'}});

const INSTITUTIONS=[
['Kaveri Institute of Arts and Science','Bengaluru Urban','Karnataka','College','Verified',3,1280],
['Narmada Government College','Indore','Madhya Pradesh','College','Verified',2,960],
['Himalaya University (demo)','Dehradun','Uttarakhand','University','Verified',4,2150],
['Sundarban Polytechnic','South 24 Parganas','West Bengal','Polytechnic','Verified',1,420],
['Coromandel Arts College','Nagapattinam','Tamil Nadu','College','Under review',1,360],
['Lok Seva Mahavidyalaya','Gaya','Bihar','College','Verified',2,780],
['Majuli Community College','Majuli','Assam','College','Pending',0,0],
['Thar Desert Institute','Barmer','Rajasthan','Institute','Verified',1,510],
['Sahyadri Women\'s College','Pune','Maharashtra','College','Verified',2,1010],
['Deccan Technical University','Hyderabad','Telangana','University','Under review',3,1840]
].map(r=>({name:r[0],district:r[1],state:r[2],type:r[3],status:r[4],nssUnits:r[5],students:r[6]}));

const NEEDS=[
['NEED-801','Handpumps in 14 hamlets are broken','Rural infrastructure','Gumla, Jharkhand','Panchayat','High','Reviewed','Mapping and repair reporting by youth teams','Photographs and gram sabha minutes'],
['NEED-802','Children aged 11-14 missing from school rolls','Education','Gaya, Bihar','NGO','High','Approved','Door-to-door tracing and bridge classes','School enrolment data and survey sheets'],
['NEED-803','Women face unsafe walking routes after dark','Women\'s safety','North Delhi','Local institution','Medium','Submitted','Lighting and route mapping, report to local body','Resident petition (212 signatures)'],
['NEED-804','Seniors losing money to phone scams','Financial literacy','Ludhiana, Punjab','Local institution','Medium','Approved','Scam awareness sessions and helpline guides','Police cyber cell advisory'],
['NEED-805','Flood early warning not reaching island villages','Disaster resilience','Majuli, Assam','Panchayat','High','Completed','Volunteer relay network and drills','District disaster plan extract'],
['NEED-806','School library rooms locked for years','Education','Raichur, Karnataka','NGO','Low','Reviewed','Catalogue and reopen with student librarians','Headmaster letter and photos'],
['NEED-807','Eligible elders not receiving pension','Civic participation','Udaipur, Rajasthan','Panchayat','High','Approved','Help camps for form filling and follow-up','Beneficiary gap list'],
['NEED-808','Market waste blocking drains','Environment','Mysuru, Karnataka','Local institution','Medium','Submitted','Segregation drive and cloth-bag swap','Municipal notice'],
['NEED-809','No accessible toilets in block office','Social inclusion','Madurai, Tamil Nadu','NGO','Medium','Reviewed','Accessibility audit and fix list','Audit checklist photos'],
['NEED-810','Anaemia reported in girls at two schools','Public health','Chamoli, Uttarakhand','Local institution','High','Submitted','Nutrition sessions and iron tablet follow-up','School health card summary']
].map(r=>({id:r[0],title:r[1],cat:r[2],loc:r[3],by:r[4],priority:r[5],status:r[6],intervention:r[7],evidence:r[8]}));

const GRIEVANCES=[
['TKT-48201','Payment','Stipend for month 4 not received','Open','Under review','District finance cell'],
['TKT-48177','Attendance','Attendance marked absent on a verified day','Open','Escalated','Project supervisor'],
['TKT-48102','Safety','Unsafe working conditions at host site','Open','Urgent response','State grievance cell'],
['TKT-48044','Registration','Document upload keeps failing','Resolved','Closed','Helpdesk'],
['TKT-47990','Host organisation','Host asked for tasks outside project scope','Open','Assigned','District administrator'],
['TKT-47951','Accessibility','Need an accessible training venue','Resolved','Closed','Accessibility desk'],
['TKT-47912','Harassment','Misconduct complaint by a participant','Open','Safeguarding review','Safeguarding officer'],
['TKT-47870','Appeal','Request to defer service for a family medical emergency','Resolved','Approved','State office']
].map(r=>({id:r[0],cat:r[1],text:r[2],status:r[3],stage:r[4],owner:r[5],date:daysAgo(ri(2,40))}));

function daysAgo(n){const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)}

const TRAINING=[
['Orientation and programme basics','Foundation',45,'Completed',100],['Community engagement','Core',60,'Completed',100],['Communication skills','Core',50,'Completed',100],['Safety and safeguarding','Mandatory',40,'Completed',100],['Digital literacy','Skills',55,'In progress',60],['Financial literacy','Skills',45,'In progress',30],['Project management','Skills',70,'Not started',0],['Leadership development','Advanced',65,'Not started',0]
].map(r=>({title:r[0],tag:r[1],mins:r[2],status:r[3],pct:r[4]}));

const BADGES=[
['First Week','Completed your first week of service','star',true],['Orientation Complete','Finished orientation and safety training','check',true],['Community Listener','Held 10 verified community conversations','message',true],['Project Builder','Reached the first project milestone','target',true],['Digital Guide','Helped 25 residents use a digital service','monitor',false],['Steady Presence','Three months of consistent attendance','clock',true],['Mentor Voice','Supported a new participant','users',false],['Outcome Verified','A project outcome you worked on was community validated','shield',false],['Leadership Spark','Led a team activity','flag',false],['Half-Way Mark','Completed six months of service','award',false]
].map(r=>({name:r[0],desc:r[1],icon:r[2],earned:r[3]}));

const AWARDS=[
{lvl:'National',name:'National Youth Service Recognition',who:'Awarded for verified, sustained contribution'},
{lvl:'National',name:'Best Community Project',who:'Evidence-based outcomes validated by the community'},
{lvl:'National',name:'Best Institution',who:'Institutions with strong supervision and safeguarding'},
{lvl:'National',name:'Best Impact Chapter',who:'Chapters that develop outstanding projects'},
{lvl:'State',name:'State Outstanding Volunteer',who:'Recognised by the state programme office'},
{lvl:'State',name:'State Community Impact Award',who:'Projects with strong beneficiary feedback'},
{lvl:'Campus',name:'Outstanding Volunteer',who:'Consistent and verified service'},
{lvl:'Campus',name:'Best Project Team',who:'Collaboration and results'},
{lvl:'Campus',name:'Best Campus Initiative',who:'Innovation within a campus'},
{lvl:'Campus',name:'Leadership Excellence',who:'Leading with integrity and care'}];

const FAQ=[
['Who can take part?','The prototype assumes young people aged 18 to 25 who are not in the military. Final eligibility will be set in policy design. Use the checker for an illustrative result.'],
['Is this a real government scheme?','No. This is a prototype of a proposed programme used to show how it could work digitally. Nothing here is an official announcement.'],
['Will college studies be affected?','The proposed college pathway is integrated into campus life through NSS units and approved partners, so service happens alongside studies.'],
['Do participants receive a stipend?','In the prototype, non-college participants receive an illustrative monthly stipend. The amount is a placeholder until policy is finalised.'],
['Can I choose my service area?','You can rank preferences. Placement depends on local needs and capacity.'],
['What about disability or medical difficulties?','Accessibility needs are collected at registration, and appeals and deferrals are part of the support centre.']
];
const MYTHS=[
['Is this military training?','Myth','No. The proposed programme is civilian. It focuses on community service, social development and public participation.'],
['Is the programme compulsory?','Fact, with safeguards','The concept is compulsory participation with exemptions, deferrals and appeals. Details are subject to policy design and law.'],
['Will college education be affected?','Myth','The college pathway is designed to fit within the academic calendar. Academic credit, if any, needs university and regulatory approval.'],
['Who receives a stipend?','Fact','In the prototype, the non-college pathway has an illustrative stipend. The college pathway is not a stipend programme by default.'],
['Are jobs guaranteed?','Myth','No. The programme does not promise jobs or internships. Participants receive certificates and recognition for verified service.'],
['Can participants choose their service area?','Partly true','Preferences are collected. Final allocation depends on need and capacity.'],
['What if a participant has a disability?','Fact','Accessibility requirements are recorded and reasonable adjustments are arranged with hosts. Placement should be accessible and safe.'],
['What happens in case of medical difficulties?','Fact','Participants can request leave, deferral or an appeal supported by medical documents.'],
['Who supervises participants?','Fact','Every placement has a named supervisor at the host, plus a district officer for escalation.'],
['How are complaints handled?','Fact','Every complaint gets a ticket number, an assigned authority and a visible resolution trail. Safeguarding complaints are fast-tracked.']
];
const NEWS=[
['Prototype release','Public demo of the NYSP portal is now available for feedback.','Announcement',daysAgo(2)],
['Pilot design note','A draft pilot design note proposes starting in a few varied districts.','News',daysAgo(9)],
['Consultation open','Share feedback on stipend, hours and safeguards through the support centre.','Public notice',daysAgo(14)],
['Partner onboarding checklist published','Hosts can review the draft verification and safeguarding checklist.','Resource',daysAgo(21)],
['Accessibility guidelines','Draft guidelines for accessible placements are open for review.','News',daysAgo(30)],
['Regional language packs','Hindi, Tamil, Bengali and Marathi information sheets are being prepared.','Announcement',daysAgo(40)]
];
const STORIES=[
['Meera, 20','Pune district','I taught 40 elders to verify a payment before sending it. One of them told her neighbours the same week.','Illustrative story'],
['Imran, 22','Gaya','Tracing children who had left school meant knocking on doors. Seeing 18 of them return changed how I see my own town.','Illustrative story'],
['Lakshmi, 19','Wayanad','Working with ASHA didi showed me how much goes into one household visit.','Illustrative story']
];
const PARTNERS=['Jal Seva Foundation (demo)','Pratham Shiksha Trust (demo)','Vidarbha FPO Federation','Marudhara Mahila SHG Federation','Himalayan Health Network','Sundarbans Green Collective','Kaveri Institute of Arts and Science','Building India Impact Chapters','National Service Scheme units','Local panchayat resource centres'];
const NSS_STUDENTS=Array.from({length:36},(_,i)=>({id:'STU-'+(5100+i),name:pick(FN)+' '+pick(LN),year:pick(['1st year','2nd year','3rd year']),dept:pick(['Commerce','Arts','Science','Computer Science','Economics']),hours:ri(8,120),pending:ri(0,14),team:pick(['Reading Circles','Safe Neighbourhood Map','Library Revival','Plastic-free Market'])}));

const NATIONAL={registered:1284560,active:742300,projects:18420,partners:6310,states:36,districts:640,communities:41200,outcomes:92800,hours:48700000,completionRate:78,fundsAllocated:2840,fundsUtilised:1930};
const MONTHLY=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const TREND=MONTHLY.map((m,i)=>({m,v:Math.round(40+i*28+rnd()*30)}));
const STATE_PART=STATES.map(s=>({name:s.name,code:s.code,v:ri(8,160)*1000/10}));

window.NYSP_DATA={rnd,pick,ri,CONFIG_DEFAULT,STATES,DISTRICTS,distOf,CATS,catOf,PROJECTS,PARTICIPANTS,INSTITUTIONS,NEEDS,GRIEVANCES,TRAINING,BADGES,AWARDS,FAQ,MYTHS,NEWS,STORIES,PARTNERS,NSS_STUDENTS,NATIONAL,MONTHLY,TREND,STATE_PART,daysAgo};
})();
