import { memo } from 'react'

// выпадающий список сортировок, сами сортировки приходят из App через props
// props:
//   sorts - массив {id,title,compare}
//   currentSort - id выбранной сортировки
//   onChangeSort(id) - функция из App
function Sorting({ sorts, currentSort, onChangeSort }) {
    console.log('render Sorting')
    return (
        <div style={{ marginBottom: '10px' }}>
            <label>
                Сортировка:{' '}
                <select value={currentSort} onChange={(e) => onChangeSort(e.target.value)}>
                    {sorts.map(s =>
                        <option key={s.id} value={s.id}>{s.title}</option>
                    )}
                </select>
            </label>
        </div>
    )
}

export default memo(Sorting)
