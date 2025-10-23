document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('signupForm');
  const resumeInput = document.getElementById('resume');
  const dropzone = document.getElementById('dropzone');

  // show filename when selected
  resumeInput && resumeInput.addEventListener('change', (e)=>{
    const file = e.target.files[0];
    const inner = dropzone.querySelector('.dz-inner');
    if(file) inner.textContent = file.name;
    else inner.textContent = 'Click to upload your resume\nPDF files only (Max 5MB)';
  });

  // simple client-side validation
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    const agree = document.getElementById('agree').checked;

    if(!fullName || !email || !password || !confirm){
      alert('Please fill all required fields.');
      return;
    }
    if(password !== confirm){
      alert('Passwords do not match.');
      return;
    }
    if(!agree){
      alert('Please accept the terms and conditions.');
      return;
    }

    const file = resumeInput.files[0];
    if(file){
      if(file.type !== 'application/pdf'){
        alert('Resume must be a PDF file.');
        return;
      }
      if(file.size > 5 * 1024 * 1024){
        alert('Resume file must be less than 5MB.');
        return;
      }
    }

    // Demo: replace with actual signup flow
    alert('Account created (demo). Redirecting to sign in...');
    window.location.href = 'signin.html';
  });
});