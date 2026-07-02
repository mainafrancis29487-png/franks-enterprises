document.getElementById('signupForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
  
    const name = document.getElementById('fullName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
  
    const user = { name, email, password };
    localStorage.setItem('franksUser', JSON.stringify(user));
  
    alert('Signup successful. Please login.');
    window.location.href = 'login.html';
  });
  
  document.getElementById('loginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
  
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const savedUser = JSON.parse(localStorage.getItem('franksUser'));
  
    if (savedUser && savedUser.email === email && savedUser.password === password) {
      localStorage.setItem('franksLoggedIn', 'true');
      alert('Login successful');
      window.location.href = 'shop.html';
    } else {
      alert('Invalid email or password');
    }
  });