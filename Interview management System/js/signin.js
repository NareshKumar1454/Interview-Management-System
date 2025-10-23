// Placeholder for signin page behaviors
document.addEventListener('DOMContentLoaded', ()=>{
  const signBtn = document.querySelector('.btn.primary');
  signBtn && signBtn.addEventListener('click', ()=>{
    const roleSelect = document.querySelector('.signin-form select');
    const role = roleSelect ? roleSelect.value : 'Candidate';
    // set simple user object
    const user = { role, name: 'Sarah Johnson', loggedAt: Date.now() };
    try{ localStorage.setItem('ims_user', JSON.stringify(user)); }catch(e){console.error(e)}
    if(role && role.toLowerCase().includes('candidate')){
      window.location.href = 'dashboard.html';
    } else {
      alert('Signed in as ' + role + ' (demo).');
    }
  });
});
