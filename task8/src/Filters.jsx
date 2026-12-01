// кнопки фильтров, сами фильтры приходят из App через props
// filters - массив {id,title,check}, currentFilter - id выбранного, onChangeFilter - функция из App
export default function Filters({filters, currentFilter, onChangeFilter}) {
    return (
        <div style={{display:'flex', gap:'6px', marginBottom:'10px'}}>
            {filters.map(f=>
                <button
                    key={f.id}
                    onClick={()=>onChangeFilter(f.id)}
                    style={{fontWeight: f.id===currentFilter ? 'bold' : 'normal', background: f.id===currentFilter ? '#ddd' : ''}}
                >
                    {f.title}
                </button>
            )}
        </div>
    )
}
