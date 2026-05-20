export default function clickbutton({onclick}){
    return(
        <section className="card">
            <h2>
                Klikanie
            </h2>
            <button className="btn" onclick={onclick}>
            </button>
        </section>
    )
}