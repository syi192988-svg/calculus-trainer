function normalize(s,allowConstant=true){
  const value=s.normalize("NFKC").toLowerCase().replace(/\s/g,"").replace(/−/g,"-").replace(/[×·]/g,"*").replace(/\*\*/g,"^");
  return allowConstant?value.replace(/\+c$/,""):value;
}
function check(answer,accepted,allowConstant=true){return accepted.some(a=>normalize(a,allowConstant)===normalize(answer,allowConstant));}
if(typeof module!=="undefined")module.exports={normalize,check};
