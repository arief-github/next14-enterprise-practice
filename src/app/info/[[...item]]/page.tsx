type OptCatchAllRoute = {
    params: { item?: string[] } 
    searchParams : Record<string, string | string[]>
}

function OptionalCatchAllRoutePage({ params, searchParams }: OptCatchAllRoute) {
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

export default OptionalCatchAllRoutePage