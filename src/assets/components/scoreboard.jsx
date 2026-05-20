export default function scoreboard({points, pointsperclick}){
    return(
        <section className="card">
            <h2>Wynik</h2>
            <p>
                <strong>Punkty: </strong>
                {points}
            </p>
            <p>
                <strong>Punkty za klik: </strong>
                {pointsperclick}
            </p>

        </section>
    )
}