import { NextRequest, NextResponse } from "next/server";
import {cookies} from "next/headers"
export  const  POST = async (req:NextRequest) => {
const cookieStore = await cookies()
cookieStore.set("isLoggedIn", "true")
    const requestData = await req.json()
    // const passData = await req.json()
    
    console.log(requestData);
    // console.log(passData);
    
    const email = requestData.email
    const pass = requestData.pass
    if(!email){
        return NextResponse.json({isLoggedIn:false})
    }
    if(pass === "123"){
        return NextResponse.json({isLoggedIn: true})
    }
    else{
        return NextResponse.json({isLoggedIn: false})
    }
    

}

