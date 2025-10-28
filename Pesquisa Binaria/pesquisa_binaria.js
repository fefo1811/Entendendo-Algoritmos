/**
 * Pesquisa binária 
 * É um algoritmo que auxilia na busca por valores em uma lista ordenada de forma muito mais rápida do que uma
 * busca sequencial.
 */

const pesquisaBinaria = (lista, numero) => {
    let menorIndice = 0;                    // Menor índice do array
    let maiorIndice = lista.length - 1;     // Maior índice do array
    let counter = 0

    while (menorIndice <= maiorIndice) {
        let valorMeio = Math.floor((menorIndice + maiorIndice) / 2)
        let tentativa = lista[valorMeio]
        counter++
        console.log("Tentativa: " + tentativa)

        if (tentativa == numero) {
            console.log(`Valor encontrado! Levou cerca de ${counter} tentativa(s)`)
            return false
        } else if (tentativa > numero) {
            maiorIndice = valorMeio - 1
        } else {
            menorIndice = valorMeio + 1
        }
    }

    return null
}

const lista = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const teste = pesquisaBinaria(lista, 6)