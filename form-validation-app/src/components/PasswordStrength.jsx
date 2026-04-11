import { getPasswordStrength } from "../utils/validators";

const levels = [
  { label: "",       color: "bg-border",                  text: "text-muted"   },
  { label: "Weak",   color: "bg-danger",                  text: "text-danger"  },
  { label: "Fair",   color: "bg-amber-500",               text: "text-amber-400"},
  { label: "Good",   color: "bg-gold",                    text: "text-gold"    },
  { label: "Strong", color: "bg-goldlt shadow-[0_0_8px_#C9A84C66]", text: "text-goldlt"  },
];

const PasswordStrength = ({ password }) => {
  const score = getPasswordStrength(password);
  const current = levels[score];

  if (!password) return null;

  return (
    <div className="mt-1 mb-2">
      {/* Strength bars */}
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-500
              ${i <= score ? current.color : "bg-border"}`}
          />
        ))}
      </div>

      {/* Label row */}
      <div className="flex justify-between items-center mt-1.5">
        <span className="text-[10px] text-muted font-mono tracking-wider">
          PASSWORD STRENGTH
        </span>
        <span className={`text-[10px] font-mono font-medium ${current.text}`}>
          {current.label.toUpperCase()}
        </span>
      </div>
    </div>
  );
};

export default PasswordStrength;