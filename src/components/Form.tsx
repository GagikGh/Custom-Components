import React, { useState } from "react";

interface FormProps {
    form: Record<string, string>;
    setForm: React.Dispatch<React.SetStateAction<Record<string, string>>>;
    onFinish: () => void;
}

function Form({ form, setForm, onFinish } : FormProps) {
    const [errors, setErrors] = useState<Record<string, boolean>>({});

    const handleValidate = () => {
        let valid = true;

        Object.keys(form).forEach((key) => {
            if (form[key].trim().length === 0) {
                setErrors((prev) => ({ ...prev, [key]: true }));
                valid = false;
            }
        });

        if (valid) {
            console.log("Form is valid:", form);
        }

        return valid;
    };

    const handleChange = (name: string, value: string) => {
        setForm(prev => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: value.trim().length === 0,
        }));
    };

    return (
        <form className="grid grid-cols-1 gap-4 mx-auto w-100 border border-gray-200 shadow-md p-10">
            {Object.keys(form).map((key, index) => (
                <React.Fragment key={index}>
                    <label className="flex flex-col gap-1 w-full">
                        {key}:
                        <input
                            type={key === "Password" ? "password" : "text"}
                            value={form[key]}
                            onChange={(e) => handleChange(key, e.target.value)}
                            className="border border-gray-200 rounded-lg px-3 py-1 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none transition-colors"
                        />
                    </label>
                    {errors[key] && <p className="text-red-500">{`${key} is required`}</p>}
                </React.Fragment>
            ))}

            <label className="flex items-center justify-start gap-2">
                <input type={"checkbox"} />
                Remember me
            </label>
            <button
                className="bg-blue-500 rounded-md hover:cursor-pointer hover:opacity-80 text-white transition duration-300 px-3 py-2 text-lg"
                type="button"
                onClick={() => {
                    if (handleValidate())  onFinish();
                }}
            >
                Submit
            </button>
        </form>
    );
}

export default Form;

