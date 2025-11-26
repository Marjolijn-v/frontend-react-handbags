import './App.css'
import Button from "./components/button/button.jsx";
import bag_1 from './assets/bag_1.png'
import bag_2 from './assets/bag_2.png'
import bag_3 from './assets/bag_3.png'
import bag_4 from './assets/bag_4.png'
import brand from './assets/brand.png'
import our_story from './assets/our_story.png'
import Product from "./components/product/product.jsx";
import Tile from "./components/tile/tile.jsx";



// function toCollection() {
//     console.log('to the collection');
// };
//
// function shopBags() {
//     console.log('shop all bags');
// };

function App() {
  return (
      <>
          <h1>Handbags & Purses</h1>
          <nav>
              <Button value={false} text="to the collection" />
              <Button value={false}  text="shop all bags" />
              <Button value={true} text="pre-orders" />
          </nav>
          <main>
              <Product
              label="Best seller"
              image={bag_1}
              handbag="The handy bag"
              price="€400,-"/>

              <Product
              label="Best seller"
              image={bag_2}
              handbag="The stylish bag"
              price="€250,-"
              />

              <Product
              label="New collection"
              image={bag_3}
              handbag="The simple bag"
              price="€300,-"
              />

              <Product
              label="New collection"
              image={bag_4}
              handbag="The trendy bag"
              price="€150,-"/>
          </main>
          <footer>
              <Tile>
                  <h2>The Brand</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut commodo quam sed eros molestie rhoncus.</p>
                  <p>Vestibulum porttitor arcu ut tortor commodo egestas. Ut vitae urna nec neque finibus scelerisque. Vestibulum aliquam ultricies odio. Nam placerat sit amet sapien sed pellentesque.</p>
              </Tile>
              <Tile>
                  <img src={brand} alt=""/>
              </Tile>
              <Tile>
                  <h2>Our Story</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut commodo quam sed eros molestie rhoncus. Vestibulum porttitor arcu ut tortor commodo egestas. Ut vitae urna nec neque finibus scelerisque.</p>
              </Tile>
              <Tile>
                  <img src={our_story} alt=""/>
              </Tile>
          </footer>

</>
  )
}

export default App
