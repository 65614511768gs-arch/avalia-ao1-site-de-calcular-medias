document.getElementById('mediaForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    // A Média Mínima para Aprovação é 6.0
    const MEDIA_APROVACAO = 6.0;

    // Função auxiliar para pegar o valor de um input e converter para número (float)
    function getNota(id) {
        // O `parseFloat` converte o texto do input em número decimal.
        return parseFloat(document.getElementById(id).value);
    }

    // --- 1. CÁLCULO DAS MÉDIAS BIMESTRAIS (Nota 1 + Nota 2) / 2 ---

    const b1n1 = getNota('b1n1');
    const b1n2 = getNota('b1n2');
    const mediaB1 = (b1n1 + b1n2) / 2;

    const b2n1 = getNota('b2n1');
    const b2n2 = getNota('b2n2');
    const mediaB2 = (b2n1 + b2n2) / 2;

    const b3n1 = getNota('b3n1');
    const b3n2 = getNota('b3n2');
    const mediaB3 = (b3n1 + b3n2) / 2;

    const b4n1 = getNota('b4n1');
    const b4n2 = getNota('b4n2');
    const mediaB4 = (b4n1 + b4n2) / 2;

    // --- 2. CÁLCULO DA MÉDIA ANUAL (Soma das 4 Médias) / 4 ---

    const somaMedias = mediaB1 + mediaB2 + mediaB3 + mediaB4;
    const mediaAnual = somaMedias / 4;

    // Determinar a situação final
    const situacao = mediaAnual >= MEDIA_APROVACAO ? 'APROVADO' : 'REPROVADO';
    const classeSituacao = situacao === 'APROVADO' ? 'aprovado' : 'reprovado';

    // --- 3. EXIBIÇÃO DOS RESULTADOS ---

    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = `
        <h2>Resultados Finais</h2>
        
        <p><strong>Média 1º Bimestre:</strong> ${mediaB1.toFixed(1)}</p>
        <p><strong>Média 2º Bimestre:</strong> ${mediaB2.toFixed(1)}</p>
        <p><strong>Média 3º Bimestre:</strong> ${mediaB3.toFixed(1)}</p>
        <p><strong>Média 4º Bimestre:</strong> ${mediaB4.toFixed(1)}</p>
        
        <hr>
        
        <h3>Média Anual: ${mediaAnual.toFixed(2)}</h3>
        <p><strong>Situação Final:</strong> <span class="${classeSituacao}">${situacao}</span></p>
    `;
});