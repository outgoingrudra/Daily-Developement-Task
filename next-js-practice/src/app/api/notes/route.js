import { NextResponse } from "next/server"


let notes  = [{
    id : 12345,
    msg :"Hello its mine first note"
}]

export async function GET( req  ) {
      
   return NextResponse.json(notes)
}


export async function POST( req) {
  const body = await req.json()
  notes.push({id : Math.floor(Math.random()*100000), msg : body.msg})
  return NextResponse.json({msg : " Notes Added Successfully"})
}

export async function PATCH( req ) {
      const body = await req.json()
notes = notes.map((n) =>{
    if(n.id == body.id) n.msg = body.msg
    return n
})
  return NextResponse.json({msg : " Notes Updated  Successfully"})
    
    
}

export async function DELETE( req ) {
    const body = await req.json()
    notes = notes.filter((n) => n.id != body.id)
     return NextResponse.json({msg : " Notes Deleted Successfully"})
}


