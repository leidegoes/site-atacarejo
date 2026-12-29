export default async (req) => {
  const origem = new URL(req.url).origin;

  const resposta = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      items: [
        {
          title: "Produto de teste - Atacarejo",
          quantity: 1,
          currency_id: "BRL",
          unit_price: 10,
        },
      ],
      back_urls: {
        success: origem,
        failure: origem,
        pending: origem,
      },
      auto_return: "approved",
    }),
  });

  const dados = await resposta.json();

  return Response.json({
    link: dados.sandbox_init_point || dados.init_point,
    erro: dados.message || null,
  });
};