function EventItem(props) {

  return (
    <div
      style={{
        background: new Date(props.event.date) < new Date() ? "#111" : "#f5f5f5",
        color: new Date(props.event.date) < new Date() ? "#fff" : "#000"
      }}
    >
      <h3>{props.event.title}</h3>
      <p> {props.event.date}</p>
      <p>{props.event.description}</p>

      <button onClick={() => props.onFavoris(props.event.id)}>⭐ </button>
      <button onClick={() => props.onEdit(props.event)}>✏️ </button>
      <button onClick={() => props.onDelete(props.event.id)}>❌ </button>
    </div>
  );
}

export default EventItem;
