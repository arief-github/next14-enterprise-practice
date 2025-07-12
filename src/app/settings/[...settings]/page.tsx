type SettingCatchAll = {
    params: { setting: string },
    searchParams: Record<string, string | string[]>
}

function SettingCatchAllPage({ params, searchParams }: SettingCatchAll) {
  return (
    <main className="text-white p-5 text-2xl">
        <h1 className="text-bold mb-5 underline text-4xl text-bold">
            Setting Catch-All Route
        </h1>

        <h2 className="font-bold italic my-3">Params</h2>
        <pre>{ JSON.stringify(params, null, 2) }</pre>

        <h2 className="font-bold italic my-3">Search Params</h2>
        <pre>{ JSON.stringify(searchParams, null, 2) }</pre>
    </main>
  )
}

export default SettingCatchAllPage