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
  }
];
