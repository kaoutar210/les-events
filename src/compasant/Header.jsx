export default function Header(props) {
    return (
        <header style={{ textAlign:"center", padding:"20px"}}>
            <h1>Event Planner</h1>
            <p>
                {props.totalEvents} événements - {props.favoristeEvents} favoris
            </p>
        </header>
    );
}