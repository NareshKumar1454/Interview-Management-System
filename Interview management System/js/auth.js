// Simple client-side auth helpers
const AUTH_KEY = 'ims_user';

document.addEventListener('DOMContentLoaded', ()=>{
  // pick logout button from page (header or sidebar footer)
  let logoutBtn = document.getElementById('logoutBtn');
  const icons = document.querySelector('.header-actions');
  const sidebarFooter = document.querySelector('.sidebar-footer');
  const user = getUser();
  if(user){
    // show username near sidebar footer (or header if no sidebar)
    const nameEl = document.createElement('div'); nameEl.className='user-name'; nameEl.textContent = user.name || user.role || 'Candidate';
    if(sidebarFooter){ sidebarFooter.parentNode.insertBefore(nameEl, sidebarFooter); }
    else if(icons){ icons.insertBefore(nameEl, icons.firstChild); }
    // if there is a logout CTA in sidebar footer use that
    if(!logoutBtn && sidebarFooter) logoutBtn = sidebarFooter.querySelector('#logoutBtn');
    if(logoutBtn) logoutBtn.style.display = 'block';
  } else {
    if(logoutBtn) logoutBtn.style.display = 'none';
  }

  if(logoutBtn){
    logoutBtn.addEventListener('click', ()=>{
      logout();
    });
  }
});

function setUser(user){
  try{ localStorage.setItem(AUTH_KEY, JSON.stringify(user)); }catch(e){console.error('auth set',e)}
}
function getUser(){
  try{ return JSON.parse(localStorage.getItem(AUTH_KEY)||'null'); }catch(e){return null}
}
function logout(){
  try{ localStorage.removeItem(AUTH_KEY); }catch(e){console.error(e)}
  // optionally clear profile if you want: localStorage.removeItem('ims_profile_v1');
  window.location.href = 'signin.html';
}
