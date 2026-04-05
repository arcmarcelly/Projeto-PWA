/* =======================================================================
Navegação entre as telas
======================================================================= */

const botaoCadastrar = document.getElementById("botao-cadastrar");

document.addEventListener('DOMContentLoaded', () => {
  const locateBtn = document.getElementById('locateBtn');

  console.log("Botão encontrado:", locateBtn);

  locateBtn.addEventListener('click', () => {
    console.log("Botão clicado");
    requestLocation();
  });
});

/* =======================================================================
   API CEP
======================================================================= */
const cepInput = document.getElementById("cep");

if (cepInput) {

cepInput.addEventListener("blur", function () {

let cep = cepInput.value.replace(/\D/g, "");

if (cep.length !== 8) {
alert("CEP inválido");
return;
}

fetch(`https://viacep.com.br/ws/${cep}/json/`)
.then(response => response.json())
.then(dados => {

if (dados.erro) {
alert("CEP não encontrado");
return;
}

document.getElementById("rua").value = dados.logradouro;
document.getElementById("bairro").value = dados.bairro;
document.getElementById("cidade").value = dados.localidade;
document.getElementById("estado").value = dados.uf;

})
.catch(() => {
alert("Erro ao buscar CEP");
});

});

}


/* =======================================================================
   LOCALIZAÇÃO
======================================================================= */
function setStatus(message) {
      document.getElementById('status').textContent = message;
    }

async function loadByCoords(lat, lon) {
  setStatus("Buscando endereço...");

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
    );

    const data = await response.json();

    console.log("Endereço:", data);

    const address = data.address;

    document.getElementById("rua").value = address.road || "";
    document.getElementById("bairro").value = address.suburb || address.neighbourhood || "";
    document.getElementById("cidade").value = address.city || address.town || address.village || "";
    document.getElementById("estado").value = address.state || "";

  } catch (error) {
    console.error(error);
    setStatus("Erro ao buscar endereço");
  }
}
function requestLocation() {
  console.log("Entrou na função");

  if (!navigator.geolocation) {
    setStatus("Geolocalização não suportada");
    return;
  }


  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      console.log("SUCESSO:", lat, lon);

      loadByCoords(lat, lon);
    },
    (error) => {
      console.error("ERRO:", error);

      setStatus("Erro ao obter localização. Permita o acesso.");
    }
  );
}