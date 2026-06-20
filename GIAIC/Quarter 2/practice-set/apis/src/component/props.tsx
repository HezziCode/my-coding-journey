const Props = ({name="Danish" , age} : {name? : string, age? : number} ) => {
  const hello = ('hello man he is 1000000000 year old he is sperman ')
  return (
    <div>
        <h1>{`${name} ${age !== undefined ? age : ""} ${hello} `}</h1>
        
    </div>
  )
}

export default Props