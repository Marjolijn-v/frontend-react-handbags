function Button( { text, value }) {
    function handleClick() {
        console.log( {text} );
    }

    return (
        <button type="button" onClick={handleClick} disabled={value}>{text}</button>
    );
}

export default Button