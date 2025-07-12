type DetailPage = {
    params: { productId: string } 
    searchParams : Record<string, string | string[]>
}

function ProductDetailPage({ params, searchParams }: DetailPage) {
  return (
    <div>
        <p>ProductDetailPage</p>
        
        <p>Params :</p>
        <p>{JSON.stringify(params, null, 2)}</p>

        <p>Search Params :</p>
        <p>{JSON.stringify(searchParams, null, 2)}</p>

    </div>
  )
}

export default ProductDetailPage