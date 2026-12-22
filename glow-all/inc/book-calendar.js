(function(){
  "use strict";
  var HOURS={0:[13,19],1:[9,21],2:[9,17],3:[9,21],4:[9,21],5:[9,17],6:null};
  var DOW=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var DOW_S=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
  var MON_S=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function pad(n){return (n<10?"0":"")+n;}
  function etNow(){
    var parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());
    var o={};parts.forEach(function(p){o[p.type]=p.value;});
    var h=parseInt(o.hour,10)%24;
    return {y:parseInt(o.year,10),m:parseInt(o.month,10)-1,d:parseInt(o.day,10),min:h*60+parseInt(o.minute,10),wd:new Date(o.year+"-"+o.month+"-"+o.day+"T12:00:00").getDay()};
  }
  function fmtTime(mins){var h=Math.floor(mins/60),m=mins%60,ap=h<12?"am":"pm",hh=h%12;if(hh===0)hh=12;return hh+":"+pad(m)+" "+ap;}
  function hoursText(wd){var r=HOURS[wd];return r?fmtTime(r[0]*60)+" to "+fmtTime(r[1]*60):"Closed";}
  function sameDay(a,b){return a&&b&&a.y===b.y&&a.m===b.m&&a.d===b.d;}
  var now=etNow();

  /* hours list */
  var hl=document.getElementById("hoursList");
  for(var k=0;k<7;k++){
    var wd=(now.wd+k)%7,li=document.createElement("li");
    if(k===0)li.setAttribute("data-today","true");
    li.innerHTML="<span>"+(k===0?"Today":k===1?"Tomorrow":DOW[wd])+"</span><b>"+hoursText(wd)+"</b>";
    hl.appendChild(li);
  }

  /* calendar */
  var viewY=now.y,viewM=now.m,selDate=null,selMin=null;
  var grid=document.getElementById("calGrid"),monthEl=document.getElementById("calMonth"),
      prevBtn=document.getElementById("calPrev"),nextBtn=document.getElementById("calNext"),
      slotsEl=document.getElementById("slots"),slotsTitle=document.getElementById("slotsTitle"),
      slotsCount=document.getElementById("slotsCount"),summaryText=document.getElementById("summaryText");
  function slotsFor(y,m,d,wd){
    var r=HOURS[wd];if(!r)return[];
    var out=[],isToday=(y===now.y&&m===now.m&&d===now.d);
    for(var t=r[0]*60;t+30<=r[1]*60;t+=30){if(isToday&&t<now.min+60)continue;out.push(t);}
    return out;
  }
  function renderCalendar(){
    monthEl.textContent=MON[viewM]+" "+viewY;grid.innerHTML="";
    DOW_S.forEach(function(dn){var c=document.createElement("div");c.className="cal-dow";c.textContent=dn;grid.appendChild(c);});
    var first=new Date(viewY,viewM,1).getDay(),total=new Date(viewY,viewM+1,0).getDate();
    for(var i=0;i<first;i++){var b=document.createElement("div");b.className="cal-day";grid.appendChild(b);}
    for(var d=1;d<=total;d++){
      var wd=new Date(viewY,viewM,d).getDay();
      var past=(viewY<now.y)||(viewY===now.y&&viewM<now.m)||(viewY===now.y&&viewM===now.m&&d<now.d);
      var avail=!past&&!!HOURS[wd]&&slotsFor(viewY,viewM,d,wd).length>0;
      var cell=document.createElement("button");cell.type="button";
      cell.className="cal-day"+(avail?" avail":"");
      if(viewY===now.y&&viewM===now.m&&d===now.d)cell.className+=" today";
      if(selDate&&sameDay(selDate,{y:viewY,m:viewM,d:d}))cell.className+=" sel";
      cell.textContent=d;cell.disabled=!avail;
      cell.setAttribute("aria-label",DOW[wd]+" "+MON[viewM]+" "+d+(avail?" available":" unavailable"));
      cell.addEventListener("click",(function(dd,ww){return function(){selectDay(viewY,viewM,dd,ww);};})(d,wd));
      grid.appendChild(cell);
    }
    prevBtn.disabled=(viewY===now.y&&viewM===now.m);
    var maxY=now.y,maxM=now.m+3;if(maxM>11){maxM-=12;maxY+=1;}
    nextBtn.disabled=(viewY>maxY)||(viewY===maxY&&viewM>=maxM);
  }
  function selectDay(y,m,d,wd){
    selDate={y:y,m:m,d:d};selMin=null;renderCalendar();
    var times=slotsFor(y,m,d,wd);
    slotsTitle.textContent=DOW[wd]+", "+MON_S[m]+" "+d;
    slotsCount.textContent=times.length+(times.length===1?" time":" times");
    slotsEl.innerHTML="";
    if(!times.length){var p=document.createElement("div");p.className="slots-empty";p.textContent="No times left on this day. Try another.";slotsEl.appendChild(p);}
    times.forEach(function(t){
      var sb=document.createElement("button");sb.type="button";sb.className="slot";sb.textContent=fmtTime(t);
      sb.addEventListener("click",(function(tt){return function(){selectSlot(tt);};})(t));
      slotsEl.appendChild(sb);
    });
    summaryText.textContent="Pick a time above";
    document.getElementById("bookConfirm").classList.remove("show");
  }
  function selectSlot(t){
    selMin=t;
    Array.prototype.forEach.call(slotsEl.children,function(el){if(el.classList.contains("slot"))el.classList.toggle("sel",el.textContent===fmtTime(t));});
    var wd=new Date(selDate.y,selDate.m,selDate.d).getDay();
    summaryText.innerHTML="<b>"+DOW_S[wd]+", "+MON_S[selDate.m]+" "+selDate.d+"</b> at "+fmtTime(t);
    document.getElementById("bookConfirm").classList.remove("show");
  }
  prevBtn.addEventListener("click",function(){viewM--;if(viewM<0){viewM=11;viewY--;}renderCalendar();});
  nextBtn.addEventListener("click",function(){viewM++;if(viewM>11){viewM=0;viewY++;}renderCalendar();});
  renderCalendar();
  (function(){var s=slotsFor(now.y,now.m,now.d,now.wd);if(s.length)selectDay(now.y,now.m,now.d,now.wd);})();

  /* request */
  var form=document.getElementById("bookForm"),confirmBox=document.getElementById("bookConfirm"),
      confirmText=document.getElementById("confirmText"),smsLink=document.getElementById("smsLink"),icsBtn=document.getElementById("icsBtn");
  function buildMessage(){
    var name=document.getElementById("bName").value.trim(),phone=document.getElementById("bPhone").value.trim(),
        svc=document.getElementById("bService").value,signers=document.getElementById("bSigners").value,notes=document.getElementById("bNotes").value.trim();
    var wd=new Date(selDate.y,selDate.m,selDate.d).getDay();
    var when=DOW[wd]+", "+MON[selDate.m]+" "+selDate.d+" at "+fmtTime(selMin);
    var msg="Appointment request for Glow All Enterprises.\nName: "+name+"\nPhone: "+phone+"\nWhen: "+when+" (Eastern)\nFor: "+svc+"\nSigners: "+signers;
    if(notes)msg+="\nNotes: "+notes;
    return {msg:msg,when:when,svc:svc};
  }
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var name=document.getElementById("bName"),phone=document.getElementById("bPhone");
    if(!selDate||selMin===null){summaryText.textContent="Choose a day and a time first";document.getElementById("calGrid").scrollIntoView({block:"center"});return;}
    if(name.value.trim().length<2){summaryText.textContent="Add a name so the office knows who is coming";name.focus();return;}
    if(phone.value.replace(/\D/g,"").length<7){summaryText.textContent="Add a phone number so the office can confirm";phone.focus();return;}
    var m=buildMessage();
    smsLink.href="sms:+13368408796?&body="+encodeURIComponent(m.msg);
    confirmText.textContent=m.when+" (Eastern). Tap to text the request to the office, then add it to your calendar.";
    confirmBox.classList.add("show");confirmBox.scrollIntoView({block:"nearest",behavior:"smooth"});
  });
  icsBtn.addEventListener("click",function(){
    if(!selDate||selMin===null)return;
    var m=buildMessage();
    var dt=selDate.y+pad(selDate.m+1)+pad(selDate.d);
    function stampT(mins){return pad(Math.floor(mins/60))+pad(mins%60)+"00";}
    var t1="T"+stampT(selMin),t2="T"+stampT(selMin+30);
    var n=new Date(),stamp=n.getUTCFullYear()+pad(n.getUTCMonth()+1)+pad(n.getUTCDate())+"T"+pad(n.getUTCHours())+pad(n.getUTCMinutes())+pad(n.getUTCSeconds())+"Z";
    var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Glow All Enterprises//Appointment//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+dt+t1+"-glowall@glowall","DTSTAMP:"+stamp,"DTSTART;TZID=America/New_York:"+dt+t1,"DTEND;TZID=America/New_York:"+dt+t2,"SUMMARY:Appointment at Glow All Enterprises","LOCATION:2100 E Wendover Ave Ste A2\\, Greensboro\\, NC 27405","DESCRIPTION:"+m.svc+"\\nCall 336-840-8796 to confirm.","END:VEVENT","END:VCALENDAR"].join("\r\n");
    var blob=new Blob([ics],{type:"text/calendar"}),a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download="glow-all-appointment.ics";document.body.appendChild(a);a.click();document.body.removeChild(a);
  });
})();
