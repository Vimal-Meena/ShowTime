import { useCallback, useState } from "react";

export const useForm = (initialState,validate)=>{
    const [values,setValues] = useState(initialState);
    const [errors,setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = useCallback((e)=>{
        const {name, value} = e.target;
        setValues(prev=>({...prev,[name]:value}));
        
        // clear error when use starts typing
        if(errors[name]){
            setErrors(prev=>({...prev,[name]:''}));
        }
    },[errors]);

    const handleSubmit = useCallback(async (e,onSubmit)=>{
        e.preventDefault();

        const validationErrors = validate ? validate(values) : {};
        setErrors(validationErrors);

        if(Object.keys(validationErrors).length === 0){
            setIsSubmitting(true);
            try{
                await onSubmit(values);
            } finally {
                setIsSubmitting(false);
            }
        }
    },[values,validate]);
    const resetForm = useCallback(()=>{
        setValues(initialState);
        setErrors({});
    },[initialState]);

    return {
        values,errors,isSubmitting,handleChange,handleSubmit,resetForm,setErrors
    }
}