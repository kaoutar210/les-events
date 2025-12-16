export default function SearchEvent(props) {
    return (
        <div>
            <select onChange={(e)=> props.onFilter(e.target.value)}>
                <option value="Tous">Tous</option>
                <option value="Atelier">Atelier</option>
                <option value="Conférence">Conférence</option>
                <option value="Personnel">Personnel</option>
                <option value="Autre">Autre</option>
            </select>

            <button onClick={() => props.onSort(props.event)}>Trier Par date</button>
        </div>
    );
}