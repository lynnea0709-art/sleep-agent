(function(g){
'use strict';
const sessions={
anxiety:{title:'此刻，不必努力入睡',steps:[
['先找到一个舒适、安全的位置。如果躺在床上越来越清醒，可以先到床外安静地坐一会儿。',15],
['现在，不用检查时间，也不用计算自己还能睡多久。你可以暂时把这些问题放在一边。',20],
['如果你担心明天，试着在心里承认：我确实有些担心。但我现在不必解决明天的所有事情。',20],
['让呼吸保持自然。注意身体和椅子、床面或者地面接触的感觉。不用改变任何东西。',25],
['念头来了，可以让它经过。你不必反驳它，也不用要求自己停止思考。',20],
['你不需要通过这个练习证明自己能睡着。休息片刻就已经足够。',20],
['如果困意出现，可以回到床上。如果暂时还没有困意，就继续安静地休息。练习到这里结束。',5]
]},
pmr:{title:'渐进式肌肉放松',steps:[
['找一个舒服的姿势。保持自然呼吸，不要憋气。我们只轻轻收紧没有疼痛的肌肉，然后放松。任何部位不舒服，就跳过，只想象它慢慢松开。',16],
['先感受双手。舒适的话，轻轻握拳，不必用力。',5],['现在松开手指，让手掌自然摊开，感受紧张与放松之间的区别。',24],
['把注意力带到前臂和上臂。可以轻微收紧一下，也可以只是感受它们。',5],['慢慢放开，让手臂的重量交给支撑面。',24],
['接下来是脸部。不需要咬紧牙关，也不用皱眉。让下颌自然松开，眼睛舒服地闭上或保持柔和的视线。',25],
['注意肩膀和颈部。这里不用收紧，不要转动或拉伸颈部。只是让肩膀自然下沉一点，如果不舒服就跳过。',30],
['感受胸口、腹部和背部的自然起伏。不必调整呼吸，也不用绷紧身体。',25],
['如果双腿舒服，可以轻微收紧大腿肌肉。保持呼吸，不需要抬起腿。',5],['放松大腿，让双腿安稳地停在原处。',25],
['感受小腿和双脚。舒适时轻轻动一下脚趾，然后放松。出现疼痛、抽筋或任何不适就停止动作。',25],
['现在不再做任何收紧动作。感受整个身体被支撑的感觉。允许有些地方仍然紧张，不必把它们都放松。',40],
['可以继续安静休息，也可以结束练习。不必等待某一种特别的感觉。',12]
]},
scan:{title:'身体扫描',steps:[
['找到一个安全舒服的姿势。眼睛可以闭上，也可以睁开。保持自然呼吸，不需要改变身体的状态。',16],
['把注意力放在双脚。感受鞋袜、被子或支撑面的触感。没有特别感觉也没关系。',25],
['慢慢把注意力移到小腿、膝盖和大腿。不需要活动关节，允许它们保持原来的样子。',25],
['感受骨盆和腰背被支撑的地方。若某处不舒服，可以调整姿势，或把注意力移到其他地方。',28],
['留意腹部和胸口轻微的起伏。只是观察自然的呼吸，不需要刻意吸深。',30],
['把注意力带到双手和手臂。感受温度、重量，或者其他很细微的感觉。',28],
['感受肩膀、下颌和脸部。颈部不需要转动，也不用拉伸。你可以让身体保持舒适。',30],
['现在同时感受整个身体。如果思绪飘走了，不必责怪自己，愿意的话再回到接触面的感觉。',35],
['练习结束。你可以继续休息，或者在困意出现时准备入睡。',12]
]},
breath:{title:'自然呼吸',steps:[
['找一个舒服的位置。让呼吸以你平时的节奏进行。我们不要求深呼吸，也不需要屏住呼吸。',14],
['注意空气进出时的感觉。如果鼻子不舒服，就把注意力放在身体与支撑面接触的感觉。',23],
['保持自然呼吸。如果你愿意，可以让呼气稍微柔和一点，但不要强迫自己改变呼吸速度。',24],
['念头出现时，不必追赶它。轻轻回到呼吸或身体的触感。',25],
['现在什么都不用做。让身体自己呼吸，你只需要安静地待一会儿。',30],
['如果感觉头晕、不舒服或更加焦虑，就停止练习，恢复平时的呼吸。练习到此结束。',7]
]}
};
let active=null,index=0,paused=false,waiting=false,timer=null,utter=null,gen=0,deadline=0,remain=0,lastPage='home';
const $=id=>document.getElementById(id);
function cancel(){gen++;clearTimeout(timer);timer=null;utter=null;if('speechSynthesis'in window)window.speechSynthesis.cancel()}
function stop(){cancel();active=null;paused=false;waiting=false;remain=0}
function status(s){$('playerStatus').textContent=s}
function guide(i){if(!active||paused)return;const parts=active.steps;if(i>=parts.length){cancel();paused=true;index=parts.length;$('playerToggle').textContent='再听一次';status('引导已结束，可以安静休息。');return}index=i;waiting=false;const [text,seconds]=parts[i];$('playerCue').textContent=text;status('正在引导 · 可以闭眼听');if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){paused=true;status('本设备不能播放系统语音，可以查看下方引导全文。');$('playerToggle').textContent='尝试播放';return}const ticket=++gen;const u=new SpeechSynthesisUtterance(text);utter=u;u.lang='zh-CN';u.rate=.78;u.volume=.7;const v=speechSynthesis.getVoices().find(v=>v.lang==='zh-CN'&&v.localService)||speechSynthesis.getVoices().find(v=>v.lang.startsWith('zh'));if(v)u.voice=v;u.onend=()=>{if(ticket!==gen||paused||!active)return;utter=null;wait(seconds)};u.onerror=()=>{if(ticket!==gen||!active)return;paused=true;$('playerToggle').textContent='继续播放';status('系统语音未能播放，可再次尝试，或查看全文。')};speechSynthesis.speak(u)}
function wait(seconds){if(!active||paused)return;waiting=true;remain=seconds*1000;deadline=Date.now()+remain;status('安静片刻，不需要做任何事。');const ticket=++gen;timer=setTimeout(()=>{if(ticket===gen&&!paused&&active){waiting=false;guide(index+1)}},remain)}
function pause(){if(!active)return;if(waiting)remain=Math.max(0,deadline-Date.now());cancel();paused=true;$('playerToggle').textContent='继续播放';status('已暂停')}
function resume(){if(!active)return;paused=false;$('playerToggle').textContent='暂停';if(index>=active.steps.length){index=0;waiting=false}if(waiting){wait(remain/1000)}else guide(index)}
function open(key,autoplay=false){stop();active=sessions[key];if(!active)return;index=0;lastPage=typeof current==='string'?current:'home';document.querySelectorAll('.page').forEach(e=>e.hidden=true);$('night').hidden=true;$('nav').hidden=true;$('header').hidden=true;document.body.classList.remove('night-mode');document.body.classList.add('player-mode');$('player').hidden=false;$('playerTitle').textContent=active.title;$('playerCue').textContent='准备好后，开始播放。';$('playerScript').replaceChildren();active.steps.forEach(([text])=>{const p=document.createElement('p');p.textContent=text;$('playerScript').append(p)});window.scrollTo(0,0);paused=true;waiting=false;$('playerToggle').textContent='开始播放';status('使用系统中文朗读；播放时锁屏可能暂停。');if(autoplay)resume()}
function leave(){stop();$('player').hidden=true;document.body.classList.remove('player-mode');tab(lastPage)}
document.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>open(b.dataset.session,true));
$('playerToggle').onclick=()=>paused?resume():pause();$('playerBack').onclick=leave;$('playerStop').onclick=leave;
g.SleepRelax={sessions,open,stop};
if(location.hash==='#night'){history.replaceState(null,'',location.pathname+location.search);open('anxiety')}
if('speechSynthesis'in window)speechSynthesis.getVoices();
})(globalThis);
