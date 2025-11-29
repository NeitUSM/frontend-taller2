import axios from "axios";

const URL_PERRITOS = "https://dog.ceo/api/breeds/image/random/16"
const URL_LISTA_RAZAS = "https://dog.ceo/api/breeds/list/all"

const getListaRazas = async () => {
    try {
        const result = await axios.get(URL_LISTA_RAZAS);
        const listaRazas = Object.keys(result.data.message);
        return listaRazas;

    } catch (error) {
        console.error("Error obteniendo las razas de perritos", error);
        return [];
    }
}

const getPerritos = async () => {
    try {
        const result = await axios.get(URL_PERRITOS)
        const perritos = result.data.message.map(p => {
            return {
                image: p,
                raza: p.split("/")[4]
            }
        })
        return perritos
    } catch (e) {
        console.error("Error obteniendo los perritos", error);
        return [];
    }
}

export { getPerritos, getListaRazas }