// 高数卡牌对战 v2 - Math rendering fixed
var D = null;
var G={p:{name:'微积分旅人',cls:'数学科学学院 · 2024级',mat:0},o:{},dk:{}};
var WS={t:'q',q:null,an:false,ch:0},BT=null;

// helpers
var $ = function(id){return document.getElementById(id);};
var qsa = function(s){return document.querySelectorAll(s);};
var RI = function(a,b){return Math.floor(Math.random()*(b-a+1))+a;};
var sh = function(a){var b=a.slice();for(var i=b.length-1;i>0;i--){var j=RI(0,i);var t=b[i];b[i]=b[j];b[j]=t;}return b;};
var rc = function(r){return r===3?'legendary':r===2?'rare':'common';};
var rn = function(r){return r===3?'金':r===2?'蓝':'白';};
var bi = function(id){if(!D)return null;var all=[];if(D.fvc)all=all.concat(D.fvc);if(D.pvc)all=all.concat(D.pvc);if(D.ac)all=all.concat(D.ac);if(D.cc)all=all.concat(D.cc);if(D.fpc)all=all.concat(D.fpc);for(var i=0;i<all.length;i++){if(all[i].id===id)return all[i];}return null;};
var M = function(){if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise();};

function sv(){try{localStorage.setItem('ccb',JSON.stringify({p:G.p,o:G.o,d:G.dk}))}catch(e){}}
function ld(){try{var s=JSON.parse(localStorage.getItem('ccb'));if(s){if(s.p)G.p=s.p;if(s.o)G.o=s.o;if(s.d)G.dk=s.d}}catch(e){}}ld();

function fmt(cd){
  var e = cd.x || cd.f || '';
  if(e) return '\\(\\displaystyle '+e+'\\)';
  if(cd.v !== undefined) return String(cd.v);
  return cd.p || cd.o || '';
}

function sp(n){
  var pages = qsa('.page');
  for(var i=0;i<pages.length;i++) pages[i].classList.remove('active');
  var pg = document.getElementById('page-'+n);
  if(pg) pg.classList.add('active');
  var navs = qsa('.nav-item');
  for(var i=0;i<navs.length;i++) navs[i].classList.toggle('active',(n==='home'&&i===0)||(n==='workshop'&&i===1));
  if(n==='workshop') rw();
  window.scrollTo(0,0);
}
document.body.style.paddingBottom = '60px';

function ts(msg,d){
  d = d || 2000;
  var t = document.getElementById('ts');
  t.textContent = msg; t.style.display = 'block'; t.style.opacity = '1';
  clearTimeout(t._t);
  t._t = setTimeout(function(){t.style.opacity='0';setTimeout(function(){t.style.display='none'},300);},d);
}
function md(title,body,btns){
  if(!btns) btns=[{t:'確定',c:'btn-primary'}];
  var b = document.getElementById('mb');
  var h = '<h3>'+title+'</h3><div>'+body+'</div><div style="margin-top:16px">';
  for(var i=0;i<btns.length;i++){
    h += '<button class="btn '+(btns[i].c||'btn-secondary')+' btn-sm" onclick="ma('+i+')" style="margin:4px">'+btns[i].t+'</button>';
  }
  h += '</div>';
  b.innerHTML = h;
  document.getElementById('mo').style.display = 'flex';
  window._mb = btns;
}
function cm(){document.getElementById('mo').style.display='none';}
function ma(i){if(window._mb&&window._mb[i]&&window._mb[i].a)window._mb[i].a();cm();}

document.addEventListener('DOMContentLoaded',function(){
  document.getElementById('dn').textContent = G.p.name;
  document.getElementById('dc').textContent = G.p.cls;
});

// data embedded
(function load(){D={"fvc":[{"id":"FV001","n":"重要极限","c":1,"r":1,"x":"\\\\lim_{x\\\\to 0}\\\\frac{\\\\sin x}{x}","v":1,"y":"func_value"},{"id":"FV002","n":"余弦极限","c":1,"r":1,"x":"\\\\lim_{x\\\\to 0}\\\\frac{1-\\\\cos x}{x^2}","v":0.5,"y":"func_value"},{"id":"FV003","n":"自然常数e","c":1,"r":3,"x":"\\\\lim_{x\\\\to\\\\infty}\\\\left(1+\\\\frac{1}{x}\\\\right)^x","v":2.72,"y":"func_value"},{"id":"FV004","n":"无穷小乘有界","c":1,"r":2,"x":"\\\\lim_{x\\\\to 0}x\\\\cdot\\\\sin\\\\frac{1}{x}","v":0,"y":"func_value"},{"id":"FV005","n":"幂函数求导","c":2,"r":1,"x":"\\\\left.\\\\frac{d}{dx}(x^4)\\\\right|_{x=1}","v":4,"y":"func_value"},{"id":"FV006","n":"指数求导","c":2,"r":1,"x":"\\\\left.\\\\frac{d}{dx}(e^{2x})\\\\right|_{x=0}","v":2,"y":"func_value"},{"id":"FV007","n":"多项式求导","c":2,"r":2,"x":"\\\\left.\\\\frac{d}{dx}(x^3-x)\\\\right|_{x=0}","v":-1,"y":"func_value"},{"id":"FV008","n":"复合求导","c":2,"r":3,"x":"\\\\left.\\\\frac{d}{dx}(\\\\sin 3x)\\\\right|_{x=0}","v":3,"y":"func_value"},{"id":"FV009","n":"极小值点","c":3,"r":1,"x":"f(x)=x^3-3x,\\\\;f(1)","v":-2,"y":"func_value"},{"id":"FV010","n":"拐点求值","c":3,"r":1,"x":"f(x)=x^3,\\\\;f''(0)=0,\\\\;f(0)","v":0,"y":"func_value"},{"id":"FV011","n":"洛必达极限","c":3,"r":2,"x":"\\\\lim_{x\\\\to 1}\\\\frac{x^3-1}{x-1}","v":3,"y":"func_value"},{"id":"FV012","n":"泰勒近似","c":3,"r":3,"x":"\\\\sqrt{1+x}\\\\approx 1+\\\\frac{x}{2}-\\\\frac{x^2}{8},\\\\;x=0.2","v":1.1,"y":"func_value"},{"id":"FV013","n":"幂函数积分","c":4,"r":1,"x":"\\\\int_0^1 x^3\\\\,dx","v":0.25,"y":"func_value"},{"id":"FV014","n":"指数积分","c":4,"r":1,"x":"\\\\int_0^{\\\\ln 3} e^x\\\\,dx","v":2,"y":"func_value"},{"id":"FV015","n":"反三角积分","c":4,"r":2,"x":"\\\\int_0^1 \\\\frac{1}{\\\\sqrt{1-x^2}}\\\\,dx","v":1.57,"y":"func_value"},{"id":"FV016","n":"分部积分","c":4,"r":3,"x":"\\\\int_0^\\\\pi x\\\\sin x\\\\,dx","v":3.14,"y":"func_value"},{"id":"FV017","n":"曲边面积","c":5,"r":1,"x":"S=\\\\int_0^1 x^2\\\\,dx","v":0.33,"y":"func_value"},{"id":"FV018","n":"旋转体体积","c":5,"r":1,"x":"V=\\\\pi\\\\int_0^1 x^4\\\\,dx\\\\;(y=x^2\\\\text{绕}x\\\\text{轴})","v":0.63,"y":"func_value"},{"id":"FV019","n":"变力做功","c":5,"r":2,"x":"W=\\\\int_0^2 3x\\\\,dx","v":6,"y":"func_value"},{"id":"FV020","n":"曲线弧长","c":5,"r":3,"x":"L=\\\\int_0^{\\\\pi/4}\\\\sec x\\\\,dx\\\\;(y=\\\\ln\\\\cos x)","v":0.88,"y":"func_value"}],"pvc":[{"id":"PV01","n":"数值零","v":0,"y":"pure_value"},{"id":"PV02","n":"数值一","v":1,"y":"pure_value"},{"id":"PV03","n":"数值二","v":2,"y":"pure_value"},{"id":"PV04","n":"数值三","v":3,"y":"pure_value"},{"id":"PV05","n":"数值四","v":4,"y":"pure_value"},{"id":"PV06","n":"数值五","v":5,"y":"pure_value"},{"id":"PV07","n":"数值六","v":6,"y":"pure_value"},{"id":"PV08","n":"数值八","v":8,"y":"pure_value"},{"id":"PV09","n":"数值十","v":10,"y":"pure_value"},{"id":"PV10","n":"数值十二","v":12,"y":"pure_value"}],"ac":[{"id":"AR01","n":"加二","p":"+","o":2,"y":"arithmetic"},{"id":"AR02","n":"加三","p":"+","o":3,"y":"arithmetic"},{"id":"AR03","n":"加五","p":"+","o":5,"y":"arithmetic"},{"id":"AR04","n":"减二","p":"-","o":2,"y":"arithmetic"},{"id":"AR05","n":"减三","p":"-","o":3,"y":"arithmetic"},{"id":"AR06","n":"减五","p":"-","o":5,"y":"arithmetic"},{"id":"AR07","n":"乘二","p":"×","o":2,"y":"arithmetic"},{"id":"AR08","n":"乘三","p":"×","o":3,"y":"arithmetic"},{"id":"AR09","n":"除二","p":"÷","o":2,"y":"arithmetic"},{"id":"AR10","n":"除三","p":"÷","o":3,"y":"arithmetic"}],"cc":[{"id":"CA01","n":"定积分零到一","p":"∫","l":0,"u":1,"y":"calculus"},{"id":"CA02","n":"定积分零到二","p":"∫","l":0,"u":2,"y":"calculus"},{"id":"CA03","n":"定积分一到二","p":"∫","l":1,"u":2,"y":"calculus"},{"id":"CA04","n":"求导算子","p":"d/dx","l":null,"u":null,"y":"calculus"}],"fpc":[{"id":"FP001","n":"指数函数","f":"e^x","pi":"pair_01","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP002","n":"自然对数","f":"\\\\ln x","pi":"pair_01","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP003","n":"正弦函数","f":"\\\\sin x","pi":"pair_02","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP004","n":"反正弦函数","f":"\\\\arcsin x","pi":"pair_02","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP005","n":"余弦函数","f":"\\\\cos x","pi":"pair_03","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP006","n":"反余弦函数","f":"\\\\arccos x","pi":"pair_03","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP007","n":"正切函数","f":"\\\\tan x","pi":"pair_04","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP008","n":"反正切函数","f":"\\\\arctan x","pi":"pair_04","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP009","n":"平方函数","f":"x^2","pi":"pair_05","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP010","n":"平方根函数","f":"\\\\sqrt{x}","pi":"pair_05","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP011","n":"倒数函数A","f":"\\\\frac{1}{x}","pi":"pair_06","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP012","n":"倒数函数B","f":"\\\\frac{1}{x}","pi":"pair_06","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP013","n":"正切(导数)","f":"\\\\tan x","pi":"pair_07","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP014","n":"正割平方","f":"\\\\sec^2 x","pi":"pair_07","rl":"B","fw":"","bw":"","y":"func_pair"},{"id":"FP015","n":"余切(导数)","f":"\\\\cot x","pi":"pair_08","rl":"A","fw":"","bw":"","y":"func_pair"},{"id":"FP016","n":"余割平方","f":"\\\\csc^2 x","pi":"pair_08","rl":"B","fw":"","bw":"","y":"func_pair"}],"ev":[{"f":"FV001","t":"FV004","c":3},{"f":"FV004","t":"FV003","c":5},{"f":"FV005","t":"FV007","c":3},{"f":"FV007","t":"FV008","c":5},{"f":"FV009","t":"FV011","c":3},{"f":"FV011","t":"FV012","c":5},{"f":"FV013","t":"FV015","c":3},{"f":"FV015","t":"FV016","c":5},{"f":"FV017","t":"FV019","c":3},{"f":"FV019","t":"FV020","c":5},{"f":"FV002","t":"FV007","c":3},{"f":"FV006","t":"FV011","c":3},{"f":"FV010","t":"FV015","c":3},{"f":"FV014","t":"FV019","c":3},{"f":"FV018","t":"FV004","c":3}],"qq":[{"id":"Q1-1-1","c":1,"d":1,"q":"\\\\lim_{x\\\\to 0}\\\\frac{\\\\sin 3x}{x}=?","o":["1","3","\\\\frac{1}{3}","0"],"k":1,"e":"lim sin(3x)/x=3"},{"id":"Q1-1-2","c":1,"d":1,"q":"\\\\lim_{x\\\\to 0}\\\\frac{e^x-1}{x}=?","o":["0","1","e","\\\\infty"],"k":1,"e":"重要极限"},{"id":"Q1-1-3","c":1,"d":1,"q":"\\\\lim_{x\\\\to\\\\infty}\\\\frac{1}{x}=?","o":["0","1","\\\\infty","-\\\\infty"],"k":0,"e":"x→∞时1/x→0"},{"id":"Q1-1-4","c":1,"d":1,"q":"\\\\lim_{x\\\\to 2}\\\\frac{x^2-4}{x-2}=?","o":["2","4","0","不存在"],"k":1,"e":"因式分解约分"},{"id":"Q1-2-1","c":1,"d":2,"q":"\\\\lim_{x\\\\to 0}\\\\frac{1-\\\\cos x}{x^2}=?","o":["0","\\\\frac{1}{2}","1","2"],"k":1,"e":"等价无穷小"},{"id":"Q1-2-2","c":1,"d":2,"q":"\\\\lim_{x\\\\to 0}\\\\frac{\\\\tan x-\\\\sin x}{x^3}=?","o":["0","\\\\frac{1}{2}","1","\\\\infty"],"k":1,"e":"等价无穷小组合"},{"id":"Q1-2-3","c":1,"d":2,"q":"\\\\lim_{x\\\\to 0}(1+x)^{1/x}=?","o":["1","0","e","\\\\infty"],"k":2,"e":"重要极限"},{"id":"Q1-2-4","c":1,"d":2,"q":"\\\\lim_{x\\\\to 1}\\\\frac{x^3-1}{x^2-1}=?","o":["1","\\\\frac{3}{2}","\\\\frac{2}{3}","0"],"k":1,"e":"约去(x-1)"},{"id":"Q1-3-1","c":1,"d":3,"q":"\\\\lim_{x\\\\to 0}\\\\frac{\\\\arcsin x}{x}=?","o":["0","1","\\\\frac{\\\\pi}{2}","\\\\infty"],"k":1,"e":"变量替换"},{"id":"Q1-3-2","c":1,"d":3,"q":"\\\\lim_{x\\\\to 0}\\\\frac{a^x-b^x}{x}=?","o":["\\\\ln\\\\frac{a}{b}","\\\\ln(ab)","\\\\ln(a-b)","1"],"k":0,"e":"拆项+重要极限"},{"id":"Q1-3-3","c":1,"d":3,"q":"\\\\lim_{x\\\\to 0^+}x^x=?","o":["0","1","e","\\\\infty"],"k":1,"e":"取对数"},{"id":"Q1-3-4","c":1,"d":3,"q":"\\\\lim_{x\\\\to\\\\infty}\\\\left(\\\\frac{x}{x+1}\\\\right)^x=?","o":["e","\\\\frac{1}{e}","1","0"],"k":1,"e":"转化为重要极限"},{"id":"Q2-1-1","c":2,"d":1,"q":"\\\\frac{d}{dx}(x^5)=?","o":["5x^4","x^5","5x^5","x^4"],"k":0,"e":"幂函数求导公式"},{"id":"Q2-1-2","c":2,"d":1,"q":"\\\\frac{d}{dx}(e^x)=?","o":["xe^{x-1}","e^x","0","1"],"k":1,"e":"指数函数求导"},{"id":"Q2-1-3","c":2,"d":1,"q":"\\\\frac{d}{dx}(\\\\sin x)=?","o":["-\\\\sin x","\\\\cos x","-\\\\cos x","\\\\sin x"],"k":1,"e":"基本导数公式"},{"id":"Q2-1-4","c":2,"d":1,"q":"\\\\frac{d}{dx}(\\\\ln x)=?","o":["x\\\\ln x","\\\\frac{1}{x}","\\\\ln x","x"],"k":1,"e":"基本导数公式"},{"id":"Q2-2-1","c":2,"d":2,"q":"\\\\frac{d}{dx}(xe^x)=?","o":["e^x","xe^x","e^x(x+1)","e^x(x-1)"],"k":2,"e":"乘积法则"},{"id":"Q2-2-2","c":2,"d":2,"q":"\\\\frac{d}{dx}(\\\\sin x^2)=?","o":["\\\\cos x^2","2x\\\\sin x^2","2x\\\\cos x^2","\\\\cos 2x"],"k":2,"e":"链式法则"},{"id":"Q2-2-3","c":2,"d":2,"q":"\\\\frac{d}{dx}(x^x)\\\\;(x>0)=?","o":["x\\\\cdot x^{x-1}","x^x\\\\ln x","x^x(\\\\ln x+1)","x^x"],"k":2,"e":"对数求导"},{"id":"Q2-2-4","c":2,"d":2,"q":"\\\\frac{d}{dx}(\\\\tan x)=?","o":["\\\\cot x","\\\\sec^2 x","\\\\csc^2 x","-\\\\csc^2 x"],"k":1,"e":"基本公式"},{"id":"Q2-3-1","c":2,"d":3,"q":"\\\\frac{d^2}{dx^2}(\\\\sin x)=?","o":["\\\\cos x","-\\\\sin x","-\\\\cos x","\\\\sin x"],"k":1,"e":"二阶导数"},{"id":"Q2-3-2","c":2,"d":3,"q":"\\\\frac{d}{dx}(\\\\arcsin x)=?","o":["\\\\frac{1}{\\\\sqrt{1-x^2}}","\\\\frac{1}{\\\\sqrt{1+x^2}}","-\\\\frac{1}{\\\\sqrt{1-x^2}}","\\\\frac{1}{1+x^2}"],"k":0,"e":"反三角函数求导"},{"id":"Q2-3-3","c":2,"d":3,"q":"f(x)=|x|\\\\text{在}x=0\\\\text{处的导数}=?","o":["0","1","-1","不存在"],"k":3,"e":"左右导数不等"},{"id":"Q2-3-4","c":2,"d":3,"q":"x^2+y^2=1\\\\text{，求}\\\\frac{dy}{dx}=?","o":["\\\\frac{y}{x}","-\\\\frac{x}{y}","\\\\frac{x}{y}","-\\\\frac{y}{x}"],"k":1,"e":"隐函数求导"},{"id":"Q3-1-1","c":3,"d":1,"q":"f(x)=x^3-3x,f'(x)=0\\\\text{的解？}","o":["x=\\\\pm 1","x=0","x=\\\\pm\\\\sqrt{3}","x=1"],"k":0,"e":"f'(x)=3x²-3"},{"id":"Q3-1-2","c":3,"d":1,"q":"f(x)=x^2\\\\text{在}[0,2]\\\\text{上拉格朗日}\\\\xi=?","o":["0","1","2","\\\\sqrt{2}"],"k":1,"e":"f'(ξ)=2ξ=2"},{"id":"Q3-1-3","c":3,"d":1,"q":"f(x)=x^3,f''(x)=0\\\\text{的解？}","o":["x=0","x=1","x=-1","x=\\\\pm1"],"k":0,"e":"f''(x)=6x"},{"id":"Q3-1-4","c":3,"d":1,"q":"\\\\lim_{x\\\\to 0}\\\\frac{\\\\sin x}{x}\\\\text{洛必达得？}","o":["0","1","\\\\infty","不存在"],"k":1,"e":"0/0型洛必达"},{"id":"Q3-2-1","c":3,"d":2,"q":"f(x)=x^2e^{-x}\\\\text{在}[0,\\\\infty)\\\\text{上最大值点}x=?","o":["0","1","2","\\\\infty"],"k":2,"e":"f'(x)=0求驻点"},{"id":"Q3-2-2","c":3,"d":2,"q":"\\\\text{曲线}y=x^3\\\\text{的拐点？}","o":["(0,0)","(1,1)","(-1,-1)","不存在"],"k":0,"e":"二阶导数变号"},{"id":"Q3-2-3","c":3,"d":2,"q":"\\\\lim_{x\\\\to 0}\\\\frac{x-\\\\sin x}{x^3}=?","o":["0","\\\\frac{1}{6}","\\\\frac{1}{3}","\\\\frac{1}{2}"],"k":1,"e":"三次洛必达"},{"id":"Q3-2-4","c":3,"d":2,"q":"f(x)=x+\\\\frac{1}{x}\\\\;(x>0)\\\\text{的最小值？}","o":["0","1","2","\\\\sqrt{2}"],"k":2,"e":"均值不等式/导数"},{"id":"Q3-3-1","c":3,"d":3,"q":"\\\\lim_{x\\\\to 0}\\\\frac{e^x-1-x}{x^2}=?","o":["0","\\\\frac{1}{2}","1","2"],"k":1,"e":"两次洛必达"},{"id":"Q3-3-2","c":3,"d":3,"q":"f(x)=x^3-3x\\\\text{在}[-2,2]\\\\text{上最大值？}","o":["2","-2","3","-3"],"k":0,"e":"比较驻点和端点"},{"id":"Q3-3-3","c":3,"d":3,"q":"\\\\cos x=1-\\\\frac{x^2}{2}+O(x^?)","o":["2","3","4","5"],"k":2,"e":"泰勒展开余项"},{"id":"Q3-3-4","c":3,"d":3,"q":"\\\\lim_{x\\\\to\\\\infty}x\\\\cdot\\\\sin\\\\frac{1}{x}=?","o":["0","1","\\\\infty","不存在"],"k":1,"e":"变量替换"},{"id":"Q4-1-1","c":4,"d":1,"q":"\\\\int x^2\\\\,dx=?","o":["\\\\frac{x^3}{3}+C","2x+C","x^3+C","\\\\frac{x^2}{2}+C"],"k":0,"e":"幂函数积分"},{"id":"Q4-1-2","c":4,"d":1,"q":"\\\\int e^x\\\\,dx=?","o":["\\\\frac{e^x}{x}+C","e^x+C","xe^x+C","\\\\ln e^x+C"],"k":1,"e":"指数积分"},{"id":"Q4-1-3","c":4,"d":1,"q":"\\\\int \\\\sin x\\\\,dx=?","o":["\\\\cos x+C","-\\\\cos x+C","\\\\sin x+C","-\\\\sin x+C"],"k":1,"e":"基本积分公式"},{"id":"Q4-1-4","c":4,"d":1,"q":"\\\\int \\\\frac{1}{x}\\\\,dx=?","o":["\\\\frac{1}{x^2}+C","\\\\ln|x|+C","x+C","0"],"k":1,"e":"基本积分公式"},{"id":"Q4-2-1","c":4,"d":2,"q":"\\\\int_0^1 x\\\\,dx=?","o":["0","\\\\frac{1}{2}","1","2"],"k":1,"e":"牛顿莱布尼茨"},{"id":"Q4-2-2","c":4,"d":2,"q":"\\\\int \\\\cos 2x\\\\,dx=?","o":["\\\\frac{\\\\sin 2x}{2}+C","2\\\\sin 2x+C","-\\\\frac{\\\\sin 2x}{2}+C","\\\\sin 2x+C"],"k":0,"e":"凑微分"},{"id":"Q4-2-3","c":4,"d":2,"q":"\\\\int xe^x\\\\,dx=?","o":["xe^x+C","e^x(x-1)+C","e^x(x+1)+C","\\\\frac{x^2e^x}{2}+C"],"k":1,"e":"分部积分"},{"id":"Q4-2-4","c":4,"d":2,"q":"\\\\int \\\\frac{1}{1+x^2}\\\\,dx=?","o":["\\\\ln(1+x^2)+C","\\\\arctan x+C","\\\\arcsin x+C","\\\\tan x+C"],"k":1,"e":"基本公式"},{"id":"Q4-3-1","c":4,"d":3,"q":"\\\\int_0^1 \\\\frac{1}{1+x^2}\\\\,dx=?","o":["\\\\frac{\\\\pi}{4}","\\\\frac{\\\\pi}{2}","1","\\\\ln 2"],"k":0,"e":"arctan定积分"},{"id":"Q4-3-2","c":4,"d":3,"q":"\\\\int \\\\ln x\\\\,dx=?","o":["x\\\\ln x+C","x\\\\ln x-x+C","\\\\frac{\\\\ln x}{x}+C","\\\\frac{x^2\\\\ln x}{2}+C"],"k":1,"e":"分部积分"},{"id":"Q4-3-3","c":4,"d":3,"q":"\\\\int \\\\sin^2 x\\\\,dx=?","o":["\\\\frac{x}{2}-\\\\frac{\\\\sin 2x}{4}+C","\\\\frac{\\\\cos 2x}{2}+C","-\\\\cos^2 x+C","\\\\frac{\\\\sin 2x}{2}+C"],"k":0,"e":"降幂积分"},{"id":"Q4-3-4","c":4,"d":3,"q":"\\\\int_0^\\\\pi \\\\sin x\\\\,dx=?","o":["0","1","2","\\\\pi"],"k":2,"e":"牛顿莱布尼茨"},{"id":"Q5-1-1","c":5,"d":1,"q":"y=x^2,x=1,x\\\\text{轴围成面积}=?","o":["1","\\\\frac{1}{3}","\\\\frac{1}{2}","\\\\frac{2}{3}"],"k":1,"e":"定积分面积"},{"id":"Q5-1-2","c":5,"d":1,"q":"\\\\int_0^2 2x\\\\,dx=?","o":["2","4","8","16"],"k":1,"e":"[x²]₀²=4"},{"id":"Q5-1-3","c":5,"d":1,"q":"y=\\\\sin x,x\\\\in[0,\\\\pi]\\\\text{与}x\\\\text{轴面积}=?","o":["0","1","2","\\\\pi"],"k":2,"e":"定积分面积"},{"id":"Q5-1-4","c":5,"d":1,"q":"\\\\int_0^1 3x^2\\\\,dx=?","o":["1","3","\\\\frac{1}{3}","2"],"k":0,"e":"[x³]₀¹=1"},{"id":"Q5-2-1","c":5,"d":2,"q":"y=x^2\\\\text{绕}x\\\\text{轴旋转}[0,1]\\\\text{体积}=?","o":["\\\\frac{\\\\pi}{3}","\\\\frac{\\\\pi}{5}","\\\\frac{\\\\pi}{2}","\\\\pi"],"k":1,"e":"旋转体体积"},{"id":"Q5-2-2","c":5,"d":2,"q":"y=\\\\sqrt{x},y=0,x=4\\\\text{围成面积}=?","o":["8","\\\\frac{16}{3}","4","\\\\frac{8}{3}"],"k":1,"e":"定积分面积"},{"id":"Q5-2-3","c":5,"d":2,"q":"y=\\\\frac{1}{x},x\\\\in[1,e]\\\\text{面积}=?","o":["0","1","e","\\\\ln e"],"k":1,"e":"lnx定积分"},{"id":"Q5-2-4","c":5,"d":2,"q":"y=x^2\\\\text{与}y=x\\\\text{围成面积}=?","o":["\\\\frac{1}{2}","\\\\frac{1}{6}","\\\\frac{1}{3}","\\\\frac{2}{3}"],"k":1,"e":"两曲线围成面积"},{"id":"Q5-3-1","c":5,"d":3,"q":"y=\\\\sqrt{x}\\\\text{绕}x\\\\text{轴}[0,1]\\\\text{体积}=?","o":["\\\\pi","\\\\frac{\\\\pi}{2}","\\\\frac{\\\\pi}{3}","\\\\frac{\\\\pi}{4}"],"k":1,"e":"旋转体体积"},{"id":"Q5-3-2","c":5,"d":3,"q":"r=a(1+\\\\cos\\\\theta)\\\\text{面积}=?","o":["\\\\pi a^2","2\\\\pi a^2","\\\\frac{3\\\\pi a^2}{2}","\\\\frac{\\\\pi a^2}{2}"],"k":2,"e":"极坐标面积"},{"id":"Q5-3-3","c":5,"d":3,"q":"F=kx,k=2(N/m),x:0→1(m)\\\\text{做功}=?","o":["1J","2J","\\\\frac{1}{2}J","4J"],"k":0,"e":"变力做功"},{"id":"Q5-3-4","c":5,"d":3,"q":"y=\\\\sin x,x\\\\in[0,\\\\pi]\\\\text{绕}x\\\\text{轴体积}=?","o":["\\\\frac{\\\\pi^2}{2}","\\\\pi^2","2\\\\pi","\\\\pi"],"k":0,"e":"旋转体体积"}]}console.log('Data embedded:',D.qq?D.qq.length:0,'questions');})();

// settings
function sS(){
  md('个人信息设置',
    '<div style="text-align:left"><p style="font-size:12px;color:var(--text2)">化名</p><input id="sn" class="option-btn" value="'+G.p.name+'" style="text-align:center"><p style="font-size:12px;color:var(--text2);margin-top:8px">学号/班级</p><input id="sc" class="option-btn" value="'+G.p.cls+'" style="text-align:center"></div>',
    [{t:'取消',c:'btn-secondary'},{t:'保存',c:'btn-primary',a:function(){
      G.p.name = document.getElementById('sn').value||'微积分旅人';
      G.p.cls = document.getElementById('sc').value||'';
      document.getElementById('dn').textContent = G.p.name;
      document.getElementById('dc').textContent = G.p.cls;
      sv(); ts('已保存');
    }}]
  );
}

// rules
function sR(){
  document.getElementById('rc').innerHTML =
    '<div class="section"><div class="section-title">卡牌类型</div>'+
    '<p><b>函数数值卡</b> - 带数学表达式，受积分、求导、函数卡作用</p>'+
    '<p><b>纯数值卡</b> - 纯数字，受加减乘除作用</p>'+
    '<p><b>四则运算卡</b> - +n, -n, ×n, ÷n</p>'+
    '<p><b>微积分卡</b> - 定积分、求导</p>'+
    '<p><b>函数对卡</b> - 8对：e^x↔ln, sin↔arcsin, cos↔arccos, tan↔arctan, x^2↔√, 1/x↔1/x, tan↔sec^2, cot↔csc^2</p></div>'+
    '<div class="section"><div class="section-title">对战规则</div>'+
    '<p>人机对战，共6回合</p><p>选操作卡→选对方数值卡→4选1答题→答对得分=|旧值-新值|</p>'+
    '<p>函数对卡双向通用：正向强化自己/反向降级对方</p><p>6回合后总分高者胜</p></div>'+
    '<div class="section"><div class="section-title">卡牌工坊</div>'+
    '<p>答高数题→攒材料→进化卡牌（白→蓝3材料，蓝→金5材料）</p></div>'+
    '<p style="text-align:center;color:var(--text2);margin-top:16px">基于高等数学上册 · 纯HTML单文件 · 手机端适配</p>';
  sp('rules');
}

// workshop
function wt(t){
  WS.t = t;
  var ts = qsa('#wt .tab');
  var ix = {q:0,c:1,e:2}[t]||0;
  for(var i=0;i<ts.length;i++) ts[i].classList.toggle('active',i===ix);
  rw();
}
function wsS(){
  document.getElementById('mc').textContent = G.p.mat;
  var cnt = 0; for(var k in G.o){if(G.o.hasOwnProperty(k))cnt+=G.o[k];}
  document.getElementById('oc').textContent = cnt;
  var ev=0;
  if(D&&D.ev){
    for(var i=0;i<D.ev.length;i++){
      var ec = D.ev[i];
      if((G.o[ec.f]||0)>0&&G.p.mat>=ec.c) ev++;
    }
  }
  document.getElementById('ea').textContent = ev;
}
function rw(){
  wsS();
  var c = document.getElementById('wc');
  if(WS.t==='q') rqt(c);
  else if(WS.t==='c') rct(c);
  else ret(c);
  M();
}

function rqt(c){
  var chs = ['全部','I 函数与极限','II 导数与微分','III 微分中值定理','IV 不定积分','V 定积分及应用'];
  var h = '<div class="tabs">';
  for(var i=0;i<chs.length;i++){
    h += '<button class="tab '+(WS.ch===i?'active':'')+'" onclick="WS.ch='+i+';rw()">'+chs[i]+'</button>';
  }
  h += '</div><div id="qa" style="margin-top:12px"><button class="btn btn-primary btn-block" onclick="gq()">随机出题</button></div>';
  c.innerHTML = h;
  if(WS.q) rdq();
}
function gq(){
  if(!D||!D.qq){ts('题目数据未加载');return;}
  var p = D.qq;
  if(WS.ch>0) p = p.filter(function(q){return q.c===WS.ch;});
  if(!p.length){ts('暂无题目');return;}
  WS.q = p[RI(0,p.length-1)];
  WS.an = false;
  rdq();
  M();
}
function rdq(){
  var q = WS.q;
  var a = document.getElementById('qa');
  if(!a||!q) return;
  var dl = {1:'简单',2:'中等',3:'困难'};
  var h = '<div style="background:var(--surface);border-radius:12px;padding:16px;border:1px solid var(--border)">';
  h += '<div style="font-size:12px;color:var(--text2);margin-bottom:8px">'+dl[q.d]+' · 第'+q.c+'章</div>';
  h += '<div style="font-size:15px;margin-bottom:16px">\\('+q.q+'\\)</div>';
  for(var i=0;i<4;i++){
    var cls = WS.an ? (i===q.k?'correct':'wrong') : '';
    h += '<button class="option-btn '+cls+'" onclick="aq('+i+')" '+(WS.an?'disabled':'')+'>'+(String.fromCharCode(65+i))+'. \\('+q.o[i]+'\\)</button>';
  }
  if(WS.an){
    h += '<div style="margin-top:12px;padding:10px;background:var(--surface2);border-radius:8px;font-size:12px;color:var(--text2)">'+(q.e||'')+'</div>';
    h += '<button class="btn btn-primary btn-block" onclick="gq()" style="margin-top:8px">下一题</button>';
  }
  h += '</div>';
  a.innerHTML = h;
}
function aq(i){
  if(WS.an) return;
  WS.an = true;
  if(i===WS.q.k){
    var rw = WS.q.d===3?3:WS.q.d===2?2:1;
    G.p.mat += rw;
    ts('正确！+'+rw+'材料');
    sv();
  }else{ts('错误');}
  rdq(); wsS(); M();
}

// cards tab
function mkCardHTML(cd,n){
  var inD = (G.dk||[]).indexOf(cd.id) >= 0;
  return '<div class="card '+rc(cd.r||1)+'" style="flex:0 0 calc(50% - 12px);padding:8px;cursor:pointer;'+(inD?'border-color:var(--gold);':'')+'" onclick="tdk(\''+cd.id+'\')">'+
    '<div class="rarity-badge '+rc(cd.r||1)+'">'+rn(cd.r||1)+'</div>'+
    '<div class="card-name" style="font-size:11px">'+cd.n+'</div>'+
    '<div class="card-body" style="font-size:13px;min-height:30px">'+fmt(cd)+'</div>'+
    '<div style="font-size:10px;color:var(--text2);text-align:center">x'+n+' '+(inD?'[卡组]':'')+'</div></div>';
}
function rct(c){
  if(!D){c.innerHTML='<p style="text-align:center;color:var(--text2);padding:24px">数据加载中...</p>';return;}
  var o = [];
  for(var k in G.o){if(G.o.hasOwnProperty(k)&&G.o[k]>0) o.push([k,G.o[k]]);}
  if(!o.length){
    c.innerHTML = '<p style="text-align:center;color:var(--text2);padding:24px">还没有卡牌<br><button class="btn btn-primary btn-sm" onclick="seedStarter()" style="margin-top:12px">领取初始卡牌</button></p>';
    return;
  }
  var h = '<p style="font-size:12px;color:var(--text2);margin:8px 0">拥有卡牌（点击加入/移出卡组）：</p><div class="card-list">';
  for(var i=0;i<o.length;i++){
    var cd = bi(o[i][0]);
    if(cd) h += mkCardHTML(cd,o[i][1]);
  }
  h += '</div><div class="section-title" style="margin-top:16px">当前卡组（最多12张）</div>';
  if(!G.dk||!G.dk.length) h += '<p style="font-size:12px;color:var(--text2);text-align:center;padding:8px">未组卡组</p>';
  else {
    h += '<div class="card-list">';
    for(var i=0;i<G.dk.length;i++){
      var cd = bi(G.dk[i]);
      if(cd) h += mkCardHTML(cd,1);
    }
    h += '</div>';
  }
  h += '<button class="btn btn-secondary btn-block btn-sm" onclick="adk()" style="margin-top:8px">自动组卡组</button>';
  c.innerHTML = h;
}
function tdk(id){
  if(!G.o[id]) return;
  if(!G.dk) G.dk = [];
  var idx = G.dk.indexOf(id);
  if(idx>=0) G.dk.splice(idx,1);
  else{if(G.dk.length>=12){ts('卡组最多12张');return;}G.dk.push(id);}
  sv(); rw();
}
function adk(){
  G.dk = [];
  var o = [];
  for(var k in G.o){if(G.o.hasOwnProperty(k)&&G.o[k]>0) o.push(k);}
  var fv=o.filter(function(id){var c=bi(id);return c&&c.y==='func_value';}).slice(0,3);
  var pv=o.filter(function(id){var c=bi(id);return c&&c.y==='pure_value';}).slice(0,2);
  var ar=o.filter(function(id){var c=bi(id);return c&&c.y==='arithmetic';}).slice(0,2);
  var cc=o.filter(function(id){var c=bi(id);return c&&c.y==='calculus';}).slice(0,2);
  var fp=o.filter(function(id){var c=bi(id);return c&&c.y==='func_pair';}).slice(0,3);
  G.dk = fv.concat(pv).concat(ar).concat(cc).concat(fp);
  sv(); rw(); ts('已自动组建卡组');
}

// evolve
function ret(c){
  if(!D){c.innerHTML='<p style="text-align:center;color:var(--text2);padding:24px">数据加载中...</p>';return;}
  var h = '<p style="font-size:12px;color:var(--text2);margin-bottom:8px">消耗材料进化（白→蓝3材料，蓝→金5材料）</p>';
  var any = false;
  for(var i=0;i<D.ev.length;i++){
    var ec = D.ev[i];
    if(!(G.o[ec.f]>0)) continue;
    any = true;
    var fc = bi(ec.f), tc = bi(ec.t);
    if(!fc||!tc) continue;
    var can = G.p.mat >= ec.c;
    h += '<div class="card '+rc(fc.r||1)+'" style="margin:6px 0"><div style="display:flex;align-items:center;justify-content:space-between">';
    h += '<div style="flex:1;text-align:center"><div style="font-size:10px;color:var(--text2)">'+rn(fc.r||1)+'</div><div style="font-size:13px">'+fmt(fc)+'</div><div style="font-size:10px">'+fc.n+'</div></div>';
    h += '<div style="font-size:20px;padding:0 8px">&gt;</div>';
    h += '<div style="flex:1;text-align:center"><div style="font-size:10px;color:var(--text2)">'+rn(tc.r||1)+'</div><div style="font-size:13px">'+fmt(tc)+'</div><div style="font-size:10px">'+tc.n+'</div></div>';
    h += '</div><button class="btn '+(can?'btn-primary':'btn-secondary')+' btn-block btn-sm" style="margin-top:8px" '+(can?'':'disabled')+' onclick="ev(\''+ec.f+'\',\''+ec.t+'\','+ec.c+')">进化 ('+ec.c+'材料) x'+G.o[ec.f]+'</button></div>';
  }
  if(!any) h += '<p style="text-align:center;color:var(--text2);padding:24px">暂无可进化的卡牌</p>';
  c.innerHTML = h;
}
function ev(fid,tid,cost){
  if(G.p.mat<cost||!G.o[fid]) return;
  G.p.mat -= cost; G.o[fid]--;
  if(G.o[fid]<=0) delete G.o[fid];
  G.o[tid] = (G.o[tid]||0)+1;
  ts('进化成功！'); sv(); rw();
}
function seedStarter(){
  if(!D){ts('数据未就绪');return;}
  G.p.mat = 10;
  var give = [];
  if(D.fvc[0]) give.push(D.fvc[0].id);
  if(D.fvc[1]) give.push(D.fvc[1].id);
  if(D.fvc[2]) give.push(D.fvc[2].id);
  if(D.pvc[0]) give.push(D.pvc[0].id);
  if(D.pvc[1]) give.push(D.pvc[1].id);
  if(D.ac[0]) give.push(D.ac[0].id);
  if(D.ac[1]) give.push(D.ac[1].id);
  if(D.cc[0]) give.push(D.cc[0].id);
  if(D.fpc[0]) give.push(D.fpc[0].id);
  if(D.fpc[1]) give.push(D.fpc[1].id);
  for(var i=0;i<give.length;i++){G.o[give[i]]=(G.o[give[i]]||0)+1;}
  G.dk = give.slice(0,12);
  sv(); rw(); ts('已领取初始卡牌！');
}

// BATTLE
function sb(){
  if(!D){ts('数据加载中');return;}
  if(!G.dk||G.dk.length<4){ts('卡组需要至少4张卡，先去工坊领取！');return;}
  var po=[],pv=[];
  for(var i=0;i<G.dk.length;i++){
    var c = bi(G.dk[i]);
    if(!c) continue;
    if(c.y==='arithmetic'||c.y==='calculus'||c.y==='func_pair') po.push(G.dk[i]);
    else if(c.y==='func_value'||c.y==='pure_value') pv.push(G.dk[i]);
  }
  if(po.length<2||pv.length<2){ts('需要至少2张操作卡和2张数值卡');return;}
  var ao = [];
  for(var i=0;i<D.ac.length&&ao.length<2;i++) ao.push(D.ac[i].id);
  for(var i=0;i<D.cc.length&&ao.length<3;i++) ao.push(D.cc[i].id);
  for(var i=0;i<D.fpc.length&&ao.length<5;i++) ao.push(D.fpc[i].id);
  var av = [];
  for(var i=0;i<D.fvc.length&&av.length<3;i++) av.push(D.fvc[i].id);
  for(var i=0;i<D.pvc.length&&av.length<4;i++) av.push(D.pvc[i].id);
  BT = {
    r:1,mr:6,ps:0,es:0,
    po:sh(po.slice(0,4)),pv:sh(pv.slice(0,3)),
    eo:sh(ao.slice(0,4)),ev:sh(av.slice(0,3)),
    hp:'pt',so:null,st:null,cq:null,an:false,uo:[],hy:[]
  };
  sp('battle'); rb(); M();
}
function valTag(cd){
  if(cd.v!==undefined) return '<div style="font-size:12px;color:var(--gold)">值: '+cd.v+'</div>';
  return '';
}
function rb(){
  if(!BT) return;
  var c = document.getElementById('bc');
  document.getElementById('ps').textContent = BT.ps;
  document.getElementById('es').textContent = BT.es;
  document.getElementById('br').textContent = BT.r+'/'+BT.mr;
  var h = '';
  h += '<div style="background:var(--surface);border-radius:12px;padding:12px;margin-bottom:12px;border:1px solid var(--border)"><div style="font-size:12px;color:var(--text2);margin-bottom:4px">对手场上</div><div class="card-list">';
  for(var i=0;i<BT.ev.length;i++){
    var cd = bi(BT.ev[i]); if(!cd) continue;
    var isTgt = BT.st===BT.ev[i];
    var click = BT.hp==='pt'?'onclick="stt(\''+BT.ev[i]+'\')"':'';
    h += '<div class="card '+rc(cd.r||1)+' '+(isTgt?'pulse':'')+'" style="flex:0 0 calc(33% - 12px);padding:8px;text-align:center;cursor:'+(BT.hp==='pt'?'pointer':'default')+';min-width:80px" '+click+'>';
    h += '<div style="font-size:10px;color:var(--text2)">'+cd.n+'</div>';
    h += '<div style="font-size:14px;font-weight:bold;margin:4px 0">'+fmt(cd)+'</div>'+valTag(cd)+'</div>';
  }
  h += '</div></div>';
  h += '<div style="background:var(--surface);border-radius:12px;padding:12px;margin-bottom:12px;border:1px solid var(--border)"><div style="font-size:12px;color:var(--text2);margin-bottom:4px">你的场上</div><div class="card-list">';
  for(var i=0;i<BT.pv.length;i++){
    var cd = bi(BT.pv[i]); if(!cd) continue;
    h += '<div class="card common" style="flex:0 0 calc(33% - 12px);padding:8px;text-align:center;min-width:80px">';
    h += '<div style="font-size:10px;color:var(--text2)">'+cd.n+'</div>';
    h += '<div style="font-size:14px;font-weight:bold;margin:4px 0">'+fmt(cd)+'</div>'+valTag(cd)+'</div>';
  }
  h += '</div></div>';
  if(BT.hp==='pt'){
    h += '<div style="background:var(--surface);border-radius:12px;padding:12px;margin-bottom:12px;border:1px solid var(--gold)"><div style="font-size:12px;color:var(--gold);margin-bottom:4px">你的操作卡</div><div class="hand-area">';
    for(var i=0;i<BT.po.length;i++){
      if(BT.uo.indexOf(BT.po[i])>=0) continue;
      var cd = bi(BT.po[i]); if(!cd) continue;
      h += '<div class="mini-card '+(BT.so===BT.po[i]?'selected':'')+'" onclick="sop(\''+BT.po[i]+'\')">';
      h += '<div style="font-size:10px;color:var(--text2)">'+cd.n+'</div>';
      h += '<div style="font-size:16px;font-weight:bold">'+fmt(cd)+'</div>';
      h += '<div style="font-size:9px;color:var(--text2)">'+(cd.y==='arithmetic'?'四则':cd.y==='calculus'?'微积分':'函数')+'</div></div>';
    }
    h += '</div>'+(BT.so&&BT.st?'<button class="btn btn-primary btn-block animate-in" onclick="ca()">确认出牌</button>':'<p style="font-size:11px;color:var(--text2);text-align:center">先选操作卡，再选目标卡</p>')+'</div>';
  }
  if(BT.hp==='pa'&&BT.cq){
    var q = BT.cq;
    h += '<div style="background:var(--surface);border-radius:12px;padding:16px;border:2px solid var(--gold)" class="animate-in"><div style="font-size:14px;font-weight:bold;margin-bottom:12px">请计算：</div><div style="font-size:15px;margin-bottom:16px">\\('+q.q+'\\)</div>';
    for(var i=0;i<4;i++){
      h += '<button class="option-btn '+(BT.an?(i===q.k?'correct':'wrong'):'')+'" onclick="ab('+i+')" '+(BT.an?'disabled':'')+'>'+String.fromCharCode(65+i)+'. \\('+q.o[i]+'\\)</button>';
    }
    if(BT.an){
      h += '<div style="margin-top:12px;padding:10px;background:var(--surface2);border-radius:8px;font-size:12px;color:var(--text2)">'+(q.e||'')+'</div>';
      h += '<button class="btn btn-primary btn-block" onclick="ap()" style="margin-top:8px">继续</button>';
    }
    h += '</div>';
  }
  if(BT.hp==='et') h += '<div style="text-align:center;padding:24px" class="animate-in"><div style="font-size:32px;margin-bottom:8px">对手思考中...</div><button class="btn btn-primary" onclick="ee()" style="margin-top:12px">查看对手出牌</button></div>';
  if(BT.hp==='re'){
    var pw=BT.ps>BT.es, tie=BT.ps===BT.es;
    h += '<div class="result-screen animate-in"><div class="result-icon">'+(pw?'WIN':tie?'DRAW':'LOSE')+'</div><div class="result-score">'+(pw?'你赢了！':tie?'平局！':'对手赢了')+'</div>';
    h += '<div style="font-size:14px;color:var(--text2)">你: '+BT.ps+' vs 对手: '+BT.es+'</div>';
    h += '<div style="margin-top:16px;font-size:12px;color:var(--text2)">';
    for(var i=0;i<BT.hy.length;i++) h += '<p>回合'+(i+1)+': '+BT.hy[i]+'</p>';
    h += '</div><button class="btn btn-primary btn-block" onclick="sb()" style="margin-top:16px">再来一局</button><button class="btn btn-secondary btn-block" onclick="sp(\'home\')">返回首页</button></div>';
  }
  c.innerHTML = h;
}
function sop(id){if(BT.hp!=='pt')return;BT.so=id;rb();}
function stt(id){if(BT.hp!=='pt')return;BT.st=id;rb();}
function ca(){
  if(!BT.so||!BT.st) return;
  var op=bi(BT.so), tg=bi(BT.st);
  if(!op||!tg) return;
  var comp=false;
  if(op.y==='arithmetic'&&tg.y==='pure_value') comp=true;
  if(op.y==='calculus'&&tg.y==='func_value') comp=true;
  if(op.y==='func_pair'&&tg.y==='func_value') comp=true;
  if(!comp){ts('操作卡与目标卡类型不匹配！');return;}
  var q=gb(op,tg);
  if(!q){ts('无法生成题目');return;}
  BT.cq=q; BT.an=false; BT.hp='pa'; BT.uo.push(BT.so);
  rb(); M();
}
function gb(op,tg){
  var qs='',nv=0,ov=tg.v||0;
  if(op.y==='arithmetic'){
    var sm=op.p==='+'?'+':op.p==='-'?'-':op.p==='×'?'\\times':'\\div';
    qs=ov+' '+sm+' '+op.o+' = ?';
    if(op.p==='+')nv=ov+op.o;
    else if(op.p==='-')nv=ov-op.o;
    else if(op.p==='×')nv=ov*op.o;
    else nv=ov/op.o;
    nv=+nv.toFixed(2);
  }else if(op.y==='calculus'&&op.p==='d/dx'){
    var r=cdv(tg.x||'',tg); if(!r)return null;
    qs=r.q; nv=r.v;
  }else if(op.y==='calculus'&&op.p==='∫'){
    var r=cit(tg.x||'',tg,op.l,op.u); if(!r)return null;
    qs=r.q; nv=r.v;
  }else if(op.y==='func_pair'){
    var r=cfp(op,tg); if(!r)return null;
    qs=r.q; nv=r.v;
  }
  if(!qs)return null;
  var op2=go(nv);
  return{q:qs,k:op2.k,o:op2.o,ov:ov,ne:nv,e:'旧: '+ov+' → 新: '+nv+'，差: '+Math.abs(+((nv-ov)).toFixed(2))};
}
function cdv(x,tg){
  var m={
    'x^2':{q:'\\frac{d}{dx}(x^2)|_{x=2}=?',v:4},
    'x^3':{q:'\\frac{d}{dx}(x^3)|_{x=1}=?',v:3},
    'sin x':{q:'\\frac{d}{dx}(\\sin x)|_{x=0}=?',v:1},
    'cos x':{q:'\\frac{d}{dx}(\\cos x)|_{x=0}=?',v:0},
    'e^x':{q:'\\frac{d}{dx}(e^x)|_{x=0}=?',v:1},
    'ln x':{q:'\\frac{d}{dx}(\\ln x)|_{x=1}=?',v:1},
    'tan x':{q:'\\frac{d}{dx}(\\tan x)|_{x=0}=?',v:1},
    'sqrt{x}':{q:'\\frac{d}{dx}(\\sqrt{x})|_{x=4}=?',v:0.25},
    '1/x':{q:'\\frac{d}{dx}(\\frac{1}{x})|_{x=1}=?',v:-1}
  };
  for(var k in m){
    if(m.hasOwnProperty(k)&&((x||'').indexOf(k)>=0||(tg.n||'').indexOf(k)>=0)) return m[k];
  }
  return{q:'\\frac{d}{dx}('+x+')|_{x=1}=?',v:2};
}
function cit(x,tg,lo,hi){
  var m={
    'x':function(a,b){return (b*b-a*a)/2;},
    'x^2':function(a,b){return (b*b*b-a*a*a)/3;},
    'sin x':function(a,b){return -Math.cos(b)+Math.cos(a);},
    'cos x':function(a,b){return Math.sin(b)-Math.sin(a);},
    'e^x':function(a,b){return Math.exp(b)-Math.exp(a);},
    '1/x':function(a,b){return Math.log(b)-Math.log(a);}
  };
  for(var k in m){
    if(m.hasOwnProperty(k)&&((x||'').indexOf(k)>=0||(tg.n||'').indexOf(k)>=0)){
      return{q:'\\int_{'+lo+'}^{'+hi+'} '+k+' \\, dx = ?',v:+m[k](lo,hi).toFixed(2)};
    }
  }
  return{q:'\\int_{'+lo+'}^{'+hi+'} x \\, dx = ?',v:+(((hi*hi-lo*lo)/2)).toFixed(2)};
}
function cfp(op,tg){
  var fn=op.f||'',rl=op.rl||'A',ov=tg.v||1,qs='',nv;
  if(rl==='B'){
    if(fn==='\\ln'){nv=Math.log(ov);qs='\\ln('+ov+')=?';}
    else if(fn==='\\arcsin'){nv=Math.asin(Math.min(1,Math.max(-1,ov)));qs='\\arcsin('+ov+')=?';}
    else if(fn==='\\arccos'){nv=Math.acos(Math.min(1,Math.max(-1,ov)));qs='\\arccos('+ov+')=?';}
    else if(fn==='\\arctan'){nv=Math.atan(ov);qs='\\arctan('+ov+')=?';}
    else if(fn==='\\sqrt'){nv=Math.sqrt(Math.abs(ov));qs='\\sqrt{'+ov+'}=?';}
    else if(fn==='\\frac{1}{x}'){nv=ov!==0?1/ov:0;qs='\\frac{1}{'+ov+'}=?';}
    else if(fn==='\\sec^2'){nv=1/Math.pow(Math.cos(ov),2);qs='\\sec^2('+ov+')=?';}
    else if(fn==='\\csc^2'){nv=1/Math.pow(Math.sin(ov),2);qs='\\csc^2('+ov+')=?';}
    else{nv=ov;qs=fn+'('+ov+')=?';}
  }else{
    if(fn==='e^x'){nv=Math.exp(ov);qs='e^{'+ov+'}=?';}
    else if(fn==='\\sin'){nv=Math.sin(ov);qs='\\sin('+ov+')=?';}
    else if(fn==='\\cos'){nv=Math.cos(ov);qs='\\cos('+ov+')=?';}
    else if(fn==='\\tan'){nv=Math.tan(ov);qs='\\tan('+ov+')=?';}
    else if(fn==='x^2'){nv=ov*ov;qs='('+ov+')^2=?';}
    else if(fn==='\\frac{1}{x}'){nv=ov!==0?1/ov:0;qs='\\frac{1}{'+ov+'}=?';}
    else if(fn==='\\sec^2'){nv=1/Math.pow(Math.cos(ov),2);qs='\\sec^2('+ov+')=?';}
    else if(fn==='\\csc^2'){nv=1/Math.pow(Math.sin(ov),2);qs='\\csc^2('+ov+')=?';}
    else{nv=ov;qs=fn+'('+ov+')=?';}
  }
  nv=+nv.toFixed(2); return{q:qs,v:nv};
}
function go(c){
  var o2=[String(c)]; var s={}; s[String(c)]=true;
  var st=[
    function(){return +((c+(Math.random()*2+0.5))).toFixed(2);},
    function(){return +((c-(Math.random()*2+0.5))).toFixed(2);},
    function(){return +((c*(0.5+Math.random()))).toFixed(2);},
    function(){return c===0?1:+((-c).toFixed(2));},
    function(){return +((c+c*0.5)).toFixed(2);}
  ];
  var at=0;
  while(o2.length<4&&at<20){
    var v=st[RI(0,st.length-1)]();
    if(!s[String(v)]&&isFinite(v)){s[String(v)]=true;o2.push(String(v));}
    at++;
  }
  while(o2.length<4){var v=c+o2.length;if(!s[String(v)]){s[String(v)]=true;o2.push(String(v));}}
  var sf=sh(o2); var ci=sf.indexOf(String(c));
  return{o:sf,k:ci>=0?ci:0};
}
function ab(i){
  if(!BT||!BT.cq||BT.an)return; BT.an=true;
  var q=BT.cq;
  if(i===q.k){
    var gn=Math.abs(+((q.ne-q.ov)).toFixed(2));
    BT.ps+=gn; ts('正确！+'+gn+'分'); BT.hy.push('+'+gn+'分');
  }else{ts('错误，未得分');BT.hy.push('未得分');}
  rb();M();
}
function ap(){BT.so=null;BT.st=null;BT.cq=null;BT.an=false;BT.hp='et';rb();}
function ee(){
  var avl=[];
  for(var i=0;i<BT.eo.length;i++){if(BT.uo.indexOf(BT.eo[i])<0)avl.push(BT.eo[i]);}
  if(!avl.length||!BT.pv.length){eb();return;}
  var oi=avl[RI(0,avl.length-1)],op=bi(oi);
  var cps;
  if(op&&op.y==='arithmetic') cps=BT.pv.filter(function(id){var c=bi(id);return c&&c.y==='pure_value';});
  else cps=BT.pv.filter(function(id){var c=bi(id);return c&&c.y==='func_value';});
  if(!cps.length) cps=BT.pv.slice();
  var ti=cps[RI(0,cps.length-1)],tg=bi(ti);
  if(Math.random()<0.7&&op&&tg){
    var q=gb(op,tg);
    if(q){var gn=Math.abs(+((q.ne-q.ov)).toFixed(2));BT.es+=gn;BT.hy.push('[对手] +'+gn+'分');}
  }else{BT.hy.push('[对手] 计算错误');}
  BT.uo.push(oi); BT.r++;
  if(BT.r>BT.mr) eb();
  else{BT.hp='pt';BT.so=null;BT.st=null;}
  rb();M();
}
function eb(){BT.hp='re';rb();}
console.log('v2 loaded - math fixed');