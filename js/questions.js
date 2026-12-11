const questions=[
{type:"1",q:"∫ cos(x)/(3+sin(x)) dx",domain:"x ∈ R",a:["ln(3+sin(x))"],h:["令 u=3+sin(x)","du=cos(x) dx"],s:"∫ du/u = ln(u)+C = ln(3+sin(x))+C"},
{type:"1",q:"∫ x·e^(x²) dx",domain:"x ∈ R",a:["e^(x^2)/2","0.5*e^(x^2)"],h:["令 u=x²","du=2x dx"],s:"(1/2)∫e^u du = e^(x²)/2+C"},
{type:"2",q:"∫ dx/√(25−x²)",domain:"−5 < x < 5",a:["arcsin(x/5)","asin(x/5)"],h:["令 x=5sin(t)","取 −π/2<t<π/2，dx=5cos(t)dt"],s:"根式为 5cos(t)，积分化为 ∫dt=t+C=arcsin(x/5)+C"},
{type:"2",q:"∫ dx/(1+√x)",domain:"x>0",a:["2*sqrt(x)-2*ln(1+sqrt(x))","2*(sqrt(x)-ln(1+sqrt(x)))"],h:["令 x=t²，t>0","2t/(1+t)=2−2/(1+t)"],s:"2t−2ln(1+t)+C=2√x−2ln(1+√x)+C"},
{type:"3",q:"∫ x·e^x dx",domain:"x ∈ R",a:["(x-1)*e^x","x*e^x-e^x","e^x*(x-1)"],h:["取 u=x，dv=e^x dx","du=dx，v=e^x"],s:"xe^x−∫e^x dx=(x−1)e^x+C"},
{type:"3",q:"∫ ln(x) dx",domain:"x>0",a:["x*ln(x)-x","x*(ln(x)-1)"],h:["取 u=ln(x)，dv=dx","du=dx/x，v=x"],s:"xln(x)−∫dx=xln(x)−x+C"}];