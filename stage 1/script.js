document.getElementById('contactForm').addEventListener('submit', function(e) { e.preventDefault();
    const name=document.getElementById('name');
    const email=document.getElementById('email');
    const subject=document.getElementById('subject');
    const message=document.getElementById('message');
    const success=document.getElementById('success');

    let valid=true;
    document.querySelectorAll('.error-message').forEach(el=>el.textContent='');
    if(!name.value.trim()) {
        document.getElementById('error-name').textContent='Full name is required.'; 
        valid=false;
    }

        const emailpattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if(!email.value.trim()) {
            document.getElementById('error-email').textContent='Email is required.'; 
            valid=false;
        }else if(!emailpattern.test(email.value)) {
            document.getElementById('error-email').textContent='Enter a valid email address.'; 
            valid=false;
        }

        if(!subject.value.trim()) {
            document.getElementById('error-subject').textContent='Subject is required.'; 
            valid=false;
        }
        if(!message.value.trim()) {
            document.getElementById('error-message').textContent='Message is required.'; 
            valid=false;
        } else if (message.value.trim().length<10) {
            document.getElementById('error-message').textContent='Message must be at least 10 characters.'; 
            valid=false;
        }
        if (valid) {
            success.hidden = false;
            e.target.reset();
        } else {
            success.hidden=true;
        }

    });