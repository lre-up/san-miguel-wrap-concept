// PLACEHOLDER content. Every project, status, cost, lead and date here is an example written for the concept.
// Text says what each kind of project does. It makes no claims about existing conditions at real places.
// Fields follow the RFP: cost, permits, timeline, stakeholders, lead agency and values at risk protected.
// b = basin id in geo.js, p = values at risk protected (L life safety, W water, T transportation, U utilities, P property)
// s = status: 0 proposed, 1 funded, 2 under way, 3 done. u = date of the last update.
const STATUS=['Proposed','Funded','Under way','Done'];
const PROJECTS=[
{t:'Debris basin above town',b:'0106',when:'before',h:'debris',p:'LP',s:1,u:'Jul 2028',cost:'$1.2M to $1.8M',time:'24 to 36 months',lead:'County emergency management',with:'Town public works, land managers, landowners',permit:'Section 404 permit likely, county grading permit',fund:'FEMA mitigation grants, CWCB grants',
 what:'Build a basin at a canyon mouth to catch rock and burned timber before it reaches homes and streets.',why:'Steep side canyons can drop debris straight onto a valley floor.'},
{t:'Backup water intake',b:'0103',when:'before',h:'flood',p:'W',s:0,u:'Jun 2028',cost:'$250,000 to $400,000',time:'12 to 18 months',lead:'Water provider',with:'Watershed coalition, state drinking water program',permit:'Section 404 permit likely',fund:'CWCB grants, State Revolving Fund',
 what:'Add a second intake with a sediment screen, so a water system can switch sources when a stream runs with ash.',why:'Ash and sediment can shut down an intake after a fire.'},
{t:'Larger road culverts',b:'0101',when:'before',h:'flood',p:'TL',s:2,u:'Aug 2028',cost:'$600,000 to $900,000',time:'18 to 24 months',lead:'County road and bridge',with:'State transportation department, fire district',permit:'Section 404 permit likely, right-of-way permit',fund:'FEMA mitigation grants, county match',
 what:'Replace small culverts with crossings that can pass post-fire flow and debris.',why:'Keeping a mountain road open protects residents and responders.'},
{t:'Highway and utility bank protection',b:'0704',when:'before',h:'corridor',p:'TU',s:0,u:'Jun 2028',cost:'$350,000 to $500,000',time:'12 to 18 months',lead:'State transportation department',with:'Power utility, landowners',permit:'Section 404 permit likely',fund:'State highway funds, utility match',
 what:'Strengthen the banks where a river runs beside a road or buried utility lines.',why:'Channels can move sideways when they carry extra sediment.'},
{t:'Beaver-based floodplain repair',b:'0108',when:'before',h:'erosion',p:'W',s:3,u:'May 2028',cost:'$120,000 to $220,000',time:'12 months, then yearly upkeep',lead:'Watershed coalition',with:'Land managers, landowners, youth corps',permit:'Nationwide permit, landowner agreements',fund:'CWCB grants, private foundations',
 what:'Install low wood structures that spread water across a valley floor and trap sediment, building on the 2024 beaver restoration assessment.',why:'Wide valley bottoms can hold sediment that would otherwise travel downstream.'},
{t:'Side channel reconnection',b:'0303',when:'before',h:'corridor',p:'WP',s:1,u:'Jul 2028',cost:'$180,000 to $300,000',time:'12 to 18 months',lead:'Watershed coalition',with:'Ranchers, landowners, ditch company',permit:'Section 404 permit likely, floodplain permit',fund:'CWCB grants',
 what:'Reopen side channels so high water can spread out.',why:'Giving a creek room upstream reduces pressure on properties below.'},
{t:'Forest thinning on steep slopes',b:'0105',when:'before',h:'debris',p:'LPU',s:2,u:'Aug 2028',cost:'$900,000 to $1.4M',time:'36 months in phases',lead:'Federal land manager',with:'State forest service, power utility, fire district',permit:'Federal environmental review',fund:'State forest restoration grants, federal wildfire funds',
 what:'Thin dense forest on slopes likely to send debris into a creek after a severe burn.',why:'A less severe burn means less runoff and less debris.'},
{t:'Ditch headgate protection',b:'0402',when:'before',h:'erosion',p:'W',s:3,u:'Apr 2028',cost:'$90,000 to $150,000',time:'6 to 9 months',lead:'Ditch company',with:'Ranchers, water users, conservation district',permit:'None expected',fund:'CWCB grants, ditch company match',
 what:'Add trash racks and a sediment bypass at irrigation headgates.',why:'Pulses of sediment can bury a headgate during irrigation season.'},
{t:'Rain and stream gauge network',b:'0112',when:'before',h:'flood',p:'L',s:2,u:'Aug 2028',cost:'$180,000 to $260,000',time:'9 to 12 months',lead:'County emergency management',with:'National Weather Service, U.S. Geological Survey, fire districts',permit:'Site access agreements',fund:'FEMA mitigation grants, county match',
 what:'Place rain and stream gauges that send alerts to dispatch.',why:'Post-fire floods can arrive quickly, so warnings depend on gauges high in the basin.'},
{t:'Sediment storage reach',b:'0203',when:'before',h:'erosion',p:'WT',s:0,u:'Jun 2028',cost:'$220,000 to $380,000',time:'12 to 18 months',lead:'Conservation district',with:'Ranchers, landowners, watershed coalition',permit:'Section 404 permit likely',fund:'CWCB grants, NRCS programs',
 what:'Widen a stretch of creek so sediment settles before it reaches the river.',why:'Flat reaches just above a confluence are a natural place for sediment to drop out.'},
{t:'Flood alerts and evacuation triggers',b:'0106',when:'after',step:'First 24 hours',h:'flood',p:'L',s:3,u:'Mar 2028',cost:'$40,000 to $70,000 to prepare',time:'Ready in advance',lead:'County emergency management',with:'Sheriff, fire districts, National Weather Service',permit:'None expected',fund:'County budget',
 what:'Use rainfall amounts agreed in advance to close roads and move people out of debris flow paths.',why:'Decisions made ahead of time save the minutes that matter.'},
{t:'Burn severity and hazard check',b:'0112',when:'after',step:'First week',h:'debris',p:'LWTUP',s:1,u:'Jul 2028',cost:'$30,000 to $60,000 per fire',time:'Within about a week of containment',lead:'Federal land manager',with:'County, U.S. Geological Survey, watershed coalition',permit:'None expected',fund:'Burned area response funds on federal land, county budget elsewhere',
 what:'Map how severely each basin burned, then rerun this plan\'s hazard maps with the real burn area.',why:'The maps on this site are planning scenarios. A real fire changes the picture.'},
{t:'Intake shutoff and backup supply',b:'0704',when:'after',step:'First week',h:'erosion',p:'W',s:0,u:'Jun 2028',cost:'$50,000 to $90,000 to prepare',time:'Ready in advance',lead:'Water provider',with:'State drinking water program, neighboring systems',permit:'Emergency supply agreements',fund:'Water provider budget',
 what:'Close intakes when water turns dark, switch to stored water and begin testing.',why:'Closing early keeps ash and sediment out of a treatment plant.'},
{t:'Culvert and debris clearing',b:'0603',when:'after',step:'First month',h:'debris',p:'TL',s:1,u:'Jul 2028',cost:'$75,000 to $150,000 per season',time:'Through the first rainy season',lead:'County road and bridge',with:'State transportation department, contractors on call',permit:'Emergency authorization',fund:'FEMA Public Assistance if a disaster is declared, county budget',
 what:'Keep crossings open with contractors who are already under agreement.',why:'A blocked culvert can turn a small flood into a washed-out road.'},
{t:'Mulching and seeding',b:'0602',when:'after',step:'First season',h:'erosion',p:'WP',s:0,u:'Jun 2028',cost:'$1,500 to $3,000 per acre',time:'Before the first summer storms',lead:'Conservation district',with:'NRCS, land managers, ranchers, landowners',permit:'Landowner agreements',fund:'NRCS Emergency Watershed Protection Program',
 what:'Cover severely burned slopes with mulch and native seed.',why:'Ground cover slows erosion while plants recover.'}
];
// Example schedule. Tasks are [name, first month, last month]. Month 1 starts at the February 15, 2027 contract start in the RFP.
// Meetings and reviews are placed by months after the start. Each CWCB review falls at least three weeks after its task ends, as the RFP requires.
const TASKS=[
['Vision and goals',1,3],['Outreach and core group',1,18],['Data and gap analysis',2,6],['Post-fire hazard analysis',5,10],['Susceptibility analysis',10,13],['Pre- and post-disaster plans',12,16],['Project management',1,18]];
const MEETINGS=[[1,'Kickoff and vision','in person'],[6,'Values at risk','virtual'],[12,'Hazard results','virtual'],[15.5,'Draft plan review','in person']];
const REVIEWS=[[11,'Mid-point check-in','after hazard analysis'],[14,'Susceptibility overview','after susceptibility analysis'],[17,'Final WRAP review','after the plans']];
// The two plans are featured at the top of the library
const PLANS=[
['Pre-Disaster Preparedness Plan','What to build, fix and protect before a fire, with costs and timelines.','before'],
['Post-Disaster Preparedness Plan','Who does what in the hours, weeks and months after a fire.','after']];
// Document groups: heading, then [title, plain description, format, preview]. Titles follow the RFP deliverables. Formats are examples.
const DOCS=[
['Hazards and maps',[['Hydrology and hydraulics','How much water arrives, how fast, and where it goes','PDF','flood'],['Fluvial hazard zones','Where creeks could shift course','PDF','corridor'],['Debris flow','Where rock, ash and burned trees could move','PDF','debris'],['Hillslope and gully erosion','Where bare slopes could wash out','PDF','erosion'],['Post-fire susceptibility report','Which places are most at risk, and why','PDF','risk'],['GIS data package','The map layers behind this site','GIS files','layers']]],
['Goals and background',[['Vision, goals and objectives','What the community wants the plan to achieve','PDF','river'],['Project data sheets','Cost, permits, timeline and lead for each project','PDF','pins'],['Stream assessment','The condition of the creeks today','PDF','creeks'],['Data gap summary','What is known, and what still needs study','PDF','values']]],
['Meetings and handouts',[['Fact sheets','Short handouts for residents and landowners','PDF','sheet'],['Meeting presentations','Slides from all four stakeholder meetings','Slides','slide'],['Meeting notes','What was decided, and who is doing what','PDF','notes'],['Communication plan','When and how updates are shared','PDF','dates']]],
// Existing studies listed in the RFP
['Earlier studies',[['Community Wildfire Protection Plan','San Miguel County','','peaks'],['Critical Community Watershed Wildfire Protection Plan','Montrose County, 2023','','canyons'],['Beaver Restoration Opportunity Assessment','San Miguel Watershed, 2024','','creeks'],['Integrated hydrological model','San Miguel Watershed Coalition','','layers'],['Parameterization of Wildfire Impacts in a Fire-Prone Colorado Headwater Basin','Bonwell, Colorado School of Mines thesis','','sheet']]]];
