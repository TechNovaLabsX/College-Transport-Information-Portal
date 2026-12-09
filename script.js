/* =========================================================
   COLLEGE TRANSPORT INFORMATION PORTAL
   script.js
   ========================================================= */


/* =========================
   1. TRANSPORT DATA
   ========================= */

const transportData = [
    {
        busNumber: "101",
        route: "Chennai – College",
        pickupPoint: "Main Bus Stop",
        timing: "8:00 AM"
    },
    {
        busNumber: "102",
        route: "Tambaram – College",
        pickupPoint: "Tambaram",
        timing: "8:15 AM"
    },
    {
        busNumber: "103",
        route: "Chrompet – College",
        pickupPoint: "Chrompet",
        timing: "8:20 AM"
    },
    {
        busNumber: "104",
        route: "Pallavaram – College",
        pickupPoint: "Pallavaram",
        timing: "8:25 AM"
    },
    {
        busNumber: "105",
        route: "Guindy – College",
        pickupPoint: "Guindy",
        timing: "8:30 AM"
    },
    {
        busNumber: "106",
        route: "Velachery – College",
        pickupPoint: "Velachery",
        timing: "8:35 AM"
    },
    {
        busNumber: "107",
        route: "Adyar – College",
        pickupPoint: "Adyar",
        timing: "8:40 AM"
    },
    {
        busNumber: "108",
        route: "Porur – College",
        pickupPoint: "Porur",
        timing: "8:45 AM"
    },
    {
        busNumber: "109",
        route: "Avadi – College",
        pickupPoint: "Avadi",
        timing: "8:50 AM"
    },
    {
        busNumber: "110",
        route: "Ambattur – College",
        pickupPoint: "Ambattur",
        timing: "8:55 AM"
    }
];


/* =========================
   2. PICKUP POINT DATA
   ========================= */




/* =========================
   3. GET HTML ELEMENTS
   ========================= */

const busList = document.getElementById("busList");
const pickupList = document.getElementById("pickupList");
const timingsTableBody = document.getElementById("timingsTableBody");
const mobileTimings = document.getElementById("mobileTimings");

const searchInput = document.getElementById("searchInput");
const routeSearchStatus = document.getElementById("routeSearchStatus");
const routeExampleStatus = document.getElementById("routeExampleStatus");
const tryRouteExample = document.getElementById("tryRouteExample");
const clearSearch = document.getElementById("clearSearch");
const noResults = document.getElementById("noResults");

const totalBuses = document.getElementById("totalBuses");
const totalRoutes = document.getElementById("totalRoutes");
const totalPickupPoints = document.getElementById("totalPickupPoints");
const dailyTimings = document.getElementById("dailyTimings");

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");


/* =========================
   4. DISPLAY DASHBOARD DATA
   ========================= */

function updateDashboard() {

    totalBuses.textContent = transportData.length;

    // Count unique routes
    const uniqueRoutes = new Set(
        transportData.map(bus => bus.route)
    );

    totalRoutes.textContent = uniqueRoutes.size;

    // Count unique pickup points
    const uniquePickupPoints = new Set(
        transportData.map(bus => bus.pickupPoint)
    );

    totalPickupPoints.textContent = uniquePickupPoints.size;

    // Number of daily bus timings
    dailyTimings.textContent = transportData.length;
}


/* =========================
   5. DISPLAY BUS CARDS
   ========================= */

function htmlText(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
}

function displayBuses(data) {

    busList.innerHTML = "";
    if (routeSearchStatus) {
        routeSearchStatus.textContent = data.length === 0 ? "No matching routes." :
            data.length + (data.length === 1 ? " route shown below." : " routes shown below.");
    }

    if (data.length === 0) {

        noResults.classList.remove("hidden");

        return;
    }

    noResults.classList.add("hidden");


    data.forEach(bus => {

        const busCard = document.createElement("div");

        busCard.className = "bus-card";

        busCard.innerHTML = `
            <div class="bus-card-header">

                <span class="bus-number">
                    <i aria-hidden="true" class="fa-solid fa-bus"></i>
                    Bus ${htmlText(bus.busNumber)}
                </span>

                <span class="bus-status">
                    ${bus.source === "local" ? "Local route" : "Demo route"}
                </span>

            </div>


            <div class="bus-info">

                <div class="info-row">
                    <i aria-hidden="true" class="fa-solid fa-route"></i>

                    <div>
                        <strong>Route</strong>
                        ${htmlText(bus.route)}
                    </div>
                </div>


                <div class="info-row">
                    <i aria-hidden="true" class="fa-solid fa-location-dot"></i>

                    <div>
                        <strong>Pickup Point</strong>
                        ${htmlText(bus.pickupPoint)}
                    </div>
                </div>


                <div class="info-row">
                    <i aria-hidden="true" class="fa-solid fa-clock"></i>

                    <div>
                        <strong>Departure Time</strong>
                        ${htmlText(bus.timing)}
                    </div>
                </div>

            </div>


            <button
                class="view-details-btn"
                type="button">

                <i aria-hidden="true" class="fa-solid fa-circle-info"></i>
                View Details

            </button>
        `;

        busCard.querySelector(".view-details-btn").addEventListener("click", () => viewBusDetails(bus.busNumber));
        busList.appendChild(busCard);
    });
}


/* =========================
   6. VIEW BUS DETAILS
   ========================= */

function viewBusDetails(busNumber) {

    const bus = transportData.find(
        item => item.busNumber === busNumber
    );

    if (!bus) {
        return;
    }

    alert(
        `Bus Details\n\n` +
        `Bus Number: ${bus.busNumber}\n` +
        `Route: ${bus.route}\n` +
        `Pickup Point: ${bus.pickupPoint}\n` +
        `Departure Time: ${bus.timing}\n` +
        `Source: ${bus.source === "local" ? "Local route (not verified)" : "Demo route"}`
    );
}


/* =========================
   7. SEARCH FUNCTION
   ========================= */

function searchBuses() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    // If search box is empty, show all buses
    if (searchTerm === "") {

        displayBuses(transportData);

        return;
    }


    const filteredBuses = transportData.filter(bus => {

        return (
            bus.busNumber.toLowerCase().includes(searchTerm) ||
            bus.route.toLowerCase().includes(searchTerm) ||
            bus.pickupPoint.toLowerCase().includes(searchTerm) ||
            bus.timing.toLowerCase().includes(searchTerm)
        );

    });


    displayBuses(filteredBuses);
}


/* =========================
   8. CLEAR SEARCH
   ========================= */

function clearSearchInput() {

    searchInput.value = "";

    displayBuses(transportData);

    searchInput.focus();
}


/* =========================
   9. DISPLAY PICKUP POINTS
   ========================= */

function displayPickupPoints() {

    pickupList.innerHTML = "";

    [...new Set(transportData.map(bus => bus.pickupPoint))].forEach(point => {

        const card = document.createElement("div");

        card.className = "pickup-card";

        card.innerHTML = `
            <div class="pickup-icon">
                <i aria-hidden="true" class="fa-solid fa-location-dot"></i>
            </div>

            <h3>${htmlText(point)}</h3>
        `;

        pickupList.appendChild(card);
    });
}


/* =========================
   10. DISPLAY BUS TIMINGS
   ========================= */

function displayTimings(data) {

    timingsTableBody.innerHTML = "";
    mobileTimings.innerHTML = "";


    data.forEach(bus => {

        /* Desktop Table Row */

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <strong>Bus ${htmlText(bus.busNumber)}</strong><br>
                <small>${bus.source === "local" ? "Local" : "Demo"}</small>
            </td>

            <td>${htmlText(bus.route)}</td>

            <td>${htmlText(bus.pickupPoint)}</td>

            <td>
                <strong>${htmlText(bus.timing)}</strong>
            </td>
        `;

        timingsTableBody.appendChild(row);


        /* Mobile Timing Card */

        const card = document.createElement("div");

        card.className = "timing-card";

        card.innerHTML = `
            <div class="timing-card-header">

                <strong>
                    <i aria-hidden="true" class="fa-solid fa-bus"></i>
                    Bus ${htmlText(bus.busNumber)} · ${bus.source === "local" ? "Local" : "Demo"}
                </strong>

                <span class="timing-badge">
                    ${htmlText(bus.timing)}
                </span>

            </div>


            <div class="timing-detail">

                <i aria-hidden="true" class="fa-solid fa-route"></i>

                <span>
                    ${htmlText(bus.route)}
                </span>

            </div>


            <div class="timing-detail">

                <i aria-hidden="true" class="fa-solid fa-location-dot"></i>

                <span>
                    ${htmlText(bus.pickupPoint)}
                </span>

            </div>


            <div class="timing-detail">

                <i aria-hidden="true" class="fa-solid fa-clock"></i>

                <span>
                    Morning: ${htmlText(bus.timing)}
                </span>

            </div>
        `;

        mobileTimings.appendChild(card);
    });
}


/* =========================
   11. MOBILE NAVIGATION
   ========================= */

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }
});


/* =========================
   12. CLOSE MOBILE MENU
      AFTER CLICKING A LINK
   ========================= */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================
   13. SEARCH EVENT
   ========================= */

searchInput.addEventListener("input", () => {
    if (routeExampleStatus) routeExampleStatus.textContent = "";
    searchBuses();
});

function tryExampleRouteSearch() {
    const currentSearch = searchInput.value;
    if (currentSearch !== "") {
        routeExampleStatus.textContent = "Your existing search was kept. Clear it to try the sample.";
    } else {
        const demo = transportData.find(bus => bus.source !== "local");
        if (!demo) return;
        searchInput.value = demo.busNumber;
        searchBuses();
        routeExampleStatus.textContent = "Sample search: bus " + demo.busNumber + ". No route was saved.";
    }
    window.location.hash = "#search";
    searchInput.focus({ preventScroll: true });
}
if (tryRouteExample && routeExampleStatus) {
    tryRouteExample.hidden = false;
    tryRouteExample.addEventListener("click", tryExampleRouteSearch);
}


/* =========================
   14. CLEAR SEARCH EVENT
   ========================= */

clearSearch.addEventListener("click", () => {
    if (routeExampleStatus) routeExampleStatus.textContent = "";
    clearSearchInput();
});


/* =========================
   15. INITIALIZE WEBSITE
   ========================= */

function initializePortal() {

    // Dashboard statistics
    updateDashboard();

    // Display all buses
    displayBuses(transportData);

    // Display pickup points
    displayPickupPoints();

    // Display timings
    displayTimings(transportData);

}


/* =========================
   16. START APPLICATION
   ========================= */

document.addEventListener("DOMContentLoaded", () => {

    initializePortal();

});


/* =========================================================
   END OF SCRIPT.JS
   ========================================================= */
;
/* Advanced interface behavior */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const data = transportData;
  const key = 'tnlx.transport.favorites.v1';
  const routeKey = 'tnlx.transport.routes.v1';
  const demo = [...transportData];
  const demoNumbers = new Set(demo.map(bus => bus.busNumber));
  const panel = document.createElement('section');
  panel.className = 'container tn-tools';
  panel.id = 'plan-trip';
  panel.setAttribute('aria-labelledby','tn-trip-tools');
  panel.innerHTML = '<h2 id="tn-trip-tools">Plan a trip</h2>'+
    '<p><strong>Not an official timetable.</strong> Demo routes are examples. Local routes are manually entered on this browser. Verify real travel with your college.</p>'+
    '<form><label>Pickup point<select data-pickup><option value="">Any pickup point</option></select></label><label>Earliest departure (IST)<input type="time" data-start value="08:00" required></label><label>Latest departure (IST)<input type="time" data-end value="09:00" required></label><button type="submit">Find options</button></form>'+
    '<div class="tn-actions"><button type="button" data-action="favorites" aria-pressed="false">Show favorites only</button><button type="button" data-action="compare">Compare selected routes</button><button type="button" data-action="clear-selection">Clear selection</button><button type="button" data-action="csv">Export current options as CSV</button></div>'+
    '<label>Calendar date (personal reminder)<input type="date" data-date></label>'+
    '<p role="status" data-status></p><ul data-options></ul><div data-comparison></div>';
  $('routes').after(panel);
  const q = sel => panel.querySelector(sel);
  const pickup = q('[data-pickup]'), list = q('[data-options]'), status = q('[data-status]');
  const comparison=q('[data-comparison]'), favoritesButton=q('[data-action="favorites"]');
  const plan=q('form');
  const say=m=>{status.textContent=m;};
  const known=new Set();
  let favorites=new Set(), selected=new Set(), current=[];
  let localRoutes=[];
  function routeFrom(value) {
    if(!value||typeof value!=='object'||!['busNumber','route','pickupPoint','timing'].every(k=>typeof value[k]==='string'))return null;
    const busNumber=value.busNumber.trim().toUpperCase(),route=value.route.trim(),pickupPoint=value.pickupPoint.trim(),timing=value.timing.trim();
    if(!/^[A-Z0-9][A-Z0-9-]{0,11}$/.test(busNumber)||demoNumbers.has(busNumber)||
        !route||route.length>80||!pickupPoint||pickupPoint.length>60||
        /[\u0000-\u001f\u007f]/.test(route+pickupPoint)||!/^\d{2}:\d{2}$/.test(timing)||!Number.isFinite(minute(timing)))return null;
    return {busNumber,route,pickupPoint,timing,source:'local'};
  }
  function syncRoutes() {
    data.splice(0,data.length,...demo,...localRoutes);
    known.clear();
    for(const b of data)known.add(b.busNumber);
    const oldPickup=pickup.value;
    pickup.replaceChildren(new Option('Any pickup point',''));
    for(const name of [...new Set(data.map(b=>b.pickupPoint))].sort())pickup.add(new Option(name,name));
    if([...pickup.options].some(o=>o.value===oldPickup))pickup.value=oldPickup;
    for(const n of favorites)if(!known.has(n))favorites.delete(n);
    for(const n of selected)if(!known.has(n))selected.delete(n);
  }
  try{
    const raw=localStorage.getItem(routeKey);
    const rows=raw&&raw.length<=40000?JSON.parse(raw):null;
    if(Array.isArray(rows))for(const row of rows.slice(0,100)){
      const route=routeFrom(row);
      if(route&&!localRoutes.some(r=>r.busNumber===route.busNumber))localRoutes.push(route);
    }
  }catch{}
  syncRoutes();
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(saved))favorites=new Set(saved.filter(n=>known.has(n)));
  }catch{}

  function minute(time) {
    const m=time.match(/^(\d{1,2}):([0-5]\d)(?:\s*([AP]M))?$/i);
    if(!m)return NaN;
    const h=Number(m[1]);if(m[3]?(h<1||h>12):h>23)return NaN;
    return (m[3]?h%12+(m[3].toUpperCase()==='PM'?12:0):h)*60+Number(m[2]);
  }
  function options(point,a,b,fav) {
    return data.filter(bus=>{
      const t=minute(bus.timing);
      return (!point||bus.pickupPoint===point)&&t>=a&&t<=b&&(!fav||favorites.has(bus.busNumber));
    }).sort((a,b)=>minute(a.timing)-minute(b.timing));
  }
  const pad=n=>String(n).padStart(2,'0');
  function calendar(bus,date,now) {
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date.startsWith('0000-'))throw new Error('Choose a valid calendar date.');
    const midnight=new Date(date+'T00:00:00Z');
    if(!Number.isFinite(midnight.getTime())||midnight.toISOString().slice(0,10)!==date)throw new Error('Choose a valid calendar date.');
    const t=minute(bus.timing);
    if(!Number.isFinite(t))throw new Error('This sample route has no valid departure time.');
    const clock=pad(Math.floor(t/60))+pad(t%60)+'00';
    const stamp=now.toISOString().replace(/[-:]|\.\d{3}/g,'');
    const isLocal=bus.source==='local';
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TechNovaLabsX//Transport Portal//EN','BEGIN:VEVENT',
      'UID:'+bus.busNumber+'-'+date+'@technovalabsx.example','DTSTAMP:'+stamp,
      'DTSTART:'+new Date(date+'T'+clock.slice(0,2)+':'+clock.slice(2,4)+':00+05:30').toISOString().replace(/[-:]|\.\d{3}/g,''),
      'SUMMARY:'+(isLocal?'LOCAL':'DEMO')+' college bus '+bus.busNumber,'DESCRIPTION:'+(isLocal?'Manually entered reminder. Verify with your college.':'Example route and time. Not an official schedule.'),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
  }
  const csvValue=value=>{
    const raw=String(value);
    const safe=/^(?:[\t\r\n]|[\s\u0000-\u001f\u007f]*[=+\-@＝＋－＠])/u.test(raw)?"'"+raw:raw;
    return '"'+safe.replace(/"/g,'""')+'"';
  };
  function csv(rows) {
    return [['Bus','Route','Pickup','Departure (IST)','Source'],...rows.map(b=>[b.busNumber,b.route,b.pickupPoint,b.timing,b.source==='local'?'Local (unverified)':'Demo'])]
      .map(row=>row.map(csvValue).join(',')).join('\r\n')+'\r\n';
  }
  function download(body,type,name) {
    const url=URL.createObjectURL(new Blob([body],{type}));
    const a=document.createElement('a');a.href=url;a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  function button(text,action,id) {
    const b=document.createElement('button');b.type='button';b.textContent=text;b.dataset.action=action;b.dataset.bus=id;return b;
  }
  function update() {
    const a=minute(q('[data-start]').value), b=minute(q('[data-end]').value);
    comparison.replaceChildren();list.replaceChildren();
    if(!Number.isFinite(a)||!Number.isFinite(b)||a>b){current=[];say('Choose a same-day time window with the latest time after the earliest.');return;}
    const fav=favoritesButton.getAttribute('aria-pressed')==='true';
    current=options(pickup.value,a,b,fav);
    say(current.length?current.length+' departure'+(current.length===1?'':'s')+' found.':'No departures match.');
    for(const bus of current){
      const row=document.createElement('li');const name=document.createElement('strong');
      name.textContent='Bus '+bus.busNumber+' · '+bus.route+' · '+bus.timing+' IST · '+(bus.source==='local'?'Local (unverified)':'Demo');
      const label=document.createElement('label'), check=document.createElement('input');
      check.type='checkbox';check.checked=selected.has(bus.busNumber);check.dataset.compare=bus.busNumber;
      label.append(check,' Compare bus '+bus.busNumber);
      const star=button('Favorite bus '+bus.busNumber,'favorite',bus.busNumber);star.setAttribute('aria-pressed',String(favorites.has(bus.busNumber)));
      const cal=button('Calendar reminder','calendar',bus.busNumber);cal.setAttribute('aria-label','Calendar reminder for bus '+bus.busNumber);
      const controls=document.createElement('div');controls.className='tn-actions';controls.append(label,star,cal);row.append(name,controls);list.append(row);
    }
  }
  plan.addEventListener('submit',e=>{e.preventDefault();update();});
  panel.addEventListener('change',e=>{
    const id=e.target.dataset.compare;if(!known.has(id))return;
    if(e.target.checked&&selected.size>=3){e.target.checked=false;say('Compare up to three routes. Uncheck a selected route before choosing another.');return;}
    if(e.target.checked)selected.add(id);else selected.delete(id);
    comparison.replaceChildren();
    say(selected.size+' route'+(selected.size===1?'':'s')+' selected.');
  });
  panel.addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');if(!b)return;
    const bus=data.find(row=>row.busNumber===b.dataset.bus);
    const action=b.dataset.action;
    if(action==='favorites'){
      b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));update();
    } else if(action==='favorite'&&bus){
      if(favorites.has(bus.busNumber))favorites.delete(bus.busNumber);else favorites.add(bus.busNumber);
      try{localStorage.setItem(key,JSON.stringify([...favorites]));}catch{say('Favorites are available for this session only.');}
      b.setAttribute('aria-pressed',String(favorites.has(bus.busNumber)));
      if(favoritesButton.getAttribute('aria-pressed')==='true'&&!favorites.has(bus.busNumber)){
        update();favoritesButton.focus();
      }
    } else if(action==='clear-selection'){
      selected.clear();update();say('Route selection cleared.');
    } else if(action==='compare'){
      comparison.replaceChildren();
      if(selected.size<2){say('Select two or three routes to compare.');return;}
      const section=document.createElement('ul');
      for(const row of data.filter(x=>selected.has(x.busNumber))){
        const item=document.createElement('li');item.textContent='Bus '+row.busNumber+': '+row.route+' | Pickup: '+row.pickupPoint+' | '+row.timing+' IST | '+(row.source==='local'?'Local (unverified)':'Demo');section.append(item);
      }
      const heading=document.createElement('h3');heading.textContent='Selected routes';comparison.append(heading,section);say('Comparison shown below.');
    } else if(action==='calendar'&&bus){
      try{download(calendar(bus,q('[data-date]').value,new Date()),'text/calendar','bus-'+bus.busNumber+'.ics');say('Personal calendar reminder prepared.');}
      catch(err){say(err.message||'Calendar export failed.');}
    } else if(action==='csv'){
      if(!current.length){say('Find at least one departure first.');return;}
      download('\ufeff'+csv(current),'text/csv;charset=utf-8','bus-options.csv');say('Departures exported.');
    }
  });
  const manage=document.createElement('section');
  manage.className='container tn-tools';
  manage.id='manage-local';
  manage.setAttribute('aria-labelledby','tn-manage-routes');
  manage.innerHTML='<h2 id="tn-manage-routes">Manage local routes</h2><p>Save an entry to this browser profile only. Local entries are unverified and are not shared across devices. Built-in examples cannot be edited; choose an unused bus ID.</p>'+
    '<form class="tn-route-form"><label>Bus ID<input name="busNumber" maxlength="12" pattern="[A-Za-z0-9][A-Za-z0-9\\-]{0,11}" required placeholder="e.g. L-201"></label>'+
    '<label>Route name<input name="route" maxlength="80" required placeholder="e.g. Station to College"></label>'+
    '<label>Pickup point<input name="pickupPoint" maxlength="60" required></label>'+
    '<label>Departure (IST)<input name="timing" type="time" required></label>'+
    '<div class="tn-actions"><button type="submit">Add route</button><button type="button" data-cancel hidden>Cancel edit</button></div></form>'+
    '<p role="status" data-manage-status></p><ul data-local-list></ul>';
  panel.after(manage);
  const form=manage.querySelector('form'), formStatus=manage.querySelector('[data-manage-status]');
  const localList=manage.querySelector('[data-local-list]'), submit=form.querySelector('[type=submit]'), cancel=form.querySelector('[data-cancel]');
  let editing='';
  function resetEdit(){
    editing='';form.reset();form.elements.busNumber.readOnly=false;submit.textContent='Add route';cancel.hidden=true;
  }
  function renderLocal(){
    localList.replaceChildren();
    if(!localRoutes.length){const li=document.createElement('li');li.textContent='No local routes saved yet.';localList.append(li);}
    for(const bus of localRoutes){
      const li=document.createElement('li'), label=document.createElement('strong');
      label.textContent='Local · '+bus.busNumber+' · '+bus.route+' · '+bus.pickupPoint+' · '+bus.timing+' IST';
      const div=document.createElement('div');div.className='tn-actions';
      div.append(button('Edit '+bus.busNumber,'edit',bus.busNumber),button('Delete '+bus.busNumber,'delete',bus.busNumber));
      li.append(label,div);localList.append(li);
    }
  }
  function saveRoutes(next){
    try{localStorage.setItem(routeKey,JSON.stringify(next));}catch{formStatus.textContent='Could not save to this browser. No changes were made.';return false;}
    localRoutes=next;syncRoutes();
    updateDashboard();searchBuses();displayPickupPoints();displayTimings(data);
    update();renderLocal();return true;
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const f=form.elements;
    const next=routeFrom({busNumber:editing||f.busNumber.value,route:f.route.value,pickupPoint:f.pickupPoint.value,timing:f.timing.value});
    if(!next){formStatus.textContent='Use an unused bus ID, a route and pickup point, and a valid departure.';return;}
    if(!editing&&localRoutes.some(bus=>bus.busNumber===next.busNumber)){formStatus.textContent='That bus ID is already in use. Edit its row instead.';return;}
    if(!editing&&localRoutes.length>=100){formStatus.textContent='This browser already has 100 local routes.';return;}
    const changed=Boolean(editing);
    if(saveRoutes(editing?localRoutes.map(bus=>bus.busNumber===editing?next:bus):[...localRoutes,next])){
      resetEdit();formStatus.textContent=changed?'Local route updated.':'Local route added.';f.busNumber.focus();
    }
  });
  cancel.addEventListener('click',()=>{resetEdit();formStatus.textContent='Edit cancelled.';form.elements.busNumber.focus();});
  localList.addEventListener('click',e=>{
    const control=e.target.closest('[data-action]');if(!control)return;
    const bus=localRoutes.find(row=>row.busNumber===control.dataset.bus);if(!bus)return;
    if(control.dataset.action==='edit'){
      editing=bus.busNumber;
      for(const k of ['busNumber','route','pickupPoint','timing'])form.elements[k].value=bus[k];
      form.elements.busNumber.readOnly=true;submit.textContent='Save changes';cancel.hidden=false;
      formStatus.textContent='Editing local bus '+bus.busNumber+'.';form.elements.route.focus();
    }else if(control.dataset.action==='delete'&&confirm('Delete local bus '+bus.busNumber+' from this browser?')){
      if(saveRoutes(localRoutes.filter(row=>row.busNumber!==bus.busNumber))){
        if(editing===bus.busNumber)resetEdit();formStatus.textContent='Local route deleted.';form.elements.busNumber.focus();
      }
    }
  });
  renderLocal();
  update();
})();