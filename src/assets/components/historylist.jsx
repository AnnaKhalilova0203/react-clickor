export default function historylist({items}){
    return(
        <section className="card">
            <h2>Historia: </h2>
            {
                items.lenght===0?(<p className="hint">Brak historii</p>):(<ul className="history">
                    {items.map((text, idx)=>(<li key={idx}>{text}</li>))}
                </ul>)
            }
        </section>
    )
}