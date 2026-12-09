(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const data = transportData;
  const key = 'tnlx.transport.favorites.v1';
  const panel = document.createElement('section');
  panel.className = 'container tn-tools';
  panel.setAttribute('aria-labelledby','tn-trip-tools');
  panel.innerHTML = '<h2 id="tn-trip-tools">Plan a sample trip</h2>'+
    '<p><strong>Demo data only.</strong> These routes and times are examples, not a published college timetable. Verify real travel with your college.</p>'+
    '<form><label>Pickup point<select data-pickup><option value="">Any pickup point</option></select></label><label>Earliest departure (IST)<input type="time" data-start value="08:00" required></label><label>Latest departure (IST)<input type="time" data-end value="09:00" required></label><button type="submit">Find options</button></form>'+
    '<div class="tn-actions"><button type="button" data-action="favorites" aria-pressed="false">Show favorites only</button><button type="button" data-action="compare">Compare selected routes</button><button type="button" data-action="clear-selection">Clear selection</button><button type="button" data-action="csv">Export current options as CSV</button></div>'+
    '<label>Calendar date (sample reminder only)<input type="date" data-date></label>'+
    '<p role="status" data-status></p><ul data-options></ul><div data-comparison></div>';
  $('search').before(panel);
  const q = sel => panel.querySelector(sel);
  const pickup = q('[data-pickup]'), list = q('[data-options]'), status = q('[data-status]');
  const comparison=q('[data-comparison]'), favoritesButton=q('[data-action="favorites"]');
  const plan=q('form');
  const say=m=>{status.textContent=m;};
  const known=new Set(data.map(b=>b.busNumber));
  let favorites=new Set(), selected=new Set(), current=[];
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(saved))favorites=new Set(saved.filter(n=>known.has(n)));
  }catch{}
  [...new Set(data.map(b=>b.pickupPoint))].sort().forEach(p=>pickup.add(new Option(p,p)));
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
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TechNovaLabsX//Demo Transport//EN','BEGIN:VEVENT',
      'UID:sample-bus-'+bus.busNumber+'-'+date+'@technovalabsx.example','DTSTAMP:'+stamp,
      'DTSTART:'+new Date(date+'T'+clock.slice(0,2)+':'+clock.slice(2,4)+':00+05:30').toISOString().replace(/[-:]|\.\d{3}/g,''),
      'SUMMARY:DEMO college bus '+bus.busNumber,'DESCRIPTION:Example route and time. Not an official schedule.','END:VEVENT','END:VCALENDAR',''].join('\r\n');
  }
  const csvValue=value=>{
    const raw=String(value);
    const safe=/^(?:[\t\r\n]|[\s\u0000-\u001f\u007f]*[=+\-@＝＋－＠])/u.test(raw)?"'"+raw:raw;
    return '"'+safe.replace(/"/g,'""')+'"';
  };
  function csv(rows) {
    return [['Bus','Sample route','Pickup','Example departure (IST)'],...rows.map(b=>[b.busNumber,b.route,b.pickupPoint,b.timing])]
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
    say(current.length?current.length+' sample departure'+(current.length===1?'':'s')+' found.':'No sample departures match.');
    for(const bus of current){
      const row=document.createElement('li');const name=document.createElement('strong');
      name.textContent='Bus '+bus.busNumber+' · '+bus.route+' · '+bus.timing;
      const label=document.createElement('label'), check=document.createElement('input');
      check.type='checkbox';check.checked=selected.has(bus.busNumber);check.dataset.compare=bus.busNumber;
      label.append(check,' Compare bus '+bus.busNumber);
      const star=button('Favorite bus '+bus.busNumber,'favorite',bus.busNumber);star.setAttribute('aria-pressed',String(favorites.has(bus.busNumber)));
      const cal=button('Calendar reminder','calendar',bus.busNumber);cal.setAttribute('aria-label','Calendar reminder for sample bus '+bus.busNumber);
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
        const item=document.createElement('li');item.textContent='Bus '+row.busNumber+': '+row.route+' | Pickup: '+row.pickupPoint+' | '+row.timing;section.append(item);
      }
      const heading=document.createElement('h3');heading.textContent='Selected sample routes';comparison.append(heading,section);say('Comparison shown below.');
    } else if(action==='calendar'&&bus){
      try{download(calendar(bus,q('[data-date]').value,new Date()),'text/calendar','demo-bus-'+bus.busNumber+'.ics');say('Sample calendar reminder prepared.');}
      catch(err){say(err.message||'Calendar export failed.');}
    } else if(action==='csv'){
      if(!current.length){say('Find at least one sample departure first.');return;}
      download('\ufeff'+csv(current),'text/csv;charset=utf-8','demo-bus-options.csv');say('Sample departures exported.');
    }
  });
  update();
})();