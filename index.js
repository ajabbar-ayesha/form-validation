function validateForm() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = Number(document.getElementById("age").value)



    if (username === "") {
                Swal.fire("Username must not be empty.");
                return false;
    }
    
    if (age <= 18){
        Swal.fire("Your age is not valid !!.");
        return false;
    }
    if (email=== "") {
                Swal.fire("Please write your email.");
                return false;
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{8,}$/;
            if (!passwordRegex.test(password)) {
                Swal.fire("Password must be at least 8 characters long and contain at least 1 letter and 1 symbol.");
                return false;
    }
    Swal.fire("Login successful!");

            return true;
}

