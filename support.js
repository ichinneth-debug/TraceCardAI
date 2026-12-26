function tcOpenInfo(kind, workspace=false){
 const d=document.getElementById('tcInfoDialog');
 const privacy=kind==='privacy';
 d.classList.toggle('tcAuthInfo',!workspace);
 document.getElementById('tcInfoTitle').textContent=privacy?'Privacy Policy':'Help & Support';
 document.getElementById('tcInfoSubtitle').textContent=privacy?'Your privacy matters to us.':"We're here to help you.";
 document.getElementById('tcPrivacy').hidden=!privacy;
 document.getElementById('tcHelp').hidden=privacy;
 document.getElementById('tcLoginFaq').hidden=workspace;
 document.getElementById('tcMainFaq').hidden=!workspace;
 d.querySelectorAll('details').forEach(x=>x.open=false);
 if(!d.open)d.showModal();
 d.querySelector('.tcInfoScroll').scrollTop=0;
}
