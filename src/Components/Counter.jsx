import { useState } from 'react';


let Counter = () => {
  let myStyle = {
    width: "25rem",
  }

  let contain={
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    marginTop:"15px",
  }

  let [count, setCount] = useState(0);


  function handleClick() {
    setCount(count + 1);
  }

  function handleDecre(){
    setCount(count-1);
  }

  return (

    <div>
      <section>

        <div className='text-center my-5 text-decoration-underline'>
            <h1>Counter App</h1>

          </div>
        <div className="container" style={contain}>

          
          <div className="card" style={myStyle}>

            <div className="card-header bg-warning text-dark">
              <h1 className="text-center">Counter</h1>
            </div>

            <div className="card-body text-center bg-light mt-3">
              <h3 className="card-title fs-1" >{count}</h3>
            </div>

            <div className='card-body text-center'>
 <a className="btn btn-warning text-center  me-2"  onClick={handleClick}>➕</a>
    <a className="btn btn-warning text-center "  onClick={handleDecre}>➖</a>
  </div>


          </div>
        </div>

      </section>

    </div>

  )


}

export default Counter;