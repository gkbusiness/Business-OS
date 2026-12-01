const menuBtn=document.getElementById('menuBtn');
const mainNav=document.getElementById('mainNav');
menuBtn?.addEventListener('click',()=>mainNav.classList.toggle('open'));
mainNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-plan]').forEach(link=>link.addEventListener('click',()=>{
  const select=document.querySelector('#enquiryForm select[name="type"]');
  const plan=link.dataset.plan;
  if(select){const match=[...select.options].find(o=>o.value===plan||o.text===plan);if(match)select.value=plan;}
}));
document.getElementById('enquiryForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const data=Object.fromEntries(new FormData(form).entries());
  const message=[
    'Website project enquiry',
    `Name: ${data.name}`,
    `Business: ${data.business||'Not provided'}`,
    `Website type: ${data.type}`,
    `Budget: ${data.budget}`,
    `Requirements: ${data.details||'Please contact me to discuss.'}`
  ].join('\n');
  const url='https://wa.me/?text='+encodeURIComponent(message);
  const status=document.getElementById('formStatus');
  status.textContent='Opening WhatsApp. Select the business contact and review your message before sending.';
  window.open(url,'_blank','noopener');
});
