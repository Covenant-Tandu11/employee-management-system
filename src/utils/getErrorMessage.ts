import axios from 'axios';

export const getErrorMessage = (err: unknown): string => {
    if(axios.isAxiosError(err)){
        if(!err.response){
            return "Network error. Please check your internet connection."
        }
        if(err.response.status === 404){
            return "Resource not found."
        } 
        return `Request failed (${err.response.status}). Try again`
    }
    return "Something went wrong."
}