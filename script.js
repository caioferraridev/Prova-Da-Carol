async function buscarFilme() {

    const pesquisa = document.getElementById("pesquisa").value.trim();
    const resultado = document.getElementById("resultado");

    if (pesquisa === "") {
        resultado.innerHTML =
            '<p class="erro">Digite um nome para pesquisar.</p>';
        return;
    }

    try {

        const resposta = await fetch(
            `https://api.tvmaze.com/search/shows?q=${pesquisa}`
        );

        if (!resposta.ok) {
            throw new Error("Erro na conexão");
        }

        const dados = await resposta.json();

        if (dados.length === 0) {
            resultado.innerHTML =
                '<p class="erro">Filme ou série não encontrado.</p>';
            return;
        }

        const show = dados[0].show;

        resultado.innerHTML = `
            <div class="card">
                <img src="${
                    show.image
                    ? show.image.medium
                    : 'https://via.placeholder.com/250x350'
                }">

                <div class="info">
                    <h2>${show.name}</h2>

                    <p><strong>Ano:</strong>
                    ${
                        show.premiered
                        ? show.premiered.split("-")[0]
                        : "Não informado"
                    }
                    </p>

                    <p><strong>Gêneros:</strong>
                    ${show.genres.join(", ") || "Não informado"}
                    </p>

                    <p>
                        <strong>Sinopse:</strong><br>
                        ${show.summary || "Sem descrição"}
                    </p>
                </div>
            </div>
        `;
    }

    catch(error){

        resultado.innerHTML =
            '<p class="erro">Erro ao conectar com a API.</p>';

        console.error(error);
    }
}