function Product( {label, handbag, price, image}) {
    return (<article>
        <span className="red-label">{label}</span>
        <img src={image} alt={handbag}/>
        <p className="handbag-name">{handbag}</p>
        <h4 className="price">{price}</h4>
    </article>)
}



export default Product