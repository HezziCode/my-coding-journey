export default function Dynamic ({params}:{params:{slug:string}}){
    return(
        <h1>{params.slug}</h1>
    )
}