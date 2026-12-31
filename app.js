const get=id=>document.getElementById(id)
const form=get('form'), result=get('result'), details=get('details')
function render(){
  details.replaceChildren()
  result.hidden=false
  try{
    get('summary').textContent=show()
    result.querySelector('nav').hidden=false
  }catch(error){
    details.replaceChildren()
    get('summary').textContent=error.message
    result.querySelector('nav').hidden=true
  }
}
form.onsubmit=e=>{e.preventDefault();render()}
form.oninput=()=>result.hidden=true
form.onreset=()=>result.hidden=true
get('demo').onclick=()=>{example();render()}
get('save').onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([get('summary').innerText+'\n'+details.innerText],{type:'text/plain;charset=utf-8'}))
  link.download='report.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function example(){
  get('currency').value='₹'
  get('offers').value='Rice • single, 145, 1, kg\nRice • twin, 132, 500, g, 2\nRice • family, 615, 5, kg'
}
function show(){
  const rows=calculate(get('offers').value)
  const money=n=>get('currency').value+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumSignificantDigits:9})
  const best=rows[0]
  rows.forEach(({name,base,rate,price},i)=>{
    const row=document.createElement('article')
    row.textContent=(i+1)+'. '+name+'  —  '+money(rate)+' / '+base+'   ·   '+money(price)+' total'
    details.append(row)
  })
  const winners=rows.filter(o=>Math.abs(o.rate/best.rate-1)<1e-12)
  return (winners.length>1?'Joint best value':'Best value')+' — '+winners.map(o=>o.name).join(', ')
}
