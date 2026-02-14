interface Numero {
    valor: number
}

const numeros: Numero[] = [
    { valor: 1 }, { valor: 2 }, { valor: 3 }, { valor: 4 },
    { valor: 5 }, { valor: 6 }, { valor: 7 }, { valor: 8 },
    { valor: 9 }, { valor: 10 }, { valor: 11 }, { valor: 12 },
    { valor: 13 }, { valor: 14 }
]

const pares: Numero[] = numeros.filter((num: Numero) => num.valor % 2 === 0)

const impares: Numero[] = numeros.filter((num: Numero) => num.valor % 2 !== 0)

const itemNumero = (num: Numero) => {
    return (
        <li key={num.valor}>
            {num.valor}
        </li>
    )
}

export const Arreglo = () => {
    return (
        <div>
            <h3>BIENVENIDO</h3>

            <p><strong>Vector:</strong></p>
            <ul>
                {numeros.map((num: Numero) => itemNumero(num))}
            </ul>

            <button className="btn btn-primary mb-3">
                CLASIFICAR
            </button>

            <p><strong>Pares:</strong></p>
            <ul>
                {pares.map((num: Numero) => itemNumero(num))}
            </ul>

            <p><strong>Impares:</strong></p>
            <ul>
                {impares.map((num: Numero) => itemNumero(num))}
            </ul>
        </div>
    )
}
