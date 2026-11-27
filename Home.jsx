// rafce

import React from 'react'

const Home = () => {
  async function getAllData() {
    let res = await fetch("");
    let data = await res.json();
    console.log(data);
  }

  useEffect(() => {
    getAllData();
  }, []);

  return (
    <div>
      <h1 className='one' id='headingOne'>THis is Home Page</h1>
    </div>
  )
}

export default Home