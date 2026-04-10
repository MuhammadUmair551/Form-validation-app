import React from 'react'

function InputField({ label, type = "text", onChange, value, error }) {
    return (
        <div>
            <label className='block text-xs font-medium tracking-widest
        uppercase text-muted mb-2'>
                {label}
            </label>

            <input type={type}
                onChange={onChange}
                value={value}
                className={` w-full px-4 py-3 rounded-xl
          bg-elevated text-white text-sm font-body
          border outline-none
          transition-all duration-200 placeholder:text-muted
          ${error
                        ? "border-danger focus:border-danger focus:ring-2 focus:ring-danger/20"
                        : "border-border focus:border-gold focus:ring-2 focus:ring-gold/15"
                    }`}
                placeholder= " "
            />
            {
                error && (
                    <p className="flex items-center gap-1.5 text-danger
          text-xs mt-2 font-body">
                        <span className="text-[10px]">⚠</span> {error}
                    </p>
                )
            }
        </div>
    )
}

export default InputField
