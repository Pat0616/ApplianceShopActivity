
import './stock.css'

interface Props
{
    stock: number;
}

function StockDisplayComponent({stock}: Props)
{
    if(stock > 0 && stock <= 5)
    {
        return(
        <div className='stock-display-low'>
            <p>Low Stock: {stock}</p>
        </div>
    )
    }

    else if(stock === 0)
    {
        return(
            <div className='stock-display-out'>
                <p>Out of Stock</p>
            </div>
        )
    }

    else{
        return(
            <div className='stock-display'>
                <p>Stock: {stock}</p>
            </div>
        )
    }
}

export default StockDisplayComponent