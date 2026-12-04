document.addEventListener('DOMContentLoaded',function(){var f=document.getElementById('foto-contact-form');if(f){f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;var s=document.getElementById('form-status');s.textContent='Thank you. The form is ready, but online delivery is not connected yet. Please email friendsoftheold@gmail.com to send your message.';s.className='col-12 alert alert-info';});}});
document.addEventListener('DOMContentLoaded',function(){
  var counters=document.querySelectorAll('.foto-counter[data-target]');
  if(!counters.length)return;
  var reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function startCounter(counter){
    var target=Number(counter.getAttribute('data-target'));
    var suffix=counter.getAttribute('data-suffix')||'';
    if(!Number.isFinite(target))return;
    if(reducedMotion){counter.textContent=target.toLocaleString()+suffix;return;}
    var startTime=null;
    var duration=1400;
    function frame(time){
      if(startTime===null)startTime=time;
      var progress=Math.min((time-startTime)/duration,1);
      var eased=1-Math.pow(1-progress,3);
      counter.textContent=Math.round(target*eased).toLocaleString()+suffix;
      if(progress<1)window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  var reach=document.querySelector('#our-reach');
  if(!reach||!('IntersectionObserver' in window)){
    counters.forEach(startCounter);
    return;
  }
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      counters.forEach(startCounter);
      observer.disconnect();
    });
  },{threshold:0.25});
  observer.observe(reach);
});
