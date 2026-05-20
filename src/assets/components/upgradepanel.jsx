export default function upgradepanel({points, upgradecost, upgradelevel, onbuyupgrade}){
const canbuy=points>=upgradecost;
return (
    <section className="card">
            <h2>Ulepszenia</h2>
            <p>
                <strong>Poziom ulepszenia: </strong>{upgradelevel}
            </p>
            <p>
                <strong>Koszt: </strong>{upgradecost}
            </p>
            <button className="btn" onClick={onbuyupgrade} disabled={!canbuy}>
                Kup ulepszenie(+1/click)
            </button>
            {!canbuy && <p className="hint">Za malo punktow</p>}
    </section>

)
}