import axios from "axios";
import "./index.css"
import "./App.css"
import { useState } from "react";
function App() {

  const [products, setProduct] = useState([]);

  const getProducts = () => {
    const api = "https://fakestoreapi.in/api/products";
    axios.get(api)
      .then(products => {
        console.log(products)
        setProduct(products.data)
      }).catch(err => {
        console.log(err);
      })

  }


  const addProducts = () => {
    const api = "https://fakestoreapi.in/api/products";

    axios.post(api, {
      title: "Apple Vision Pro",
      brand: "Apple",
      model: "Apple vision pro First Gen",
      color: "Black",
      category: "appliances",
      discount: 1,
      description: "Digital noise cancelling : Industry",
      price: 773


    }).then(res => {
      console.log(res)
    }).catch(res => {
      console.log(res);
    })
  }
  return (
    <div>
      <button className="bg-red-500" onClick={getProducts}>Call Products API</button><br></br>
      <hr></hr>
      <br></br>
      <button onClick={addProducts}>save new Products In API</button>


      <ol>
        <li>
          {products.title}
        </li>
      </ol>
    </div>


  )
}

export default App;
