function calculate(input){
  const units=new Map([['g',['kg',.001]],['kg',['kg',1]],['ml',['L',.001]],['l',['L',1]],['pc',['piece',1]]])
  const offers=input.trim().split(/\r?\n/).map((line,i)=>{
    const parts=line.split(',').map(v=>v.trim())
    const [name,price,size,unit='',count='1']=parts
    const [base,factor]=units.get(unit.toLowerCase())||[]
    const rate=price/(size*factor*count)
    if(!name||parts.length>5||![price,size,count].every(v=>/^\d+(\.\d+)?$/.test(v)&&+v>0&&Number.isFinite(+v))
       ||!Number.isSafeInteger(+count)||!Number.isFinite(rate)||rate<=0||(base==='piece'&&!Number.isSafeInteger(+size)))
      throw Error('Check line '+(i+1)+'. Use positive numbers and g, kg, ml, L or pc.')
    return {name,base,rate,price:+price}
  })
  if(offers.length<2) throw Error('Enter at least two offers.')
  if(offers.some(o=>o.base!==offers[0].base)) throw Error('Compare only weights, only volumes or only pieces.')
  return offers.sort((a,b)=>a.rate-b.rate)
}
if(typeof module!=='undefined') module.exports=calculate
