const questions=[
{type:"1",q:"∫ cos(x)/(3+sin(x)) dx",domain:"x ∈ R",a:["ln(3+sin(x))"],h:["令 u=3+sin(x)","du=cos(x) dx"],s:"∫ du/u = ln(u)+C = ln(3+sin(x))+C"},
{type:"1",q:"∫ x·e^(x²) dx",domain:"x ∈ R",a:["e^(x^2)/2","0.5*e^(x^2)"],h:["令 u=x²","du=2x dx"],s:"(1/2)∫e^u du = e^(x²)/2+C"},
{type:"2",q:"∫ dx/√(25−x²)",domain:"−5 < x < 5",a:["arcsin(x/5)","asin(x/5)"],h:["令 x=5sin(t)","取 −π/2<t<π/2，dx=5cos(t)dt"],s:"根式为 5cos(t)，积分化为 ∫dt=t+C=arcsin(x/5)+C"},
{type:"2",q:"∫ dx/(1+√x)",domain:"x>0",a:["2*sqrt(x)-2*ln(1+sqrt(x))","2*(sqrt(x)-ln(1+sqrt(x)))"],h:["令 x=t²，t>0","2t/(1+t)=2−2/(1+t)"],s:"2t−2ln(1+t)+C=2√x−2ln(1+√x)+C"},
{type:"3",q:"∫ x·e^x dx",domain:"x ∈ R",a:["(x-1)*e^x","x*e^x-e^x","e^x*(x-1)"],h:["取 u=x，dv=e^x dx","du=dx，v=e^x"],s:"xe^x−∫e^x dx=(x−1)e^x+C"},
{type:"3",q:"∫ ln(x) dx",domain:"x>0",a:["x*ln(x)-x","x*(ln(x)-1)"],h:["取 u=ln(x)，dv=dx","du=dx/x，v=x"],s:"xln(x)−∫dx=xln(x)−x+C"},
{"type":"1","q":"∫ 2x/(1+x²) dx","domain":"x ∈ R","a":["ln(1+x^2)"],"h":["u=1+x²","du=2x dx"],"s":"∫du/u=ln(1+x²)+C"},
{"type":"1","q":"∫ 3x²·cos(x³) dx","domain":"x ∈ R","a":["sin(x^3)"],"h":["u=x³","du=3x² dx"],"s":"∫cos(u)du=sin(x³)+C"},
{"type":"1","q":"∫ sin(x)·cos²(x) dx","domain":"x ∈ R","a":["-cos(x)^3/3","-1/3*cos(x)^3"],"h":["u=cos(x)","du=−sin(x)dx"],"s":"−∫u²du=−cos³(x)/3+C"},
{"type":"1","q":"∫ e^x/(1+e^(2x)) dx","domain":"x ∈ R","a":["arctan(e^x)","atan(e^x)"],"h":["u=e^x","du=e^x dx"],"s":"∫du/(1+u²)=arctan(e^x)+C"},
{"type":"1","q":"∫ 1/(x·ln(x)) dx","domain":"x>0, x≠1","a":["ln(abs(ln(x)))","ln(|ln(x)|)"],"h":["u=ln(x)","du=dx/x"],"s":"∫du/u=ln|ln(x)|+C"},
{"type":"1","q":"∫ x·√(x²+4) dx","domain":"x ∈ R","a":["(x^2+4)^(3/2)/3","(x^2+4)^1.5/3"],"h":["u=x²+4","du=2x dx"],"s":"½∫√u du=(x²+4)^(3/2)/3+C"},
{"type":"1","q":"∫ cos(x)/(1+sin²(x)) dx","domain":"x ∈ R","a":["arctan(sin(x))","atan(sin(x))"],"h":["u=sin(x)","du=cos(x)dx"],"s":"∫du/(1+u²)=arctan(sin(x))+C"},
{"type":"1","q":"∫ x³·e^(x²) dx","domain":"x ∈ R","a":["(x^2-1)*e^(x^2)/2","e^(x^2)*(x^2-1)/2"],"h":["u=x²，x³dx=u du/2","对 ∫u e^u du 使用分部积分"],"s":"½∫u e^u du=½(u−1)e^u+C=(x²−1)e^(x²)/2+C"},
{"type":"2","q":"∫ 1/(1+x²)^(3/2) dx","domain":"x ∈ R","a":["x/sqrt(1+x^2)"],"h":["x=tan(t)，|t|<π/2","积分化为 ∫cos(t)dt"],"s":"sin(t)+C=x/√(1+x²)+C"},
{"type":"2","q":"∫ √(9−x²) dx","domain":"|x|<3","a":["(x*sqrt(9-x^2)+9*arcsin(x/3))/2","x*sqrt(9-x^2)/2+9*arcsin(x/3)/2"],"h":["x=3sin(t)，|t|<π/2","9∫cos²(t)dt=9/2∫(1+cos(2t))dt"],"s":"9t/2+9sin(2t)/4+C=(9arcsin(x/3)+x√(9−x²))/2+C"},
{"type":"2","q":"∫ 1/√(x²+4) dx","domain":"x ∈ R","a":["ln(x+sqrt(x^2+4))"],"h":["x=2tan(t)，|t|<π/2","积分化为 ∫sec(t)dt"],"s":"ln(sec(t)+tan(t))+C=ln(x+√(x²+4))+C（常数已吸收）"},
{"type":"2","q":"∫ 1/√(x²−4) dx","domain":"x>2","a":["ln(x+sqrt(x^2-4))"],"h":["x=2sec(t)，0<t<π/2","积分化为 ∫sec(t)dt"],"s":"ln(sec(t)+tan(t))+C=ln(x+√(x²−4))+C"},
{"type":"2","q":"∫ 1/(√x·(1+√x)) dx","domain":"x>0","a":["2*ln(1+sqrt(x))"],"h":["x=t²，t>0","dx=2t dt"],"s":"2∫dt/(1+t)=2ln(1+√x)+C"},
{"type":"2","q":"∫ 1/(1+∛x) dx","domain":"x>0","a":["3*x^(2/3)/2-3*x^(1/3)+3*ln(1+x^(1/3))","3/2*x^(2/3)-3*x^(1/3)+3*ln(1+x^(1/3))"],"h":["x=t³，t>0","t²/(1+t)=t−1+1/(1+t)"],"s":"3∫(t−1+1/(1+t))dt=3t²/2−3t+3ln(1+t)+C"},
{"type":"2","q":"∫ 1/(2+cos(x)) dx","domain":"−π<x<π","a":["2/sqrt(3)*arctan(tan(x/2)/sqrt(3))","2*arctan(tan(x/2)/sqrt(3))/sqrt(3)"],"h":["t=tan(x/2)","cos(x)=(1−t²)/(1+t²)，dx=2dt/(1+t²)"],"s":"2∫dt/(3+t²)=2arctan(t/√3)/√3+C"},
{"type":"2","q":"∫ x²/√(4−x²) dx","domain":"|x|<2","a":["2*arcsin(x/2)-x*sqrt(4-x^2)/2"],"h":["x=2sin(t)，|t|<π/2","4∫sin²(t)dt=2∫(1−cos(2t))dt"],"s":"2t−sin(2t)+C=2arcsin(x/2)−x√(4−x²)/2+C"},
{"type":"3","q":"∫ x·sin(x) dx","domain":"x ∈ R","a":["-x*cos(x)+sin(x)","sin(x)-x*cos(x)"],"h":["u=x，dv=sin(x)dx","v=−cos(x)"],"s":"−xcos(x)+∫cos(x)dx=−xcos(x)+sin(x)+C"},
{"type":"3","q":"∫ x·cos(x) dx","domain":"x ∈ R","a":["x*sin(x)+cos(x)"],"h":["u=x，dv=cos(x)dx","v=sin(x)"],"s":"xsin(x)−∫sin(x)dx=xsin(x)+cos(x)+C"},
{"type":"3","q":"∫ x²·e^x dx","domain":"x ∈ R","a":["e^x*(x^2-2*x+2)","(x^2-2*x+2)*e^x"],"h":["u=x²，dv=e^x dx","剩余 ∫2xe^x dx 再分部"],"s":"x²e^x−2(x−1)e^x=e^x(x²−2x+2)+C"},
{"type":"3","q":"∫ x·ln(x) dx","domain":"x>0","a":["x^2*ln(x)/2-x^2/4","x^2*(2*ln(x)-1)/4"],"h":["u=ln(x)，dv=x dx","v=x²/2，du=dx/x"],"s":"x²ln(x)/2−∫x/2 dx=x²ln(x)/2−x²/4+C"},
{"type":"3","q":"∫ arctan(x) dx","domain":"x ∈ R","a":["x*arctan(x)-ln(1+x^2)/2"],"h":["u=arctan(x)，dv=dx","du=dx/(1+x²)，v=x"],"s":"xarctan(x)−∫x/(1+x²)dx=xarctan(x)−ln(1+x²)/2+C"},
{"type":"3","q":"∫ x·arctan(x) dx","domain":"x ∈ R","a":["(x^2+1)*arctan(x)/2-x/2","((x^2+1)*arctan(x)-x)/2"],"h":["u=arctan(x)，dv=x dx","x²/(1+x²)=1−1/(1+x²)"],"s":"x²arctan(x)/2−(x−arctan(x))/2+C"},
{"type":"3","q":"∫ e^x·sin(x) dx","domain":"x ∈ R","a":["e^x*(sin(x)-cos(x))/2","(sin(x)-cos(x))*e^x/2"],"h":["u=sin(x)，dv=e^x dx","再分部一次，原积分重新出现"],"s":"I=e^x sin(x)−e^x cos(x)−I，因此 I=e^x(sin(x)−cos(x))/2+C"},
{"type":"3","q":"∫ ln²(x) dx","domain":"x>0","a":["x*(ln(x)^2-2*ln(x)+2)","x*ln(x)^2-2*x*ln(x)+2*x"],"h":["u=ln²(x)，dv=dx","剩余 2∫ln(x)dx"],"s":"xln²(x)−2(xln(x)−x)+C"},
{
    "type": "1",
    "q": "∫ x/√(1+x²) dx",
    "domain": "x ∈ R",
    "a": [
      "sqrt(1+x^2)",
      "sqrt(x^2+1)",
      "(1+x^2)^(1/2)"
    ],
    "h": [
      "令 u=1+x²",
      "du=2x dx"
    ],
    "s": "½∫u^(−1/2)du=√u+C=√(1+x²)+C。",
    "source": {
      "kind": "original",
      "book": "OpenStax Calculus Volume 1",
      "section": "5.5",
      "exercise": 265,
      "url": "https://openstax.org/books/calculus-volume-1/pages/5-5-substitution"
    }
  },
  {
    "type": "1",
    "q": "∫ x³/√(1+x²) dx",
    "domain": "x ∈ R",
    "a": [
      "(1+x^2)^(3/2)/3-sqrt(1+x^2)",
      "(x^2-2)*sqrt(1+x^2)/3"
    ],
    "h": [
      "仍令 u=1+x²，但 x²=u−1",
      "x³dx=(u−1)du/2"
    ],
    "s": "½∫(u^(1/2)−u^(−1/2))du=u^(3/2)/3−√u+C；回代得到 (x²−2)√(1+x²)/3+C。",
    "source": {
      "kind": "variant",
      "book": "OpenStax Calculus Volume 1",
      "section": "5.5",
      "exercise": 265,
      "url": "https://openstax.org/books/calculus-volume-1/pages/5-5-substitution"
    }
  },
  {
    "type": "1",
    "q": "∫ x²/(x³−3)² dx",
    "domain": "x³≠3",
    "a": [
      "-1/(3*(x^3-3))",
      "-1/3/(x^3-3)",
      "1/(9-3*x^3)"
    ],
    "h": [
      "令 u=x³−3",
      "du=3x²dx"
    ],
    "s": "⅓∫u^(−2)du=−1/(3u)+C=−1/[3(x³−3)]+C。常数在各连通区间可不同。",
    "source": {
      "kind": "original",
      "book": "OpenStax Calculus Volume 1",
      "section": "5.5",
      "exercise": 281,
      "url": "https://openstax.org/books/calculus-volume-1/pages/5-5-substitution"
    }
  },
  {
    "type": "1",
    "q": "∫ x²/(x³−3) dx",
    "domain": "x³≠3",
    "a": [
      "ln(abs(x^3-3))/3",
      "1/3*ln(abs(x^3-3))",
      "ln(|x^3-3|)/3"
    ],
    "h": [
      "令 u=x³−3",
      "分母幂次变为 1，应用对数积分公式"
    ],
    "s": "⅓∫du/u=⅓ln|u|+C=⅓ln|x³−3|+C。注意不能遗漏绝对值。",
    "source": {
      "kind": "variant",
      "book": "OpenStax Calculus Volume 1",
      "section": "5.5",
      "exercise": 281,
      "url": "https://openstax.org/books/calculus-volume-1/pages/5-5-substitution"
    }
  },
  {
    "type": "2",
    "q": "∫ dx/(x²√(1−x²))",
    "domain": "0<|x|<1",
    "a": [
      "-sqrt(1-x^2)/x",
      "-(sqrt(1-x^2)/x)"
    ],
    "h": [
      "令 x=sin(t)，−π/2<t<π/2，t≠0",
      "dx=cos(t)dt，根式为 cos(t)"
    ],
    "s": "积分化为 ∫csc²(t)dt=−cot(t)+C=−√(1−x²)/x+C；在正负两个区间分别成立。",
    "source": {
      "kind": "original",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.3",
      "exercise": 139,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution"
    }
  },
  {
    "type": "2",
    "q": "∫ dx/((x−1)²√(4−(x−1)²))",
    "domain": "0<|x−1|<2",
    "a": [
      "-sqrt(4-(x-1)^2)/(4*(x-1))",
      "-sqrt(4-(x-1)^2)/4/(x-1)"
    ],
    "h": [
      "先识别平移与尺度：令 x−1=2sin(t)",
      "取 |t|<π/2 且 t≠0"
    ],
    "s": "dx=2cos(t)dt，根式为 2cos(t)，化为 ¼∫csc²(t)dt=−cot(t)/4+C=−√(4−(x−1)²)/[4(x−1)]+C。",
    "source": {
      "kind": "variant",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.3",
      "exercise": 139,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution"
    }
  },
  {
    "type": "2",
    "q": "∫ dx/(1+x²)²",
    "domain": "x ∈ R",
    "a": [
      "arctan(x)/2+x/(2*(1+x^2))",
      "(arctan(x)+x/(1+x^2))/2",
      "(atan(x)+x/(1+x^2))/2"
    ],
    "h": [
      "令 x=tan(t)，|t|<π/2",
      "dx=sec²(t)dt，剩余 cos²(t)"
    ],
    "s": "∫cos²(t)dt=t/2+sin(2t)/4+C；sin(2t)=2x/(1+x²)，故为 arctan(x)/2+x/[2(1+x²)]+C。",
    "source": {
      "kind": "original",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.3",
      "exercise": 140,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution"
    }
  },
  {
    "type": "2",
    "q": "∫ x²/(1+x²)² dx",
    "domain": "x ∈ R",
    "a": [
      "arctan(x)/2-x/(2*(1+x^2))",
      "(arctan(x)-x/(1+x^2))/2",
      "(atan(x)-x/(1+x^2))/2"
    ],
    "h": [
      "同样令 x=tan(t)",
      "与原题比较，积分变为 sin²(t) 而非 cos²(t)"
    ],
    "s": "∫sin²(t)dt=t/2−sin(2t)/4+C=arctan(x)/2−x/[2(1+x²)]+C。",
    "source": {
      "kind": "variant",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.3",
      "exercise": 140,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution"
    }
  },
  {
    "type": "3",
    "q": "∫ x·sin(2x) dx",
    "domain": "x ∈ R",
    "a": [
      "-x*cos(2*x)/2+sin(2*x)/4",
      "sin(2*x)/4-x*cos(2*x)/2",
      "(sin(2*x)-2*x*cos(2*x))/4"
    ],
    "h": [
      "取 u=x，dv=sin(2x)dx",
      "du=dx，v=−cos(2x)/2"
    ],
    "s": "−xcos(2x)/2+½∫cos(2x)dx=−xcos(2x)/2+sin(2x)/4+C。",
    "source": {
      "kind": "original",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.1",
      "exercise": 11,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts"
    }
  },
  {
    "type": "3",
    "q": "∫ x²·sin(2x) dx",
    "domain": "x ∈ R",
    "a": [
      "-x^2*cos(2*x)/2+x*sin(2*x)/2+cos(2*x)/4",
      "(-2*x^2*cos(2*x)+2*x*sin(2*x)+cos(2*x))/4"
    ],
    "h": [
      "取 u=x²，dv=sin(2x)dx",
      "剩下 ∫xcos(2x)dx，再分部一次"
    ],
    "s": "I=−x²cos(2x)/2+∫xcos(2x)dx。第二次取 u=x，v=sin(2x)/2，得 I=−x²cos(2x)/2+xsin(2x)/2+cos(2x)/4+C。",
    "source": {
      "kind": "variant",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.1",
      "exercise": 11,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts"
    }
  },
  {
    "type": "3",
    "q": "∫ x²·ln(x) dx",
    "domain": "x>0",
    "a": [
      "x^3*ln(x)/3-x^3/9",
      "x^3*(3*ln(x)-1)/9",
      "x^3*(ln(x)-1/3)/3"
    ],
    "h": [
      "取 u=ln(x)，dv=x²dx",
      "du=dx/x，v=x³/3"
    ],
    "s": "x³ln(x)/3−⅓∫x²dx=x³ln(x)/3−x³/9+C。",
    "source": {
      "kind": "original",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.1",
      "exercise": 27,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts"
    }
  },
  {
    "type": "3",
    "q": "∫ x²·ln(2x) dx",
    "domain": "x>0",
    "a": [
      "x^3*ln(2*x)/3-x^3/9",
      "x^3*(3*ln(2*x)-1)/9",
      "x^3*(ln(2*x)-1/3)/3"
    ],
    "h": [
      "取 u=ln(2x)，dv=x²dx",
      "du=dx/x（链式法则中 2 抵消）"
    ],
    "s": "∫x²ln(2x)dx=x³ln(2x)/3−⅓∫x²dx=x³ln(2x)/3−x³/9+C；与原题之差为 x³ln(2)/3，并非积分常数。",
    "source": {
      "kind": "variant",
      "book": "OpenStax Calculus Volume 2",
      "section": "3.1",
      "exercise": 27,
      "url": "https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts"
    }
  },
{
    "type": "4",
    "q": "lim(x→2) (x²−4)/(x−2)",
    "domain": "x≠2",
    "a": [
      "4"
    ],
    "h": [
      "因式分解 x²−4",
      "约去 x−2 后再取极限"
    ],
    "s": "当 x≠2，(x²−4)/(x−2)=x+2；故极限为 4。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "4",
    "q": "lim(x→0) (√(1+3x)−1)/x",
    "domain": "x>−1/3，x≠0",
    "a": [
      "3/2",
      "1.5"
    ],
    "h": [
      "分子有根式，乘共轭",
      "化为 3/(√(1+3x)+1)"
    ],
    "s": "有理化后分子为 3x，约分得 3/(√(1+3x)+1)，极限为 3/2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "4",
    "q": "lim(x→0) sin(5x)/(2x)",
    "domain": "x≠0",
    "a": [
      "5/2",
      "2.5"
    ],
    "h": [
      "使用重要极限 sin(t)/t→1",
      "令 t=5x"
    ],
    "s": "sin(5x)/(2x)=(5/2)·sin(5x)/(5x)，故极限为 5/2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "4",
    "q": "lim(x→0) |x|/x（双侧极限）",
    "domain": "x≠0",
    "a": [
      "不存在",
      "DNE"
    ],
    "h": [
      "分别计算左极限和右极限",
      "x<0 时 |x|=−x"
    ],
    "s": "左极限为 −1，右极限为 1；二者不同，双侧极限不存在。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "4",
    "q": "lim(x→+∞) (3x²−x)/(2x²+5)",
    "domain": "x ∈ R",
    "a": [
      "3/2",
      "1.5"
    ],
    "h": [
      "分子分母同除 x²",
      "1/x 与 1/x² 都趋于 0"
    ],
    "s": "原式等于 (3−1/x)/(2+5/x²)，故极限为 3/2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "5",
    "q": "求 y=x³e^x 的导数 y′",
    "domain": "x ∈ R",
    "a": [
      "3*x^2*e^x+x^3*e^x",
      "e^x*(3*x^2+x^3)",
      "x^2*e^x*(x+3)"
    ],
    "h": [
      "使用乘积求导法则",
      "(x³)′=3x²，(e^x)′=e^x"
    ],
    "s": "由乘积法则，y′=3x²e^x+x³e^x=x²e^x(x+3)。",
    "origin": "自主设计",
    "answerKind": "derivative"
  },
  {
    "type": "5",
    "q": "求 y=ln(1+x²) 的导数 y′",
    "domain": "x ∈ R",
    "a": [
      "2*x/(1+x^2)",
      "2*x/(x^2+1)"
    ],
    "h": [
      "外层为 ln，内层为 1+x²",
      "链式法则：u′/u"
    ],
    "s": "u=1+x²，u′=2x，所以 y′=2x/(1+x²)。",
    "origin": "自主设计",
    "answerKind": "derivative"
  },
  {
    "type": "5",
    "q": "求 y=sin²(3x) 的导数 y′",
    "domain": "x ∈ R",
    "a": [
      "6*sin(3*x)*cos(3*x)",
      "3*sin(6*x)",
      "6*cos(3*x)*sin(3*x)"
    ],
    "h": [
      "先对平方求导，再对 sin(3x) 求导",
      "别忘内层 3x 的导数为 3"
    ],
    "s": "y′=2sin(3x)·cos(3x)·3=6sin(3x)cos(3x)=3sin(6x)。",
    "origin": "自主设计",
    "answerKind": "derivative"
  },
  {
    "type": "5",
    "q": "由 x²+y²=25，求点 (3,4) 处 dy/dx",
    "domain": "局部 y>0",
    "a": [
      "-3/4",
      "-0.75"
    ],
    "h": [
      "两边对 x 求导，y 是 x 的函数",
      "2x+2y·y′=0"
    ],
    "s": "隐函数求导得 y′=−x/y；在 (3,4) 处为 −3/4。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "5",
    "q": "求 y=x/(1+x²) 的导数 y′",
    "domain": "x ∈ R",
    "a": [
      "(1-x^2)/(1+x^2)^2",
      "(1-x^2)/(x^2+1)^2"
    ],
    "h": [
      "使用商法则",
      "分子为 (1+x²)−2x²"
    ],
    "s": "y′=[(1+x²)−2x²]/(1+x²)²=(1−x²)/(1+x²)²。",
    "origin": "自主设计",
    "answerKind": "derivative"
  },
  {
    "type": "6",
    "q": "已知 y=√(1+x²)，求 dy（包含 dx）",
    "domain": "x ∈ R",
    "a": [
      "x/sqrt(1+x^2)*dx",
      "x*dx/sqrt(1+x^2)",
      "x/sqrt(x^2+1)*dx"
    ],
    "h": [
      "先求 y′",
      "dy=y′dx"
    ],
    "s": "y′=x/√(1+x²)，故 dy=x/√(1+x²)·dx。",
    "origin": "自主设计",
    "answerKind": "differential"
  },
  {
    "type": "6",
    "q": "已知 y=ln(2x+1)，求 dy（包含 dx）",
    "domain": "x>−1/2",
    "a": [
      "2/(2*x+1)*dx",
      "2*dx/(2*x+1)"
    ],
    "h": [
      "复合函数求导",
      "dy=y′dx"
    ],
    "s": "y′=2/(2x+1)，故 dy=2/(2x+1)·dx。",
    "origin": "自主设计",
    "answerKind": "differential"
  },
  {
    "type": "6",
    "q": "用微分估算 √(4.04)（填线性近似值）",
    "domain": "基点 x₀=4，dx=0.04",
    "a": [
      "2.01",
      "201/100"
    ],
    "h": [
      "f(x)=√x，f(4)=2",
      "f′(4)=1/4"
    ],
    "s": "dy=(1/4)×0.04=0.01，因此 √4.04≈2+0.01=2.01。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "6",
    "q": "圆半径由 5 增至 5.02，求面积的微分 dA",
    "domain": "r=5，dr=0.02",
    "a": [
      "0.2*pi",
      "pi/5",
      "0.2*π",
      "π/5"
    ],
    "h": [
      "A=πr²",
      "dA=2πr·dr"
    ],
    "s": "dA=2π×5×0.02=0.2π；这是线性变化量，不是精确面积增量。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "6",
    "q": "用微分估算 ln(1.02)（填线性近似值）",
    "domain": "基点 x₀=1，dx=0.02",
    "a": [
      "0.02",
      "1/50"
    ],
    "h": [
      "ln(1)=0",
      "f′(1)=1"
    ],
    "s": "ln(1.02)≈ln(1)+1×0.02=0.02。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "7",
    "q": "f(x)=x²−4x，在 [0,4] 上求罗尔定理保证的 c",
    "domain": "0<c<4",
    "a": [
      "2"
    ],
    "h": [
      "先验证端点函数值相等",
      "解 f′(c)=0"
    ],
    "s": "多项式闭区间连续、开区间可导，f(0)=f(4)=0；f′(c)=2c−4=0，故 c=2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "7",
    "q": "f(x)=x³，在 [1,2] 上求拉格朗日中值定理的 c",
    "domain": "1<c<2",
    "a": [
      "sqrt(7/3)",
      "sqrt(21)/3"
    ],
    "h": [
      "计算割线斜率 (8−1)/(2−1)",
      "令 3c²=7，并取区间内的根"
    ],
    "s": "多项式满足连续、可导条件；3c²=7，区间内唯一解 c=√(7/3)。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "7",
    "q": "f(x)=x²，g(x)=x³，在 [1,2] 上求柯西中值定理的 c",
    "domain": "1<c<2",
    "a": [
      "14/9"
    ],
    "h": [
      "计算 Δf=3，Δg=7",
      "令 f′(c)/g′(c)=3/7"
    ],
    "s": "两函数满足连续、可导条件且 g′=3x²≠0；2/(3c)=3/7，故 c=14/9。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "7",
    "q": "f(x)=|x| 在 [−1,1] 上是否满足罗尔定理条件？填 是/否",
    "domain": "−1≤x≤1",
    "a": [
      "否",
      "不满足",
      "不是",
      "no"
    ],
    "h": [
      "端点相等并不足够",
      "检查 x=0 处是否可导"
    ],
    "s": "f 连续且 f(−1)=f(1)，但 x=0 左右导数不同，不满足开区间可导条件，因此填否。",
    "origin": "自主设计",
    "answerKind": "choice"
  },
  {
    "type": "7",
    "q": "f(x)=1/x 在 [1,4] 上求拉格朗日中值定理的 c",
    "domain": "1<c<4",
    "a": [
      "2"
    ],
    "h": [
      "割线斜率为 (1/4−1)/(4−1)",
      "解 −1/c²=−1/4"
    ],
    "s": "函数在 [1,4] 连续且 (1,4) 可导；割线斜率 −1/4，c²=4，取正根 c=2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "8",
    "q": "用洛必达法则求 lim(x→0) (e^(2x)−1)/x",
    "domain": "x≠0",
    "a": [
      "2"
    ],
    "h": [
      "代入判断 0/0 型",
      "分子、分母分别求导"
    ],
    "s": "原极限为 0/0 型，分母导数 1 非零，求导后为 lim 2e^(2x)=2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "8",
    "q": "用洛必达法则求 lim(x→0) (1−cos(3x))/x²",
    "domain": "x≠0",
    "a": [
      "9/2",
      "4.5"
    ],
    "h": [
      "原式为 0/0 型",
      "第一次求导仍为 0/0 型"
    ],
    "s": "连续使用两次洛必达，得 lim 3sin(3x)/(2x)=lim 9cos(3x)/2=9/2。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "8",
    "q": "用洛必达法则求 lim(x→+∞) ln(x)/x",
    "domain": "x>0",
    "a": [
      "0"
    ],
    "h": [
      "判断 ∞/∞ 型",
      "分别求导"
    ],
    "s": "分子分母都趋于 +∞；求导比值为 (1/x)/1→0，故极限为 0。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "8",
    "q": "用洛必达法则求 lim(x→0+) x·ln(x)",
    "domain": "x>0",
    "a": [
      "0"
    ],
    "h": [
      "0·(−∞) 型不能直接求导",
      "改写为 ln(x)/(1/x)"
    ],
    "s": "改写后为无限型，求导比值 (1/x)/(−1/x²)=−x→0，故极限为 0。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "8",
    "q": "求 lim(x→0) (2+x)/(3+x)（先判断能否用洛必达）",
    "domain": "x≠−3",
    "a": [
      "2/3"
    ],
    "h": [
      "直接代入",
      "不是 0/0 或 ∞/∞ 型"
    ],
    "s": "分母趋于 3≠0，由连续性得极限 2/3；不能直接使用洛必达，否则会错误得到 1。",
    "origin": "自主设计",
    "answerKind": "value"
  },
  {
    "type": "9",
    "q": "写出 e^(2x) 在 x=0 的二阶泰勒多项式 P₂(x)",
    "domain": "填多项式，不含余项",
    "a": [
      "1+2*x+2*x^2",
      "2*x^2+2*x+1"
    ],
    "h": [
      "计算 f(0), f′(0), f″(0)",
      "二阶系数须除以 2!"
    ],
    "s": "f(0)=1，f′(0)=2，f″(0)=4，P₂(x)=1+2x+4x²/2=1+2x+2x²。",
    "origin": "自主设计",
    "answerKind": "polynomial"
  },
  {
    "type": "9",
    "q": "写出 ln(1+x) 在 x=0 的三阶泰勒多项式 P₃(x)",
    "domain": "x>−1；填多项式，不含余项",
    "a": [
      "x-x^2/2+x^3/3",
      "x+x^3/3-x^2/2"
    ],
    "h": [
      "求前三阶导数在 0 处的值",
      "导数值为 1、−1、2"
    ],
    "s": "常数项为 0；P₃=x−x²/2+2x³/6=x−x²/2+x³/3。",
    "origin": "自主设计",
    "answerKind": "polynomial"
  },
  {
    "type": "9",
    "q": "写出 sin(2x) 在 x=0 的三阶泰勒多项式 P₃(x)",
    "domain": "填多项式，不含余项",
    "a": [
      "2*x-4*x^3/3",
      "2*x-(4/3)*x^3"
    ],
    "h": [
      "sin(t)=t−t³/6+o(t³)",
      "代入 t=2x"
    ],
    "s": "P₃(x)=2x−(2x)³/6=2x−4x³/3。",
    "origin": "自主设计",
    "answerKind": "polynomial"
  },
  {
    "type": "9",
    "q": "写出 ln(x) 在 x=1 的二阶泰勒多项式 P₂(x)",
    "domain": "x>0；填多项式，不含余项",
    "a": [
      "(x-1)-(x-1)^2/2",
      "x-1-(x-1)^2/2"
    ],
    "h": [
      "展开中心不是 0，而是 1",
      "f(1)=0，f′(1)=1，f″(1)=−1"
    ],
    "s": "P₂(x)=0+1·(x−1)−(x−1)²/2。",
    "origin": "自主设计",
    "answerKind": "polynomial"
  },
  {
    "type": "9",
    "q": "用泰勒公式求 lim(x→0) (e^x−1−x)/x²",
    "domain": "x≠0；填极限值",
    "a": [
      "1/2",
      "0.5"
    ],
    "h": [
      "将 e^x 展开到二阶",
      "用带 Peano 余项的公式"
    ],
    "s": "e^x=1+x+x²/2+o(x²)，代入后得 1/2+o(1)，故极限为 1/2。",
    "origin": "自主设计",
    "answerKind": "value"
  }
];
