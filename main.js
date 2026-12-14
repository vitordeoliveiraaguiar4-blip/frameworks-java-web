// Consumo da API ViaCEP: preenche o endereço a partir do CEP digitado
$('#cep').on('blur', function () {
  const cep = $(this).val().replace(/\D/g, '');
  if (cep.length !== 8) return;
  $.getJSON(`https://viacep.com.br/ws/${cep}/json/`, function (dados) {
    if (dados.erro) { alert('CEP não encontrado'); return; }
    $('#rua').val(dados.logradouro);
    $('#bairro').val(dados.bairro);
    $('#cidade').val(dados.localidade);
    $('#estado').val(dados.uf);
  });
});

// Validação simples de e-mail
$('#cadastro').on('submit', function (e) {
  const email = $('input[name=email]').val();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    e.preventDefault();
    alert('E-mail inválido');
  }
});
