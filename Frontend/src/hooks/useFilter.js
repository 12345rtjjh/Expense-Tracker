import { useState } from "react"

export function useFilter(datalist,callback) {

    const [query,setquery]=useState('');
    let filteredata=datalist.filter((data)=>{
        return callback(data).toLowerCase().includes(query);
    })
    return [filteredata,setquery]

}
