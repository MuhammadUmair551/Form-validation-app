import { useState } from "react";
import InputField from "./InputField";
import PasswordStrength from "./PasswordStrength";
import { validateName, validateEmail, validatePassword }
  from "../utils/validators";

const SignupForm = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({ name: "", email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setErrors({ ...errors, [field]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {
      name:     validateName(form.name),
      email:    validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(newErrors);
    if (!Object.values(newErrors).some(e => e)) setSubmitted(true);
  };

  {/* Success Screen */}
  if (submitted) return (
    <div className="flex flex-col items-center justify-center py-8 gap-4">
      <div className="w-14 h-14 rounded-full border border-gold/40
        flex items-center justify-center bg-gold/10">
        <span className="text-gold text-2xl">✓</span>
      </div>
      <div className="text-center">
        <p className="font-display text-xl text-white">Welcome aboard.</p>
        <p className="text-muted text-sm font-mono mt-1">
          {form.name} — account created
        </p>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-1">
      <InputField label="Full Name"     value={form.name}
        onChange={handleChange("name")}     error={errors.name}  />
      <InputField label="Email Address" type="email"
        value={form.email}  onChange={handleChange("email")}  error={errors.email} />
      <InputField label="Password"     type="password"
        value={form.password} onChange={handleChange("password")} error={errors.password} />

      <PasswordStrength password={form.password} />

      <button
        type="submit"
        className="w-full mt-7 py-3 rounded-xl font-body font-medium
          text-sm tracking-wide text-base bg-gold text-white
          hover:bg-goldlt hover:text-base
          active:scale-[0.98] transition-all duration-200
          shadow-[0_0_20px_#C9A84C30]"
      >
        Create Account
      </button>

      <p className="text-center text-muted text-xs font-body mt-4">
        Already have an account?{" "}
        <span className="text-gold cursor-pointer hover:text-goldlt">
          Sign in
        </span>
      </p>
    </form>
  );
};

export default SignupForm;