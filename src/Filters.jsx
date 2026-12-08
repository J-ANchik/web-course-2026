// кнопки фильтров, сами фильтры приходят из App через props
// filters - массив {id,title,check}, currentFilter - id выбранного, onChangeFilter - функция из App
export default function Filters({filters, currentFilter, onChangeFilter}) {
    return (
        <div className="filters">
            {filters.map(f=>
                <button
                    key={f.id}
                    onClick={()=>onChangeFilter(f.id)}
                    className={'filter-btn' + (f.id===currentFilter ? ' active' : '')}   // выбранной кнопке добавляем класс active
                >
                    {f.title}
                </button>
            )}
        </div>
    )
}
