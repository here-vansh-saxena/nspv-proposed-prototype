/* Illustrative demo data for the NYSP portal prototype. Fictional. Not national figures.
   Survey data (window.NYSP_SURVEY) is real and kept separate. Amounts are in Rs crore unless stated. */
(function(){
const N2=window.N2={};
let seed=42;const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
N2.rnd=rnd;
N2.YEARS=['Pilot year 1','Pilot year 2','Planning year 3'];N2.CUR=1;
N2.SECT=['Education','Healthcare outreach','Agriculture','Environment','Sanitation and waste','Climate resilience','Digital service','Rural infrastructure'];
N2.SCOL={'Education':'#3563C9','Healthcare outreach':'#C0434F','Agriculture':'#1F8A5F','Environment':'#0F766E','Sanitation and waste':'#B8860B','Climate resilience':'#6B5BB5','Digital service':'#D99A1E','Rural infrastructure':'#3563C9'};
N2.PS=['Maharashtra','Karnataka','Jharkhand','Uttar Pradesh','Bihar','Odisha','Tamil Nadu','Rajasthan','Assam','Gujarat'];
N2.DIST={Maharashtra:['Pune','Nashik','Nagpur'],Karnataka:['Bengaluru Urban','Mysuru','Belagavi'],Jharkhand:['Gumla','Ranchi','Dumka'],'Uttar Pradesh':['Lucknow','Gorakhpur','Varanasi'],Bihar:['Gaya','Patna','Darbhanga'],Odisha:['Koraput','Puri','Sambalpur'],'Tamil Nadu':['Madurai','Coimbatore','Tiruvallur'],Rajasthan:['Udaipur','Barmer','Jaipur'],Assam:['Dibrugarh','Kamrup','Cachar'],Gujarat:['Kutch','Surat','Dahod']};
N2.PATH=['Pathway A (12-month stipend)','Pathway B (campus service)'];
N2.CFG={stipend:5000,stipendNote:'Illustrative assumption set by the user. Not an approved amount.'};
/* funding sources */
N2.SRC=[
{id:'S1',name:'Central programme allocation',cat:'Government',win:1,c:[90,180,260],rr:[.99,.9,.04],ur:[.94,.72,0]},
{id:'S2',name:'State government co-contributions',cat:'Government',win:1,c:[40,95,150],rr:[.97,.82,.03],ur:[.93,.68,0]},
{id:'S3',name:'Aarohan Industries CSR (fictional)',cat:'CSR',win:2,c:[14,26,30],rr:[1,.88,.1],ur:[.9,.7,0]},
{id:'S4',name:'Bhumi Foundation (fictional)',cat:'Foundation',win:2,c:[6,12,18],rr:[1,.92,.15],ur:[.92,.64,0]},
{id:'S5',name:'Nirmaan Infra CSR (fictional)',cat:'CSR',win:2,c:[8,15,10],rr:[.95,.5,0],ur:[.88,.55,0]},
{id:'S6',name:'Sahyog Health Trust (fictional)',cat:'Philanthropy',win:2,c:[3,7,9],rr:[1,.86,.2],ur:[.9,.6,0]},
{id:'S7',name:'Lakshya Tech Foundation (fictional)',cat:'CSR',win:2,c:[5,11,14],rr:[1,.9,.1],ur:[.91,.74,0]},
{id:'S8',name:'Host institution contributions',cat:'Host institutions',win:2,c:[4,9,13],rr:[.9,.78,.0],ur:[.85,.6,0]},
{id:'S9',name:'Vidya Charitable Trust (fictional)',cat:'Philanthropy',win:2,c:[2,5,6],rr:[1,.8,.0],ur:[.9,.5,0]},
{id:'S10',name:'Local bodies community fund',cat:'Government',win:2,c:[3,8,12],rr:[.95,.75,.0],ur:[.9,.62,0]}];
const ONE=['S5','S6','S8','S9'];N2.SRC.forEach(s=>{s.recurring=!ONE.includes(s.id);s.rec=s.c.map((c,i)=>+(c*s.rr[i]).toFixed(1));s.ut=s.rec.map((r,i)=>+(r*s.ur[i]).toFixed(1))});
/* fact table: year, state, path, sector => expenditure (Rs crore) normalised to utilised totals per year */
const stateW={Maharashtra:1.5,Karnataka:1.1,Jharkhand:1.0,'Uttar Pradesh':1.8,Bihar:1.4,Odisha:.9,'Tamil Nadu':1.2,Rajasthan:1.0,Assam:.8,Gujarat:.9};
const sectW={Education:1.5,'Healthcare outreach':1.0,Agriculture:.9,Environment:.8,'Sanitation and waste':.8,'Climate resilience':.7,'Digital service':.6,'Rural infrastructure':.7};
N2.FACTS=[];
N2.YEARS.forEach((y,yi)=>{const raw=[];N2.PS.forEach(s=>[0,1].forEach(p=>N2.SECT.forEach(c=>{raw.push({y:yi,s,p,c,v:stateW[s]*(p?0.22:1)*sectW[c]*(0.7+rnd()*.6)})})));
const tot=raw.reduce((a,r)=>a+r.v,0),target=N2.SRC.reduce((a,s)=>a+s.ut[yi],0);raw.forEach(r=>{r.v=+(r.v/tot*target).toFixed(3);N2.FACTS.push(r)})});
/* cost heads (share of utilised) */
N2.HEADS=[['Stipends',.5],['Insurance',.04],['Training',.08],['Supervision',.09],['Safety and welfare',.03],['Payment and digital systems',.035],['Community project grants',.15],['Programme administration',.075]];
N2.MONTHLY=[0,1,2].map(yi=>{const t=N2.SRC.reduce((a,s)=>a+s.ut[yi],0),w=[.5,.6,.7,.8,.9,1,1.05,1.1,1.1,1.1,1.1,1.05];const sw=w.reduce((a,b)=>a+b,0);return w.map((x,i)=>yi===1&&i>=8?null:yi===2?null:+(t*x/sw*(yi===1?12/8*0+1:1)).toFixed(2))});
// year 2 months scaled so that first 8 months sum to utilised
(()=>{const t=N2.SRC.reduce((a,s)=>a+s.ut[1],0),w=[.5,.6,.7,.8,.9,1,1.05,1.1],sw=w.reduce((a,b)=>a+b,0);N2.MONTHLY[1]=w.map(x=>+(t*x/sw).toFixed(2)).concat([null,null,null,null])})();
N2.PART={activeA:26400,activeB:61500,registered:131200,completed:21300,projectsActive:1840,projectsDone:2260,communities:3120,verifiedOutcomes:1475,hosts:964};
N2.OUTCOMES_PLAN=[['Education','Children reaching grade-level reading','children assessed',41200],['Healthcare outreach','Households reached with approved health information','households',88500],['Agriculture','Farmers supported with soil and crop information','farmers',17300],['Environment','Saplings planted and surviving after 6 months','saplings',212000],['Sanitation and waste','Wards with functioning waste segregation','wards',186],['Climate resilience','Villages with a local water or heat preparedness plan','villages',274],['Digital service','Community records digitised and checked','records',96400],['Rural infrastructure','Public spaces repaired and in use','sites',410]];
/* payments (mock transaction ids only) */
N2.PAY_ME=[['Jul','5000','2026-07-30','TXN-DEMO-70112','Credited'],['Aug','5000','2026-08-30','TXN-DEMO-80377','Credited'],['Sep','5000','2026-09-29','TXN-DEMO-90545','Credited'],['Oct','5000','2026-10-31','TXN-DEMO-10619','Credited'],['Nov','5000','','TXN-DEMO-11284','Delayed']];
const st=['Credited','Credited','Credited','Credited','Credited','Credited','Credited','Credited','Credited','Credited','Processing','Pending verification','Delayed','On hold','Credited','Credited','Credited','Credited'];
const reasons={Processing:'Batch queued for release',  'Pending verification':'Attendance not yet verified by supervisor',Delayed:'Bank detail mismatch flagged for correction',  'On hold':'Supervisor approval outstanding',Rejected:'Duplicate payment request',Credited:''};
N2.PAYS=[];for(let i=0;i<48;i++){const s=N2.PS[Math.floor(rnd()*10)],d=N2.DIST[s][Math.floor(rnd()*3)],x=st[Math.floor(rnd()*st.length)];N2.PAYS.push({id:'P-'+(5100+i),pid:'DEMO-A-'+String(1000+Math.floor(rnd()*8999)),state:s,district:d,month:'Nov',amount:N2.CFG.stipend,status:x,reason:reasons[x],txn:x==='Credited'||x==='Processing'?'TXN-DEMO-'+(20000+i*37):'-',repeat:rnd()<.12})}
/* grievances */
N2.GRV=[
['SUR-24-0187','Stipend not received','Meera Patil (you)','Pune, Maharashtra','Submitted','District coordinator','2026-11-30','2 days ago','5 working days',0],
['SUR-24-0150','Unsafe working conditions','Participant (confidential)','Gumla, Jharkhand','Under review','State authority','2026-11-19','Yesterday','3 working days',2],
['SUR-24-0129','Attendance dispute','Participant','Kutch, Gujarat','Resolved','Host coordinator','2026-11-08','5 days ago','Closed',0],
['SUR-24-0121','Incorrect stipend amount','Participant','Gaya, Bihar','Resolved','District coordinator','2026-11-05','1 week ago','Closed',1],
['SUR-24-0115','Harassment or discrimination','Participant (confidential)','Dibrugarh, Assam','Escalated','National grievance authority','2026-11-03','Today','2 working days',3],
['SUR-24-0098','Project allocation issue','Participant','Madurai, Tamil Nadu','Resolved','District coordinator','2026-10-27','2 weeks ago','Closed',1],
['SUR-24-0090','Accessibility concern','Participant','Mysuru, Karnataka','Under review','State authority','2026-10-24','3 days ago','5 working days',2],
['SUR-24-0077','Supervisor misconduct','Participant (confidential)','Udaipur, Rajasthan','Escalated','State authority','2026-10-18','Yesterday','2 working days',2],
['SUR-24-0066','Host organisation misconduct','Participant','Koraput, Odisha','Under review','District coordinator','2026-10-12','4 days ago','5 working days',1],
['SUR-24-0058','Medical or personal difficulty','Participant','Lucknow, Uttar Pradesh','Resolved','District coordinator','2026-10-09','3 weeks ago','Closed',0],
['SUR-24-0041','Deferral request','Participant','Nashik, Maharashtra','Resolved','District coordinator','2026-10-02','3 weeks ago','Closed',0],
['SUR-24-0033','Stipend not received','Participant','Patna, Bihar','Under review','District coordinator','2026-09-28','Today','3 working days',1]].map(r=>({id:r[0],cat:r[1],by:r[2],loc:r[3],status:r[4],auth:r[5],date:r[6],upd:r[7],eta:r[8],lvl:r[9]}));
N2.ESC=['Participant','Host coordinator','District coordinator','State authority','National grievance authority'];
N2.GCATS=['Stipend not received','Incorrect stipend amount','Attendance dispute','Project allocation issue','Unsafe working conditions','Harassment or discrimination','Accessibility concern','Supervisor misconduct','Host organisation misconduct','Medical or personal difficulty','Deferral request','Exemption request','Other complaint'];
/* community needs */
N2.NEED_CATS=['Education','Healthcare outreach','Agriculture','Environment','Sanitation and waste','Climate resilience','Rural infrastructure','Digital service','Water access','Women and child support','Elderly care support','Disability inclusion','Disaster preparedness'];
N2.NEEDS=[
['Reading support for Class 3 to 5 in a tribal block','Education','Jharkhand','Gumla','Approved','Funded',12,'Jal Seva Foundation (fictional)',420],
['Handwashing and nutrition awareness in anganwadi clusters','Healthcare outreach','Odisha','Koraput','Active','Funded',18,'Utkal Gram Vikas (fictional)',1900],
['Soil health card awareness for small farmers','Agriculture','Maharashtra','Nashik','Active','Funded',10,'Krishi Sahayak Trust (fictional)',650],
['Village pond desilting awareness and water budgeting','Climate resilience','Rajasthan','Barmer','Awaiting funding','Awaiting',14,'Thar Jal Samiti (fictional)',2300],
['Ward-level waste segregation drive','Sanitation and waste','Tamil Nadu','Madurai','Active','Funded',9,'Nagar Mitra Collective (fictional)',5200],
['Community library and digital literacy corner','Digital service','Bihar','Gaya','Approved','Funded',11,'Gyan Setu Trust (fictional)',900],
['Heat action awareness in informal settlements','Climate resilience','Gujarat','Kutch','Technical review','Awaiting',8,'Kutch Sahayog (fictional)',3100],
['Playground and public space upkeep','Rural infrastructure','Uttar Pradesh','Gorakhpur','Completed','Funded',6,'Gram Nirman Samiti (fictional)',780],
['Flood preparedness mapping of low-lying wards','Disaster preparedness','Assam','Dibrugarh','District verification','Awaiting',10,'Brahmaputra Aid Network (fictional)',1500],
['Sapling nursery and school plantation','Environment','Karnataka','Mysuru','Completed','Funded',7,'Hasiru Yuva (fictional)',640],
['Digitising local health camp records','Digital service','Maharashtra','Pune','Initial screening','Awaiting',8,'Pune Citizens Health Forum (fictional)',2100],
['Accessible learning materials for children with low vision','Disability inclusion','Karnataka','Belagavi','Submitted','Awaiting',12,'Drishti Learning Centre (fictional)',160],
['Elderly home-visit companionship programme','Elderly care support','Tamil Nadu','Coimbatore','Approved','Funded',9,'Anbu Illam Trust (fictional)',340],
['Women self-help group bookkeeping support','Women and child support','Uttar Pradesh','Varanasi','Active','Funded',10,'Stree Shakti Mandal (fictional)',480]].map((r,i)=>({id:'NEED-'+(301+i),title:r[0],cat:r[1],state:r[2],district:r[3],status:r[4],fund:r[5],weeks:r[6],org:r[7],affected:r[8]}));
N2.NEED_FLOW=['Submitted','Initial screening','District verification','Technical review','Approved','Project created','Participants matched'];
/* projects with outcome records (Pramaan) */
N2.PROJ=[
['PRJ-1001','Reading support, Gumla tribal block','Education','Jharkhand','Gumla','Jal Seva Foundation (fictional)','A',22,'Children reading at grade level','31%','55%','49%','Verified',.86,4.4,'Aarohan Industries CSR'],
['PRJ-1002','Anganwadi nutrition awareness','Healthcare outreach','Odisha','Koraput','Utkal Gram Vikas (fictional)','A',16,'Households with correct handwashing practice','38%','70%','61%','Under district verification',.79,4.2,'Aarohan Industries CSR'],
['PRJ-1003','Soil health awareness','Agriculture','Maharashtra','Nashik','Krishi Sahayak Trust (fictional)','A',12,'Farmers using soil test recommendations','12%','35%','28%','Independently sampled',.82,4.0,'Bhumi Foundation'],
['PRJ-1004','Ward waste segregation','Sanitation and waste','Tamil Nadu','Madurai','Nagar Mitra Collective (fictional)','A+B',30,'Households segregating at source','22%','60%','57%','Verified',.9,4.6,'Nirmaan Infra CSR'],
['PRJ-1005','Community digital corner','Digital service','Bihar','Gaya','Gyan Setu Trust (fictional)','B',14,'People trained in basic digital tasks','0','800','612','Awaiting community feedback',.74,4.1,'Lakshya Tech Foundation'],
['PRJ-1006','School plantation and nursery','Environment','Karnataka','Mysuru','Hasiru Yuva (fictional)','B',18,'Saplings surviving at 6 months','0','3000','2410','Verified',.88,4.5,'Host institution contributions'],
['PRJ-1007','Public space upkeep','Rural infrastructure','Uttar Pradesh','Gorakhpur','Gram Nirman Samiti (fictional)','A',9,'Sites repaired and in use','0','12','11','Verified',.84,4.3,'Local bodies community fund'],
['PRJ-1008','Heat action awareness','Climate resilience','Gujarat','Kutch','Kutch Sahayog (fictional)','A',11,'Households with a heat action plan','5%','40%','','Awaiting supervisor review',.0,0,'Central programme allocation'],
['PRJ-1009','Women SHG bookkeeping','Digital service','Uttar Pradesh','Varanasi','Stree Shakti Mandal (fictional)','A+B',13,'SHGs with up-to-date books','18%','70%','44%','Returned for correction',.55,3.6,'Vidya Charitable Trust'],
['PRJ-1010','Flood preparedness mapping','Climate resilience','Assam','Dibrugarh','Brahmaputra Aid Network (fictional)','A',10,'Wards with a mapped evacuation route','0','25','','Submitted',.0,0,'State government co-contributions']].map(r=>({id:r[0],title:r[1],sector:r[2],state:r[3],district:r[4],host:r[5],path:r[6],people:r[7],ind:r[8],base:r[9],target:r[10],actual:r[11],status:r[12],sat:r[13],rating:r[14],funder:r[15]}));
N2.VSTAGES=['Submitted','Awaiting supervisor review','Awaiting community feedback','Under district verification','Independently sampled','Verified'];
N2.VOTHER=['Returned for correction','Rejected'];
N2.HOSTS=[['Jal Seva Foundation (fictional)',96,true,'None'],['Utkal Gram Vikas (fictional)',91,true,'Sampled, no issues'],['Krishi Sahayak Trust (fictional)',88,true,'Pending'],['Nagar Mitra Collective (fictional)',93,true,'Sampled, minor note'],['Gyan Setu Trust (fictional)',84,true,'Pending'],['Stree Shakti Mandal (fictional)',61,false,'Under review: additionality query']].map(r=>({host:r[0],score:r[1],decl:r[2],audit:r[3]}));
/* awards and recognition */
N2.AWARDS=['Outstanding Youth Service Award','Best Community Project Award','Leadership in Service Award','Innovation in Community Service','Sustainability Champion','Excellence in Digital Service','Rural Impact Award','Team Service Award'];
N2.NOMS=[['Best Community Project Award','Ward waste segregation, Madurai','Team','District review','Madurai, Tamil Nadu'],['Leadership in Service Award','Priya Nair','Pathway A','Supervisor recommendation','Kutch, Gujarat'],['Excellence in Digital Service','Gaya digital corner team','Team','Institution verification','Gaya, Bihar'],['Sustainability Champion','Mysuru school plantation','Team','Final approval','Mysuru, Karnataka'],['Rural Impact Award','Gumla reading support','Team','Announced','Gumla, Jharkhand'],['Innovation in Community Service','Kiran Das','Pathway B','Nomination','Cachar, Assam']].map(r=>({award:r[0],nominee:r[1],type:r[2],stage:r[3],loc:r[4]}));
N2.ASTAGES=['Nomination','Supervisor recommendation','Institution verification','District review','Final approval','Announced'];
/* campaigns */
N2.CAMP=[['Campus orientation roadshows','College orientations',12400,5100,820,2600,'Illustrative'],['Short video explainers on stipend and safety','Instagram and YouTube',186000,41200,3100,9400,'Illustrative'],['Community meetings in pilot districts','Community meetings',9800,6200,1450,3300,'Illustrative'],['Plain-language FAQ on the official site','Official website',54000,12800,640,21000,'Illustrative'],['Parent and guardian information evenings','Community meetings',6100,3800,390,1900,'Illustrative'],['Regional newspaper explainer series','TV and newspapers',120000,8300,210,5200,'Illustrative']].map(r=>({name:r[0],channel:r[1],reach:r[2],eng:r[3],reg:r[4],faq:r[5]}));
N2.CHANNELS=[['Instagram',34],['YouTube',31],['College orientations',22],['TV and newspapers',17],['Community meetings',15],['MY Bharat (concept)',9],['Official website',8],['WhatsApp groups',12]];
N2.FAQ=[
['Is this military service?','No. NYSP is a proposed civilian programme. Tasks are community work such as education support, health information, environment and digital service.'],
['Will college students have to leave their studies?','No. The college pathway is campus-based service delivered through colleges, NSS or approved partners. It is not a 12-month residential programme.'],
['How long is Pathway A?','12 months for non-college participants, with training, supervised placements and a performance review. Dates and stages are configurable subject to policy approval.'],
['Will I get a stipend?','Pathway A is proposed as stipend-supported. The amount is not decided. Figures in this prototype are an illustrative assumption. College students do not get a monthly stipend wallet by default.'],
['Can people with disabilities take part?','Yes. The design includes accessibility accommodations, adjusted placements and disability exemptions where needed. See the Suraksha centre.'],
['What if I have a medical or personal difficulty?','You can request an exemption, a temporary deferral or an appeal. These routes are separate from complaints.'],
['Can I choose my service area?','Participants state preferences and skills. Matching also depends on local needs, host capacity and safety. A choice is not guaranteed.'],
['How am I protected?','Insurance, safety training, accredited hosts, supervisor availability and a confidential complaint route for harassment and safety issues.'],
['What if my stipend is late?','Check payment status in your wallet, then raise a Stipend not received ticket. Delays are tracked and visible to administrators.'],
['How is the programme monitored?','Verified project outcomes, random sampling, independent evaluation, public financial disclosure and integrity alerts.'],
['Does completing service guarantee a government job?','No. Recognition may include a certificate, a skills record and proposed opportunities. No employment is guaranteed.'],
['Where do I complain?','In Suraksha. You get a ticket number, can track status and can escalate. Safety and harassment complaints use a separate confidential route.']];
N2.MYTHS=[
['Myth','Young people will replace paid workers.','Fact: Every host must declare additionality. Work must not replace permanent or contract workers, must have a demonstrated need and a supervision plan. Random audits check this.'],
['Myth','Service is just free labour.','Fact: Pathway A is proposed with a stipend, insurance, training and a verified service record. The design also tracks whether projects deliver real outcomes.'],
['Myth','College students will be pulled out of class.','Fact: Pathway B is campus-based and delivered through approved institutional units. Rules are configurable and subject to institutional and regulatory approval.'],
['Myth','Companies will control the programme.','Fact: Partners have no role in participant selection, public messaging or policy. A concentration safeguard flags over-dependence on any single source.'],
['Myth','Completion guarantees a government job.','Fact: No. Recognition is a certificate, a verified record and proposed opportunities, not guaranteed employment.']];
/* notifications by role */
const nt=(id,cat,title,body,when)=>({id,cat,title,body,when});
N2.NOTIFS={
noncollege:[nt('a1','Stipend updates','November stipend delayed','Bank detail mismatch flagged. Check your wallet and update details if needed.','Today'),nt('a2','Attendance reminders','Attendance pending verification','Your supervisor has 3 days left to verify last week.','Yesterday'),nt('a3','Training reminders','Module 6 due','Complete Community Communication before the review.','2 days ago'),nt('a4','Performance reviews','Mid-service review scheduled','Review window opens next month.','4 days ago'),nt('a5','Grievance updates','Ticket SUR-24-0187 received','Assigned to District coordinator. Expected response in 5 working days.','2 days ago'),nt('a6','Award nominations','You were nominated','Leadership in Service Award, supervisor recommendation stage.','1 week ago'),nt('a7','Policy announcements','Safety guidelines updated','Updated host safety checklist is available.','1 week ago')],
college:[nt('b1','Project allocation','Team invitation','Join the Campus Waste Audit team.','Today'),nt('b2','Training reminders','Orientation module available','Complete the campus service orientation.','Yesterday'),nt('b3','Registration updates','Service record updated','6 service hours were verified by your NSS unit.','2 days ago'),nt('b4','Policy announcements','Academic recognition status','Credit treatment is subject to institutional and regulatory approval.','1 week ago'),nt('b5','Award nominations','Award window open','Campus project awards close soon.','1 week ago')],
admin:[nt('c1','Stipend updates','12 payments flagged delayed','Bank detail mismatches in 4 states.','Today'),nt('c2','Policy announcements','Funding shortfall warning','Year 3 core fund is not yet fully secured.','Today'),nt('c3','Grievance updates','3 escalated grievances','One confidential case needs national review.','Yesterday'),nt('c4','Payment delays','Nirmaan Infra CSR receipt overdue','Commitment received at 50%.','3 days ago'),nt('c5','Policy announcements','Independent evaluation report received','Findings published to the transparency page.','1 week ago')],
coordinator:[nt('d1','Project allocation','5 projects awaiting district verification','Pune and Nashik.','Today'),nt('d2','Stipend updates','8 payments awaiting approval','Supervisor approvals outstanding.','Yesterday'),nt('d3','Grievance updates','Ticket SUR-24-0187 assigned','Stipend not received, respond within 5 working days.','2 days ago'),nt('d4','Policy announcements','Needs awaiting review','4 community needs in screening.','3 days ago')],
csr:[nt('e1','Policy announcements','Quarterly utilisation statement ready','Your funded projects are 70% utilised.','Today'),nt('e2','Policy announcements','Project outcome verified','Ward waste segregation, Madurai.','3 days ago'),nt('e3','Payment delays','Tranche 2 pending','Receipt not yet recorded by programme.','1 week ago')],
ngo:[nt('f1','Project allocation','4 participants matched','Reading support, Gumla.','Today'),nt('f2','Attendance reminders','Verify weekly attendance','12 records waiting for host confirmation.','Yesterday'),nt('f3','Policy announcements','Additionality declaration due','Renew before next intake.','1 week ago')],
auditor:[nt('g1','Policy announcements','Sampling frame ready','40 projects selected for this evaluation cycle.','Today'),nt('g2','Grievance updates','Integrity alert','Attendance anomaly cluster in one district.','Yesterday'),nt('g3','Policy announcements','Corrective action update','2 of 5 recommendations closed.','1 week ago')],
public:[nt('h1','Policy announcements','Annual accountability report preview','Illustrative demo report is available.','Today'),nt('h2','Policy announcements','Public consultation open','Share your views on service design.','3 days ago')]};
N2.NCATS=['Registration updates','Eligibility verification','Project allocation','Training reminders','Attendance reminders','Stipend updates','Payment delays','Performance reviews','Award nominations','Grievance updates','Policy announcements'];
/* skills */
N2.SKILLS=['Communication','Teamwork','Problem-solving','Digital literacy','Civic awareness','Leadership','Project coordination','Sector-specific competency'];
N2.TRAIN=[['Orientation to national service',true],['Safety and conduct',true],['Foundational skills',true],['Community communication',true],['Digital basics',true],['Project planning',false],['Sector module: Healthcare information',false],['Final assessment preparation',false]];
/* college marketplace */
N2.CPROJ=[['CP-01','Campus waste audit','Sanitation and waste','Bengaluru Urban','Campus',48,12,'Approved Campus Project Partner: Building India Impact Chapter (one of several approved partners)'],['CP-02','Digital literacy for support staff','Digital service','Bengaluru Urban','Campus + nearby community',30,8,'NSS unit'],['CP-03','Neighbourhood school reading buddies','Education','Mysuru','Local school',60,20,'Approved NGO: Hasiru Yuva (fictional)'],['CP-04','Water conservation survey','Climate resilience','Belagavi','Village cluster',40,10,'Institutional partner'],['CP-05','Campus biodiversity register','Environment','Bengaluru Urban','Campus',36,9,'NSS unit'],['CP-06','Health information stall support','Healthcare outreach','Mysuru','Primary health centre',24,6,'Approved NGO, non-clinical only']].map(r=>({id:r[0],title:r[1],cat:r[2],loc:r[3],site:r[4],hours:r[5],seats:r[6],by:r[7]}));
N2.REPORTS=['National funding','State-wise expenditure','Stipend payments','Funding partner contributions','Project outcomes','Participant completion','Public acceptance','Grievances','Safety','Independent evaluations','CSR utilisation','Annual programme performance'];
N2.EVAL=[['Pilot year 1 independent evaluation','Pilot year 1','38 projects','412 participants','Stipends were paid on time in most districts; supervision gaps in remote blocks.','Add supervisor coverage targets; publish district payment timelines.','Two of three actions done','1'],['Mid-year payment reliability review','Pilot year 2, first half','22 projects','260 participants','Delays clustered around bank detail mismatches.','Introduce correction alerts before the payment cycle.','Done','0'],['Host additionality audit','Pilot year 2','31 hosts','Not applicable','One host query on possible substitution of paid staff.','Suspend new placements pending review; strengthen declaration checks.','In progress','1']].map(r=>({title:r[0],period:r[1],projects:r[2],people:r[3],finding:r[4],rec:r[5],action:r[6],pending:+r[7]}));
N2.AUDITS=[['Annual financial audit, pilot year 1','Unqualified opinion (illustrative)','Closed'],['Quarterly utilisation review','Two minor reconciliation notes','2 actions open'],['CSR compliance check','All partners within declared terms (illustrative)','Closed']];
N2.ALERTS=[['Attendance anomalies','Identical attendance patterns across 14 records in one district','Medium','Under review'],['Duplicate project records','2 near-identical project submissions detected','Low','Merged'],['Unusual expenditure','Training spend 38% above district median','Medium','Explanation requested'],['Repeated host complaints','One host has 3 complaints in 60 days','High','Placement suspended'],['Delayed payments','12 payments over 10 days late','High','Action plan sent'],['Unverified outcomes','8 completed projects lack verification','Medium','Verification queued'],['Random participant verification','60 of 60 sampled participants confirmed this cycle','Info','Closed']].map(r=>({type:r[0],detail:r[1],sev:r[2],status:r[3]}));
N2.PARTNER_TYPES=['Corporate CSR partners','Foundations','NGOs','Universities','Colleges','Government institutions','Local bodies','Community organisations','Technical and training partners'];
N2.OPPS=['Funding community projects','Supporting training','Providing digital tools','Providing equipment','Offering mentors','Supporting skills certification','Supporting project evaluation'];
N2.STUDENT_PROJ_DEFAULT=[];
})();
