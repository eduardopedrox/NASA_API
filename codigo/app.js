window.addEventListener("load" ,obterdados );

function obterdados(){

    const Nasa_API = 'ZFUHiR1ZD8yNYaaaqRJZappFCEGiBlu8GDYG0cfK';
    const rota = `https://api.nasa.gov/planetary/apod?api_key=${Nasa_API}`;

    fetch(rota)
    .then(resposta => resposta.json())
    .then(resultado => mostrardados(resultado))
}

function mostrardados({date, explanation, media_type, title, url}){
    const titulo = document.querySelector('#titulo');
    titulo.innerHTML = title;
    const data = document.querySelector('#data');
    data.innerHTML = date;
    const description = document.querySelector('#description');
    description.innerHTML = explanation;

    const multimedia = document.querySelector('#multimedia');
        if (media_type == 'video') {
            multimedia.innerHTML = `
            <iframe class="embed-responsive-item" src="${url}"></iframe>`
      }else{
          multimedia.innerHTML = `
          <img src="${url}" class="img-fluid" alt="${url}"> `
      }

}

function alerta()
{
alert("Voce esta vendo informacoes na sua data atual");
}
