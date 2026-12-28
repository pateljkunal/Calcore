var SYNONYMS={'anda':'egg','chawal':'rice','cold drink':'cola','murgi':'chicken','machli':'fish','aalu':'aloo','chai':'masala chai'};function expandQ(v){for(var k in SYNONYMS){if(v.indexOf(k)>-1)v=v.replace(k,SYNONYMS[k]);}return v;}

function byId(id){return document.getElementById(id)}
var foodTag='All';function filterFoods(){var q=byId('foodSearch');if(!q)return;var v=expandQ(q.value.toLowerCase());var n=0;document.querySelectorAll('[data-food]').forEach(function(el){var ok=el.dataset.food.toLowerCase().includes(v)&&(foodTag==='All'||(el.dataset.tags||'').split('|').indexOf(foodTag)>-1);el.style.display=ok?'':'none';if(ok)n++;});var c=byId('foodCount');if(c)c.textContent=n+' foods shown';}
function calcCalories(){var age=+byId('age').value,w=+byId('weight').value,h=+byId('height').value,sex=byId('sex').value,act=+byId('activity').value,goal=+byId('goal').value;if(!age||!w||!h)return;var bmr=10*w+6.25*h-5*age+(sex==='male'?5:-161);var tdee=Math.round(bmr*act);var target=Math.max(1200,Math.round((tdee+goal)/10)*10);var protein=Math.round(w*(goal<0?1.8:1.6));byId('calResult').textContent=target.toLocaleString('en-IN')+' kcal';byId('calText').textContent='Estimated maintenance (TDEE): '+tdee.toLocaleString('en-IN')+' kcal/day. Practical protein target: about '+protein+'g/day. Follow for 2–3 weeks, watch the weekly trend, then adjust by 100–200 kcal if needed.';}
function calcBMI(){var w=+byId('bmiWeight').value,h=+byId('bmiHeight').value/100;if(!w||!h)return;var bmi=w/(h*h);var cat=bmi<18.5?'underweight range':bmi<25?'healthy range':bmi<30?'overweight range':'obesity range';byId('bmiResult').textContent=bmi.toFixed(1);byId('bmiText').textContent='This falls in the '+cat+' for adults. BMI is a screening guide only and does not measure body fat, muscle or health directly.';}
function calcProtein(){var w=+byId('proteinWeight').value,goal=byId('proteinGoal').value;if(!w)return;var mult=goal==='muscle'?2.0:goal==='lose'?1.8:1.2;var grams=Math.round(w*mult);byId('proteinResult').textContent=grams+'g / day';byId('proteinText').textContent='That is about '+mult.toFixed(1)+'g per kg of body weight. Spread it across meals — for example, roughly '+Math.round(grams/3)+'g at each of three main meals, plus snacks as needed.';}
document.addEventListener('DOMContentLoaded',function(){if(byId('calResult'))calcCalories();if(byId('bmiResult'))calcBMI();if(byId('proteinResult'))calcProtein();filterFoods();});

function initTabs(){document.querySelectorAll('[data-tabs]').forEach(function(root){
 var tabs=[].slice.call(root.querySelectorAll('[role="tab"]'));
 function select(tab,focus){tabs.forEach(function(t){var on=t===tab;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;var p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on;});if(focus)tab.focus();}
 tabs.forEach(function(tab,i){tab.addEventListener('click',function(){select(tab,false);history.replaceState(null,'','#'+tab.dataset.tab);});
 tab.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(e.key==='Home')n=tabs[0];if(e.key==='End')n=tabs[tabs.length-1];if(n){e.preventDefault();select(n,true);}});});
 var h=location.hash.replace('#','');var match=tabs.filter(function(t){return t.dataset.tab===h})[0];if(match)select(match,false);
});}
document.addEventListener('DOMContentLoaded',initTabs);

function initRecipes(){var cards=[].slice.call(document.querySelectorAll('.recipe'));if(!cards.length)return;
 var cat='All',diet='All';var rp=new URLSearchParams(location.search);if(rp.get('cat'))cat=rp.get('cat');if(rp.get('diet'))diet=rp.get('diet');document.querySelectorAll('.rcat').forEach(function(x){x.setAttribute('aria-selected',x.dataset.cat===cat?'true':'false')});document.querySelectorAll('.rdiet').forEach(function(x){x.setAttribute('aria-selected',x.dataset.diet===diet?'true':'false')});
 function apply(){var n=0;cards.forEach(function(c){var ok=(cat==='All'||c.dataset.cats.split('|').indexOf(cat)>-1)&&(diet==='All'||c.dataset.diet===diet);c.style.display=ok?'':'none';if(ok)n++;});
  var el=byId('recipeCount');if(el)el.textContent=n+' recipes shown';}
 document.querySelectorAll('.rcat').forEach(function(b){b.addEventListener('click',function(){cat=b.dataset.cat;document.querySelectorAll('.rcat').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});apply();});});
 document.querySelectorAll('.rdiet').forEach(function(b){b.addEventListener('click',function(){diet=b.dataset.diet;document.querySelectorAll('.rdiet').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});apply();});});
 apply();}
document.addEventListener('DOMContentLoaded',initRecipes);

function initFoodFilters(){var q=byId('foodSearch');if(q){var p=new URLSearchParams(location.search).get('q');if(p)q.value=p;}
 document.querySelectorAll('.ffilter').forEach(function(b){b.addEventListener('click',function(){foodTag=b.dataset.ftag;document.querySelectorAll('.ffilter').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});filterFoods();});});filterFoods();}
document.addEventListener('DOMContentLoaded',initFoodFilters);
function initHeroSearch(){var inp=byId('heroFoodSearch'),box=byId('heroResults');if(!inp||!box||typeof HERO_FOODS==='undefined')return;
 function render(){var v=expandQ(inp.value.trim().toLowerCase());if(v.length<2){box.innerHTML='';box.hidden=true;return;}
  var hits=HERO_FOODS.filter(function(f){return f[0].toLowerCase().includes(v)}).slice(0,6);
  box.hidden=false;box.innerHTML=hits.length?hits.map(function(f){return '<a href="/foods/'+f[1]+'/"><span>'+f[0]+'</span><b class="'+(f[3]?'kcal-red':'')+'">'+f[2]+' kcal'+(f[3]?' · High':'')+'</b></a>'}).join(''):'<a href="/foods/?q='+encodeURIComponent(inp.value)+'"><span>No match yet — search all foods</span><b>→</b></a>';}
 inp.addEventListener('input',render);}
document.addEventListener('DOMContentLoaded',initHeroSearch);
