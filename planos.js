function enviarmensagem(plano) {
  const numero = "5512991844391";
  let mensagem = "";

  switch (plano) {
    case 'mensal':
      mensagem = "Olá, gostaria de saber mais informações sobre o acompanhamento PRESENCIAL.";
      break;
    case 'quadrimestral':
      mensagem = "Olá, gostaria de saber mais informações sobre a consultoria ONLINE do plano PRATA.";
      break;
    case 'semestral':
      mensagem = "Olá, gostaria de saber mais informações sobre a consultoria ONLINE do plano OURO.";
      break;
    case 'vermais':
      mensagem = "Olá, gostaria de saber mais informações sobre a consultoria ONLINE do plano DIAMANTE.";
      break;
  };
  const mensagemcripto = encodeURIComponent(mensagem);
  const link = `https://wa.me/${numero}?text=${mensagemcripto}`;
  window.open(link, '_blank');
};

