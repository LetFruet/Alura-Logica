let arrayAmigos = [];

function adicionar() {

    let nomeAmigo = document.getElementById('nome-amigo');
    let listaAmigos = document.getElementById('lista-amigos');

    if (nomeAmigo.value == '') {
        alert('O campo "Nome do amigo" está vazio, informe o nome de um amigo.')
        return; //quebra a função, não executa daqui p baixo
    }

    if (arrayAmigos.includes(nomeAmigo.value)) {
        alert('Nome já adicionado');
        return;
    }

    arrayAmigos.push(nomeAmigo.value);

    if (listaAmigos.textContent == '') {
        listaAmigos.textContent = nomeAmigo.value;

    } else {
        listaAmigos.textContent = listaAmigos.textContent + ', ' + nomeAmigo.value;

    }

    nomeAmigo.value = '';
}

//algoritmo de fisher-yates
function embaralhar(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function sortear() {

    if (arrayAmigos.length < 4) {
        alert("Adicione no mínimo quatro amigos!");
        return; //não embaralha e não sorteia
    }
    
    embaralhar(arrayAmigos);

    let listaSorteio = document.getElementById('lista-sorteio');
    for (let i = 0; i < arrayAmigos.length; i++) {
        if (i == arrayAmigos.length - 1) {
            listaSorteio.innerHTML = listaSorteio.innerHTML + arrayAmigos[i] +' --> ' + arrayAmigos[0] + '<br/>';
        } else {
            listaSorteio.innerHTML = listaSorteio.innerHTML + arrayAmigos[i] +' --> ' + arrayAmigos[i + 1] + '<br/>';
        }
    }
}

function reiniciar() {
    arrayAmigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}