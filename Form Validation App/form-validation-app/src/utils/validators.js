export const validateName = (name) => {
    if (!name.trim()) return "Name required!";
    if (name.trim().length < 2) return "too short"
    return "";
};

export const validateEmail = (email) => {
    if(!email.trim()) return "Email required";
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(!regex.test(email)) return "Invalid email e.g(abc@xyz.com)" 
    return "";
}

export const validatePassword = (password) =>{
    if(!password.trim()) return "Password required";
    if(password.trim() < 8) return "Password must be 8+";
    return "";
}

export const getPasswordStrength = (password) => {
    let score = 0;
    if(password.length >= 8) score ++;
    if(/[A-Z]/.test(password)) score++;
    if(/[0-9]/.test(password)) score++;
    if(/[^A-Za-z0-9]/.test(password)) score++;
    return score;
}