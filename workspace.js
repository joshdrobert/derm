function update(){
if(active!==0)return
current.fields.forEach(([label,min,max],i)=>{
const input=$('v'+i),wrap=input.parentElement
if(wrap.querySelector('button'))return
const row=document.createElement('div'),lbl=document.createElement('label')
row.className='field'
lbl.htmlFor=input.id
lbl.textContent=label.replace(' (integer)','')
wrap.parentElement.replaceWith(row)
row.append(lbl,wrap)
const step=(sign)=>{
const button=document.createElement('button')
button.className='step'
button.type='button'
button.textContent=sign===1?'+':'−'
button.setAttribute('aria-label',(sign===1?'Increase ':'Decrease ')+label.replace(' (integer)',''))
button.onclick=e=>{
e.preventDefault()
if(demo)return
const x=Number(raw(i))
if(!Number.isInteger(x)||x<min||x>max)return
set(i,Math.max(min,Math.min(max,x+sign)));calculate()
}
return button
}
wrap.prepend(step(-1));wrap.append(step(1))
})
}
function refresh(){ $('fields').inert=demo;document.body.dataset.tool=active;update() }
new MutationObserver(refresh).observe($('fields'),{childList:true})
new MutationObserver(refresh).observe($('status'),{childList:true})
refresh()
