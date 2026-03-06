const selecSerie = document.getElementById('serie');
const blocoLingua = document.getElementById('bloco-segunda-lingua');
const radiosLingua = document.querySelectorAll('input[name="segunda_lingua"]')

selecSerie.addEventListener('change', function() {
    if (this.value == '5ano'){
        blocoLingua.style.display = 'block';
    }else{
        blockLingua.style.display = 'none';
        radiosLingua.forEach(r => r.checked = false);
    }
});