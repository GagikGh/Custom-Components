import { useState } from 'react';

function Form() {
    const [errors, setErrors] = useState({
        name: false,
        password: false
    });

   const [form, setForm] = useState({
       name: '',
       password: '',
   });

    const handleValidate = () => {
        const checkValidation = Object.values(form).every((value) => value.trim().length > 0);

        if (!checkValidation) {
            Object.keys(form).map((key) => {
                if (form[key].length === 0){
                    setErrors(prev => ({
                        ...prev,
                        [key]: true
                    }));
                }
            });
        }
    }

    const handleChange = (name, value) => {
        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: value.trim().length === 0
        }));


    }

    return (
        <form className='flex flex-col mx-auto gap-5 items-start w-100 border border-gray-200 shadow-md p-10' >
            <label className='flex items-center justify-start gap-2'>
                Username:
                <input
                    type="text"
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}

                    className="border border-gray-200 rounded-lg px-3 py-1 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none transition-colors"
                />
            </label>
            {errors.name && <p className='text-red-500'>{"Name is required"}</p>}
            <label className='flex items-center justify-start gap-2'>
                Password:
                <input
                    type={'password'}
                    value={form.password}
                    onChange={e => handleChange('password', e.currentTarget.value)}
                    className="border border-gray-200 rounded-lg px-3 py-1 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none transition-colors"
                />
            </label>
            {errors.password && <p className='text-red-500'>{"Password is required"}</p>}
            <label className='flex items-center justify-start gap-2'>
                <input type={'checkbox'} />
                Remember me
            </label>
            <button
                className='bg-blue-500  rounded-md hover:cursor-pointer hover:opacity-80 text-white transition duration-300 px-3 py-2 text-lg'
                type='button'
                onClick={handleValidate}
            >
                Submit
            </button>
        </form>
    );
}

export default Form;
