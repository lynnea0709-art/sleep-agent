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

sessions.pmr.steps=[["找一个舒服、安全的姿势，保持自然呼吸。我们只轻轻收紧舒服的肌肉，不需要用力。疼痛或不适的部位，直接跳过。", 0], ["先让身体找到支撑，可以坐着，也可以躺着。不需要把姿势调整到完美。", 0], ["感受身体和支撑面接触的地方。让呼吸保持平常的节奏。", 0], ["如果注意力飘走了，没关系。轻轻回到身体的感觉就好。", 0], ["现在感受双手。可以轻轻握拳，保持自然呼吸，然后慢慢松开手指。", 0], ["如果双手舒服，再轻轻握一次拳。只用一点点力，保持呼吸。", 0], ["现在松开。让手指自然舒展，留意刚才的紧张和现在的松弛。", 0], ["感受双手的重量。就让它们安静地停在原来的地方。", 0], ["感受手臂的重量。轻轻收紧前臂，再完全松开，让手臂自然地被支撑。", 0], ["如果手臂舒服，轻轻收紧前臂和上臂。不需要抬起手臂，也不要憋气。", 0], ["慢慢放松，把手臂的重量交给支撑面。没有特别的感觉也没关系。", 0], ["注意手肘、手腕和手指，让这些地方保持自然、舒服。", 0], ["让下颌自然松开，眼睛保持舒服。肩膀和颈部不需要收紧，不转动，不拉伸，只想象它们柔软下来。", 0], ["接下来轻轻松开下颌，让上下牙齿自然分开，不需要咬紧。", 0], ["感受眼睛周围的肌肉。可以让眼皮自然休息，不需要用力闭眼。", 0], ["注意肩膀和颈部，这里不用做任何收紧动作。只是让它们保持舒服。", 0], ["感受胸口和腹部随着呼吸自然起伏。背部也可以保持原来的姿势。", 0], ["如果双腿舒服，可以轻轻收紧大腿，再慢慢放松。双脚也可以轻轻动一下脚趾，再自然松开。", 0], ["如果大腿感觉舒服，可以轻轻收紧一下肌肉，保持自然呼吸。", 0], ["现在慢慢放开大腿。感受双腿重新被椅子或床面支撑。", 0], ["把注意力移到小腿和双脚。舒服的话轻轻收紧脚趾，然后松开。", 0], ["让双脚停在舒服的位置。任何疼痛或者抽筋都提示你可以停止这个动作。", 0], ["现在从双脚、双腿，再到双手和肩膀，慢慢感受整个身体。", 0], ["如果还有某处紧绷，不需要把它消除，可以只是知道它在那里。", 0], ["接下来的片刻，不再需要做练习。让呼吸自然地继续，安静休息。", 0], ["现在不再收紧任何肌肉。感受全身被支撑。即使还有紧张也没关系。你可以继续安静地休息，不必要求自己睡着。", 0]];
sessions.acceptance={title:'接纳式睡眠引导',steps:[['允许自己暂时清醒，不需要强迫入睡。',0],['发现自己在努力睡觉时，注意到这个念头，不用与它较劲。',0],['让身体保持舒适，自然呼吸，不检查困意。',0],['困意回来再上床，暂时不困就选择低刺激活动。',0]]};
const $=id=>document.getElementById(id), media=$('trackAudio');
const lengths={pmr:'10 分钟',scan:'10 分钟',anxiety:'5 分钟',breath:'5 分钟',acceptance:'8 分钟'};
let active=null,lastPage='home';
function status(s){$('playerStatus').textContent=s}
function stop(){active=null;media.pause();media.removeAttribute('src');media.load();if('mediaSession' in navigator){try{navigator.mediaSession.metadata=null;navigator.mediaSession.playbackState='none'}catch{}}}
async function play(){if(!active)return;try{await media.play()}catch{status('暂时无法播放，请检查网络后点击开始。');$('playerToggle').textContent='开始播放'}}
function open(key,autoplay=false){stop();const s=sessions[key];if(!s)return;active=key;lastPage=typeof current==='string'?current:'home';document.querySelectorAll('.page').forEach(e=>e.hidden=true);$('night').hidden=true;$('nav').hidden=true;$('header').hidden=true;document.body.classList.remove('night-mode');document.body.classList.add('player-mode');$('player').hidden=false;$('playerTitle').textContent=s.title;$('playerCue').textContent='温柔女声 · 自然环境声 · '+lengths[key];$('playerScript').replaceChildren();s.steps.forEach(([text])=>{const p=document.createElement('p');p.textContent=text;$('playerScript').append(p)});media.src='audio/'+key+'.mp3'+(key==='pmr'?'?v=2':'');$('playerToggle').textContent='开始播放';status('准备好后，轻轻闭上眼睛。');window.scrollTo(0,0);if('mediaSession'in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:s.title,artist:'Sleep Agent',artwork:[{src:new URL('icon-512.png',location.href).href,sizes:'512x512',type:'image/png'}]});navigator.mediaSession.setActionHandler('play',()=>play());navigator.mediaSession.setActionHandler('pause',()=>media.pause());navigator.mediaSession.setActionHandler('stop',()=>leave())}catch{}}if(autoplay)play()}
function leave(){stop();$('player').hidden=true;document.body.classList.remove('player-mode');tab(lastPage)}
media.addEventListener('playing',()=>{if(!active)return;$('playerToggle').textContent='暂停';status('正在播放 · 安静片刻');if('mediaSession'in navigator)try{navigator.mediaSession.playbackState='playing'}catch{}});
media.addEventListener('pause',()=>{if(!active)return;$('playerToggle').textContent=media.ended?'再听一次':'继续播放';status(media.ended?'引导已结束，可以安静休息。':'已暂停');if('mediaSession'in navigator)try{navigator.mediaSession.playbackState='paused'}catch{}});
media.addEventListener('ended',()=>{if(!active)return;$('playerToggle').textContent='再听一次';status('引导已结束，可以安静休息。')});
media.addEventListener('error',()=>{if(!active)return;status('音频暂时加载失败，请检查网络后重试。');$('playerToggle').textContent='重新播放'});
$('playerToggle').onclick=()=>{if(media.paused){if(media.ended)media.currentTime=0;play()}else media.pause()};$('playerBack').onclick=leave;$('playerStop').onclick=leave;
document.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>open(b.dataset.session,true));
g.SleepRelax={sessions,open,stop};
if(location.hash==='#night'){history.replaceState(null,'',location.pathname+location.search);open('anxiety')}
})(globalThis);
