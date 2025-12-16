import { useState } from "react";
import Header from "./Header";
import EventItem from "./EventItem";
import AddEvent from "./AddEvent";
import SearchEvent from "./SearchEvent";

export default function EventList() {
    const [events, setEvents] = useState([
        {
            id: 1,
            title: "Photographie",
            date: "2025-12-19",
            location: "Tanger",
            type: "Atelier",
            description: "",
            favorite: false
        },
        {
            id: 2,
            title: "Machine Learning",
            date: "2025-12-27",
            location: "À distance",
            type: "Conférence",
            description: "Learning machine",
            favorite: true
        }
    ]);

    const [filter, setFilter] = useState("Tous");

    const addEvent = (event) => setEvents([...events,event]);

    const deleteEvent = (id) => setEvents(events.filter(e => e.id !== id));

    const toggleFavorite = (id) =>
        setEvents(events.map(e => 
            e.id === id ? {...e, favorite: !e.favorite}: e
    ));
    
    const sortByDate = () =>
        setEvents([...events].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    ));
    const filteredEvents =
    filter === "Tous" ? events : events.filter(e => e.type === filter);

    return (
        <div>
            <Header
                totalEvents= {events.length}
                favoriteEvents= {events.filter(e=> e.favorite).length}

            />

            <SearchEvent onFilter= {setFilter} onSort={sortByDate}/>
            <AddEvent onSubmit={addEvent} />

            {filteredEvents.map(event => (
                <EventItem
                    key= {event.id}
                    event={event}
                    onDelete= {deleteEvent}
                    onFavoris={toggleFavorite}
                />
            ))}
        </div>
    )
}