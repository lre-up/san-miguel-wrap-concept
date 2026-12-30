// PLACEHOLDER content. Every project, cost, lead and date here is an example written for the concept.
// Fields follow the RFP: cost, permits, timeline, stakeholders, lead agency and values at risk protected.
// b = basin id in geo.js, p = values at risk protected (L life safety, W water, T transportation, U utilities, P property)
const PROJECTS=[
{t:'Debris basin above town',b:'0106',when:'before',h:'debris',p:'LP',cost:'$1.2M to $1.8M',time:'24 to 36 months',lead:'County emergency management',with:'Town public works, land managers, landowners',permit:'Section 404 permit likely, county grading permit',fund:'FEMA Hazard Mitigation Assistance, CWCB grants',
 what:'Build a basin at the canyon mouth that catches rock and burned timber before it reaches homes and streets.',why:'Steep tributaries drop straight into the valley floor here, with little room for debris to slow down.'},
{t:'Backup water intake',b:'0103',when:'before',h:'flood',p:'W',cost:'$250,000 to $400,000',time:'12 to 18 months',lead:'Water provider',with:'Watershed coalition, state drinking water program',permit:'Section 404 permit likely',fund:'CWCB grants, State Revolving Fund',
 what:'Add a second intake with a sediment screen so the system can switch sources when the stream runs with ash.',why:'One stream supplies the system today, and ash or sediment could shut it down.'},
{t:'Larger road culverts',b:'0101',when:'before',h:'flood',p:'TL',cost:'$600,000 to $900,000',time:'18 to 24 months',lead:'County road and bridge',with:'State transportation department, fire district',permit:'Section 404 permit likely, right-of-way permit',fund:'FEMA Hazard Mitigation Assistance, county match',
 what:'Replace four undersized culverts with crossings that can pass post-fire flow and debris.',why:'The road is the only way in and out for residents and responders.'},
{t:'Road crossing protection',b:'0109',when:'before',h:'corridor',p:'TU',cost:'$350,000 to $500,000',time:'12 to 18 months',lead:'State transportation department',with:'Power utility, landowners',permit:'Section 404 permit likely',fund:'State highway funds, utility match',
 what:'Armor the banks where the creek runs beside the highway and buried utility lines.',why:'The channel is likely to move sideways when it carries extra sediment.'},
{t:'Beaver-based floodplain repair',b:'0108',when:'before',h:'erosion',p:'W',cost:'$120,000 to $220,000',time:'12 months, then yearly upkeep',lead:'Watershed coalition',with:'Land managers, landowners, youth corps',permit:'Nationwide permit, landowner agreements',fund:'CWCB grants, private foundations',
 what:'Install low wood structures that spread water across the valley floor and trap sediment, building on the 2024 beaver restoration assessment.',why:'Wide valley bottoms can store sediment that would otherwise travel to downstream intakes.'},
{t:'Side channel reconnection',b:'0303',when:'before',h:'corridor',p:'WP',cost:'$180,000 to $300,000',time:'12 to 18 months',lead:'Watershed coalition',with:'Landowners, ditch company',permit:'Section 404 permit likely, floodplain permit',fund:'CWCB grants',
 what:'Lower two old berms so high water can spread into side channels.',why:'Giving the creek room here reduces pressure on properties downstream.'},
{t:'Forest thinning on steep slopes',b:'0105',when:'before',h:'debris',p:'LPU',cost:'$900,000 to $1.4M',time:'36 months in phases',lead:'Federal land manager',with:'State forest service, power utility, fire district',permit:'Federal environmental review',fund:'State forest restoration grants, federal wildfire funds',
 what:'Thin dense forest on the slopes most likely to send debris into the creek after a severe burn.',why:'Lower burn severity is the most direct way to reduce runoff and debris.'},
{t:'Ditch headgate protection',b:'0402',when:'before',h:'erosion',p:'W',cost:'$90,000 to $150,000',time:'6 to 9 months',lead:'Ditch company',with:'Water users, conservation district',permit:'None expected',fund:'CWCB grants, ditch company match',
 what:'Add trash racks and a sediment bypass at two headgates.',why:'Sediment pulses could bury the headgates during irrigation season.'},
{t:'Rain and stream gauge network',b:'0112',when:'before',h:'flood',p:'L',cost:'$180,000 to $260,000',time:'9 to 12 months',lead:'County emergency management',with:'National Weather Service, U.S. Geological Survey, fire districts',permit:'Site access agreements',fund:'FEMA Hazard Mitigation Assistance, county match',
 what:'Place eight rain gauges and three stream gauges that send alerts to dispatch.',why:'Post-fire floods can arrive within minutes, so warnings depend on gauges high in the basin.'},
{t:'Sediment storage reach',b:'0203',when:'before',h:'erosion',p:'WT',cost:'$220,000 to $380,000',time:'12 to 18 months',lead:'Conservation district',with:'Ranchers, landowners, watershed coalition',permit:'Section 404 permit likely',fund:'CWCB grants, NRCS programs',
 what:'Widen a stretch of the lower creek so sediment settles before it reaches the river.',why:'This is the last flat reach above the confluence.'},
{t:'Flood alerts and evacuation triggers',b:'0106',when:'after',step:'First 24 hours',h:'flood',p:'L',cost:'$40,000 to $70,000 to prepare',time:'Ready in advance',lead:'County emergency management',with:'Sheriff, fire districts, National Weather Service',permit:'None expected',fund:'County budget',
 what:'Use rainfall amounts agreed in advance to close roads and move people out of debris flow paths.',why:'Decisions made ahead of time save the minutes that matter.'},
{t:'Burn severity and hazard check',b:'0112',when:'after',step:'First week',h:'debris',p:'LWTUP',cost:'$30,000 to $60,000 per fire',time:'Within 7 days of containment',lead:'Federal land manager',with:'County, U.S. Geological Survey, watershed coalition',permit:'None expected',fund:'Federal burned area response funds',
 what:'Map how severely each basin burned, then rerun this plan\'s hazard maps with the real burn area.',why:'The maps on this site are planning scenarios. A real fire changes the picture.'},
{t:'Intake shutoff and backup supply',b:'0103',when:'after',step:'First week',h:'erosion',p:'W',cost:'$50,000 to $90,000 to prepare',time:'Ready in advance',lead:'Water provider',with:'State drinking water program, neighboring systems',permit:'Emergency supply agreements',fund:'Water provider budget',
 what:'Close intakes when water turns dark, switch to stored water and begin testing.',why:'Closing early keeps ash and sediment out of the treatment plant.'},
{t:'Culvert and debris clearing',b:'0109',when:'after',step:'First month',h:'debris',p:'TL',cost:'$75,000 to $150,000 per season',time:'Through the first rainy season',lead:'County road and bridge',with:'State transportation department, contractors on call',permit:'Emergency authorization',fund:'FEMA Public Assistance, county budget',
 what:'Keep crossings open with contractors who are already under agreement.',why:'A blocked culvert can turn a small flood into a washed-out road.'},
{t:'Mulching and seeding',b:'0105',when:'after',step:'First season',h:'erosion',p:'WP',cost:'$1,500 to $3,000 per acre',time:'Before the first summer storms',lead:'Conservation district',with:'NRCS, land managers, landowners',permit:'Landowner agreements',fund:'NRCS Emergency Watershed Protection Program',
 what:'Cover the most severely burned slopes with mulch and native seed.',why:'Ground cover is the quickest way to slow erosion while plants recover.'}
];
// Example schedule. Month 1 is the February 15, 2027 contract start in the RFP.
const TASKS=[
['Vision and goals',1,3],['Outreach and meetings',1,18],['Data and gap analysis',2,6],['Post-fire hazard analysis',5,11],['Susceptibility analysis',10,13],['Pre- and post-disaster plans',12,17],['Project management',1,18]];
const MEETINGS=[[2,'Kickoff and vision','in person'],[7,'Values at risk','virtual'],[13,'Hazard results','virtual'],[17,'Draft plan review','in person']];
const REVIEWS=[[9,'Mid-point check-in'],[13,'Susceptibility overview'],[18,'Final plan review']];
const DOCS=[
['The plans',['Pre-Disaster Preparedness Plan','Post-Disaster Preparedness Plan','Project data sheets (15)','Vision, goals and objectives summary']],
['Hazards and maps',['Hydrology and hydraulics memos','Fluvial hazard zone memo','Debris flow memo','Hillslope and gully erosion memo','Post-fire susceptibility report','GIS data package']],
['Meetings and handouts',['Fact sheets','Stakeholder meeting presentations','Meeting notes and decisions','Communication plan']]];
const STUDIES=['San Miguel County Community Wildfire Protection Plan','Montrose County Critical Community Watershed Wildfire Protection Plan (2023)','San Miguel Watershed Beaver Restoration Opportunity Assessment (2024)','San Miguel Watershed Coalition integrated hydrological model','Colorado School of Mines thesis on modeling wildfire impacts in a Colorado headwater basin (Bonwell)'];
