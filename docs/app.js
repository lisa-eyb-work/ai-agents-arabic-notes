
function loadProgress(){try{return JSON.parse(localStorage.getItem('ai-notes-progress')||'{}')}catch(e){return{}}}
function saveProgress(p){localStorage.setItem('ai-notes-progress',JSON.stringify(p))}
document.addEventListener('DOMContentLoaded',function(){
  var checks=document.querySelectorAll('.progress-check');
  var prog=loadProgress();
  checks.forEach(function(c,idx){
    var key=location.pathname+'#'+idx;
    if(prog[key])c.checked=true;
    c.addEventListener('change',function(){prog[key]=c.checked;saveProgress(prog);updateBar();});
  });
  function updateBar(){
    var bar=document.getElementById('progress-fill'),label=document.getElementById('progress-label');
    if(!bar)return;
    var all=Object.keys(prog).filter(function(k){return prog[k]}).length;
    var total=window.__TOTAL_ITEMS__||1;
    var pct=Math.min(100,Math.round(all/total*100));
    bar.style.width=pct+'%';
    if(label)label.textContent='تقدمك: '+all+' من '+total+' ('+pct+'٪)';
  }
  updateBar();
  // بحث وفلترة
  var data=window.__SEARCH_DATA__||[];
  var q=document.getElementById('q'),fc=document.getElementById('f-course'),
      fs=document.getElementById('f-stage'),fk=document.getElementById('f-kind'),
      res=document.getElementById('results');
  if(!q||!res)return;
  function render(){
    var term=q.value.trim(),course=fc?fc.value:'',stage=fs?fs.value:'',kind=fk?fk.value:'';
    var hits=data.filter(function(d){
      if(course&&d.course!==course)return false;
      if(stage&&d.stages.indexOf(stage)<0)return false;
      if(kind&&d.kind!==kind)return false;
      if(term&&d.title.indexOf(term)<0&&d.text.indexOf(term)<0)return false;
      return true;
    }).slice(0,60);
    res.innerHTML=hits.length?hits.map(function(d){
      return '<div class="card"><h3><a href="'+d.url+'">'+d.title+'</a></h3><p>'+d.meta+'</p></div>';
    }).join(''):'<p>مفيش نتائج مطابقة — جرّب كلمة تانية أو شيل فلتر.</p>';
  }
  [q,fc,fs,fk].forEach(function(el){if(el)el.addEventListener('input',render);});
  document.querySelectorAll('.stage-chip').forEach(function(chip){
    chip.addEventListener('click',function(){
      document.querySelectorAll('.stage-chip').forEach(function(c){c.classList.remove('active')});
      chip.classList.add('active');
      if(fs){fs.value=chip.dataset.stage;render();}
      var box=document.getElementById('search');if(box)box.scrollIntoView({behavior:'smooth'});
    });
  });
  render();
});
