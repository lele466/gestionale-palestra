import { useEffect, useState } from "react";
import FormIscritto from "./components/FormIscritto";
import TabellaIscritti from "./components/TabellaIscritti";

export default function App() {

    const [listaIscritti, setListaIscritti] = useState([]);
    const [datiCaricati, setDatiCaricati] = useState(false);

    /* import dei dati da mockAPI
    url: https://TUO_ID.mockapi.io/api/v1/iscritti
    */

    /* obiettivo
    listaIscritti
    fetch: GET, POST, DELETE
    */

    const API_URL = "https://69f9bd15c509a40d3aa33517.mockapi.io/Iscritti";
    useEffect(() => { leggiLista(); }, []);

    // useEffect([funzione_asincrona], [condizioni se funzione_asincrona fallisce])

    async function leggiLista() {
        setDatiCaricati(true);

        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setListaIscritti(data);
            console.log("dati provenienti dalla fetch:");
            console.log(data);
        } catch(e) {
            console.error("errore nell'esecuzione della fetch");
            setDatiCaricati(false);
        }
    }

    async function aggiungiIscritto(nuovoIscritto) {
        try {
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nuovoIscritto)
            });
            leggiLista(); // ricarica la lista dopo l'aggiunta
        } catch(e) {
            console.error("errore nell'aggiunta dell'iscritto");
        }
    }

    async function eliminaIscritto(id) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });
            leggiLista(); // ricarica la lista dopo l'eliminazione
        } catch(e) {
            console.error("errore nell'eliminazione dell'iscritto");
        }
    }

    return (
        <>
            <h1>🏋️ Gestionale Palestra</h1>
            <FormIscritto aggiungiIscritto={aggiungiIscritto} />
            <TabellaIscritti listaIscritti={listaIscritti} eliminaIscritto={eliminaIscritto} />
        </>
    );
}