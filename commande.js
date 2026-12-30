'use strict';
const form=document.getElementById('orderForm'),status=document.getElementById('orderStatus'),edition=document.getElementById('edition'),intent=document.getElementById('intent');
function syncEdition(){const cloud=edition.value==='Cloud';intent.options[0].disabled=cloud;if(cloud)intent.value='Achat'}
edition.onchange=syncEdition;syncEdition();
document.querySelectorAll('[data-intent]').forEach(a=>a.addEventListener('click',()=>{if(a.dataset.edition)edition.value=a.dataset.edition;syncEdition();if(a.dataset.intent)intent.value=a.dataset.intent}));
const whatsapp='https://wa.me/213549402642?text=';
function makePayload(service,platform,intent,license,devices,name,notes,edition='Local'){
 const safeServices=['Logiciels sur mesure','Applications mobiles'],intents=['Démonstration','Achat'],licenses=['Évaluation','Annuelle','Permanente','Durée personnalisée'];
 if(!['Local','Cloud'].includes(edition)||(edition==='Cloud'&&intent!=='Achat')||!safeServices.includes(service)||!['Windows','Android'].includes(platform)||!intents.includes(intent)||!licenses.includes(license)||!Number.isSafeInteger(devices)||devices<1||devices>100||!name.trim()||name.trim().length>80||notes.length>500)throw Error('Vérifiez les informations de votre demande.');
 return {service,customer_name:name.trim(),brief:['Louest Parts · '+platform,'Édition : '+edition,'Demande : '+intent,'Licence : '+license,'Nombre d’appareils : '+devices,notes.trim()?'Besoin : '+notes.trim():''].filter(Boolean).join('\n')};
}
function result(text,url){status.replaceChildren(document.createTextNode(text+' '));const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Ouvrir WhatsApp';status.append(a)}
form.onsubmit=async e=>{e.preventDefault();const button=form.querySelector('button[type=submit]');if(button.disabled)return;
 let payload;try{payload=makePayload(form.dataset.service,form.dataset.platform,document.getElementById('intent').value,document.getElementById('license').value,Number(document.getElementById('devices').value),document.getElementById('customer').value,document.getElementById('notes').value,edition.value)}catch(err){status.textContent=err.message;return}
 const url=whatsapp+encodeURIComponent('Bonjour Louest Tech,\n'+payload.customer_name+'\n'+payload.brief);button.disabled=true;window.open(url,'_blank','noopener,noreferrer');status.textContent='Enregistrement en cours…';
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);
 try{const res=await fetch('https://bydmsbsjyvnucexcrhjv.supabase.co/rest/v1/quote_requests',{method:'POST',headers:{apikey:"sb_publishable_m_fDyOJWhR9ojpKXOaOMMw_E9z30N9i",'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(payload),signal:c.signal,keepalive:true});if(!res.ok)throw Error('Enregistrement non confirmé');result('Demande enregistrée. Confirmez l’envoi dans WhatsApp.',url)}catch{result('Enregistrement non confirmé. Vous pouvez nous contacter directement.',url)}finally{clearTimeout(timer);button.disabled=false}
};
