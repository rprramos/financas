// Dados Iniciais sincronizados da planilha Controle_Financeiro_2026.xlsx
const INITIAL_DATA = {
    "entradas": [
        {
            "mes": "Novembro",
            "data": "2026-11-03",
            "descricao": "Cleidiane Severiano do Carmo (Mentoria Clei 1/2)",
            "valor": 300,
            "categoria": "Treinamento",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Mentoria recorrente Clei — Parte 1/2 (Pix PJ)"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-05",
            "descricao": "Recebimento via iFood Pago",
            "valor": 350,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via iFood Pago IP (PJ)"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-06",
            "descricao": "Cleidiane Severiano do Carmo (Mentoria Clei 2/2)",
            "valor": 900,
            "categoria": "Treinamento",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Mentoria recorrente Clei — Parte 2/2 (Pix PJ)"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-06",
            "descricao": "Fabiano Luis Manfron Moro (1/2)",
            "valor": 600,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ — Parcela 1/2"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-06",
            "descricao": "Paulo Sergio Flammia Scotellaro (1/2)",
            "valor": 250,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ — Parcela 1/2"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-09",
            "descricao": "Talles Teixeira Santos",
            "valor": 200,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-10",
            "descricao": "Quinto Andar (GRPQA LTDA)",
            "valor": 1472.09,
            "categoria": "Quinto Andar",
            "status": "Entregue",
            "notaFiscal": "Não se aplica",
            "observacao": "Renda de aluguel recebida na PF"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-10",
            "descricao": "Paulo Sergio Flammia Scotellaro (2/2)",
            "valor": 250,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ — Parcela 2/2"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-10",
            "descricao": "FML Serviços e Consultoria LTDA",
            "valor": 1000,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-11",
            "descricao": "Bianca Dihegma Cardoso dos Santos Aguiar",
            "valor": 350,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-12",
            "descricao": "Fabiano Luis Manfron Moro (2/2)",
            "valor": 600,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ — Parcela 2/2"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-12",
            "descricao": "Marcelo Barbosa Vianna Shad",
            "valor": 500,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-12",
            "descricao": "Karyne de Lira Belo",
            "valor": 350,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-12",
            "descricao": "Gabriela Maria Oliveira",
            "valor": 500,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-12",
            "descricao": "Bruno de Paula Coelho Sociedade Individual de Advocacia",
            "valor": 400,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-13",
            "descricao": "Aníbal Picanço Bentes (Arena do Direito)",
            "valor": 50,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-13",
            "descricao": "Rodrigo L S I Advocacia",
            "valor": 350,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-13",
            "descricao": "Keliny Aparecida Polesca de Freitas",
            "valor": 350,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ (Asaas)"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-13",
            "descricao": "Keliny Aparecida Polesca de Freitas (Adicional)",
            "valor": 50,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ (Asaas)"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-13",
            "descricao": "Raquel Fernandes Silva",
            "valor": 700,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-14",
            "descricao": "Kananda Borges Gonçalves",
            "valor": 175,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-14",
            "descricao": "Josely Alves de Paula Greco",
            "valor": 175,
            "categoria": "Filmagem",
            "status": "Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "Pix recebido via PJ"
        },
        {
            "mes": "Novembro",
            "data": "2026-11-30",
            "descricao": "Letras e Cia Assessoria (Amigo)",
            "valor": 60,
            "categoria": "Outros",
            "status": "Entregue",
            "notaFiscal": "Não se aplica",
            "observacao": "Entrada Pessoal (transferência de amigo via PF)"
        },
        {
            "mes": "Dezembro",
            "data": "2026-12-01",
            "descricao": "Bruna Porcaro Amaral Ajuz (Campanha · 10 fotos)",
            "valor": 400,
            "categoria": "Fotografia",
            "status": "Não Entregue",
            "notaFiscal": "Não emitida",
            "observacao": "1ª cliente da Campanha — Pacote 10 fotos (Pix PJ)"
        }
    ],
    "empresa": [
        {
            "mes": "Novembro",
            "vencimento": "2026-11-01",
            "data": "2026-11-01",
            "descricao": "Canva Pro",
            "tipo": "Custos Fixos",
            "categoria": "Softwares",
            "valor": 47,
            "status": "✅ Pago",
            "observacao": "Assinatura Canva (pago via NuPay PF)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "Despesa Operacional (M4 Produtos e Serviços)",
            "tipo": "Custos Variáveis",
            "categoria": "Operacional",
            "valor": 30,
            "status": "✅ Pago",
            "observacao": "Insumos / Operacional PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Estacionamento (Multiplan Estacionamento)",
            "tipo": "Custos Variáveis",
            "categoria": "Transporte / Produção",
            "valor": 19.5,
            "status": "✅ Pago",
            "observacao": "Estacionamento Multiplan"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "Equipe / Produção - Marcelo Moraes dos Santos",
            "tipo": "Custos Variáveis",
            "categoria": "Equipe / Terceiros",
            "valor": 240,
            "status": "✅ Pago",
            "observacao": "Freelancer / Produção em 11/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "Amazon Digital",
            "tipo": "Custos Fixos",
            "categoria": "Serviços Digitais",
            "valor": 24.9,
            "status": "✅ Pago",
            "observacao": "Amazon.com.br Digital"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-12",
            "data": "2026-11-12",
            "descricao": "Equipe / Apoio - Tatiana Gonçalves da Silva Sales",
            "tipo": "Custos Variáveis",
            "categoria": "Equipe / Apoio",
            "valor": 100,
            "status": "✅ Pago",
            "observacao": "Apoio Produção (Tatiana Gonçalves)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-12",
            "data": "2026-11-12",
            "descricao": "Equipe / Apoio - José Paulo da Silva Cruz",
            "tipo": "Custos Variáveis",
            "categoria": "Equipe / Terceiros",
            "valor": 100,
            "status": "✅ Pago",
            "observacao": "Serviço / Apoio em 12/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "Equipe / Produção - Amanda Abou Dehn",
            "tipo": "Custos Variáveis",
            "categoria": "Equipe / Terceiros",
            "valor": 500,
            "status": "✅ Pago",
            "observacao": "Freelancer / Cobertura em 13/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "Contador / Honorários - Isabel Almeida",
            "tipo": "Custos Fixos",
            "categoria": "Contabilidade",
            "valor": 400,
            "status": "✅ Pago",
            "observacao": "Honorários Contábeis PJ (Isabel Almeida)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "Equipe / Produção - Maria Eduarda Soares Araújo",
            "tipo": "Custos Variáveis",
            "categoria": "Equipe / Terceiros",
            "valor": 500,
            "status": "✅ Pago",
            "observacao": "Freelancer / Cobertura em 14/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Aluguel do Estúdio (Julio Cesar Paz)",
            "tipo": "Custos Fixos",
            "categoria": "Estrutura",
            "valor": 1000,
            "status": "✅ Pago",
            "observacao": "Locação Estúdio / Espaço PJ em 15/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Estacionamento Barra Shopping",
            "tipo": "Custos Variáveis",
            "categoria": "Transporte / Produção",
            "valor": 30,
            "status": "✅ Pago",
            "observacao": "Estacionamento Barra Shopping"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-17",
            "data": "2026-11-17",
            "descricao": "Apoio Operacional - Andrea Fernandes",
            "tipo": "Custos Variáveis",
            "categoria": "Equipe / Apoio",
            "valor": 400,
            "status": "✅ Pago",
            "observacao": "Apoio Operacional PJ em 17/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-20",
            "data": "2026-11-20",
            "descricao": "Tarifas Bancárias (Débito em Conta PJ)",
            "tipo": "Custos Fixos",
            "categoria": "Taxas Bancárias",
            "valor": 32.9,
            "status": "✅ Pago",
            "observacao": "Tarifa mensal débito em conta PJ"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-01",
            "data": "2026-12-01",
            "descricao": "Meta Ads (Facebook Serviços Online)",
            "tipo": "Custos Variáveis",
            "categoria": "Marketing / Ads",
            "valor": 103,
            "status": "✅ Pago",
            "observacao": "Anúncios Meta Ads via Pix EBANX"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-02",
            "data": "2026-12-02",
            "descricao": "Despesa Operacional (M4 Produtos e Serviços)",
            "tipo": "Custos Variáveis",
            "categoria": "Operacional",
            "valor": 30,
            "status": "✅ Pago",
            "observacao": "Insumos / Operacional PJ"
        }
    ],
    "pessoal": [
        {
            "mes": "Novembro",
            "vencimento": "2026-11-01",
            "data": "2026-11-01",
            "descricao": "Travessia Barco (Damião Batista)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PF"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-01",
            "data": "2026-11-01",
            "descricao": "Casa do Biscoito Downtown",
            "categoria": "Alimentação",
            "valor": 12.99,
            "status": "✅ Pago",
            "observacao": "Débito PF"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-01",
            "data": "2026-11-01",
            "descricao": "Travessia Barco (Romário Alves)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-02",
            "data": "2026-11-02",
            "descricao": "Travessia Barco (Wellington Bastos)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-02",
            "data": "2026-11-02",
            "descricao": "Travessia Barco (Romeu Alves)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-03",
            "data": "2026-11-03",
            "descricao": "Travessia Barco (Luiz Eduardo Marinho)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-03",
            "data": "2026-11-03",
            "descricao": "CB Citta",
            "categoria": "Alimentação",
            "valor": 8.48,
            "status": "✅ Pago",
            "observacao": "Débito PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-03",
            "data": "2026-11-03",
            "descricao": "Assaí Atacadista",
            "categoria": "Alimentação",
            "valor": 141.9,
            "status": "✅ Pago",
            "observacao": "Compras supermercado"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-03",
            "data": "2026-11-03",
            "descricao": "Travessia Barco (Romeu Alves)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-03",
            "data": "2026-11-03",
            "descricao": "Lavanderia E-Wash",
            "categoria": "Moradia",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "Lavanderia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "Travessia Barco (Wellington Bastos)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "Donna Farma",
            "categoria": "Saúde",
            "valor": 5,
            "status": "✅ Pago",
            "observacao": "Farmácia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "Metrô RJ",
            "categoria": "Carro",
            "valor": 7.9,
            "status": "✅ Pago",
            "observacao": "Passagem Metrô"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "MP *MDCarioca",
            "categoria": "Alimentação",
            "valor": 8.5,
            "status": "✅ Pago",
            "observacao": "Lanche"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "CB Citta",
            "categoria": "Alimentação",
            "valor": 4.99,
            "status": "✅ Pago",
            "observacao": "Lanche"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "Big Sucos",
            "categoria": "Alimentação",
            "valor": 18,
            "status": "✅ Pago",
            "observacao": "Alimentação"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-04",
            "data": "2026-11-04",
            "descricao": "Travessia Barco (Romário Alves)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-05",
            "data": "2026-11-05",
            "descricao": "Travessia Barco (Caroline Rodrigues)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-05",
            "data": "2026-11-05",
            "descricao": "Combustível (Auto Posto de Abastecimento)",
            "categoria": "Carro",
            "valor": 20,
            "status": "✅ Pago",
            "observacao": "Abastecimento"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-05",
            "data": "2026-11-05",
            "descricao": "Citta Comércio de Doce",
            "categoria": "Alimentação",
            "valor": 26.98,
            "status": "✅ Pago",
            "observacao": "Alimentação"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-05",
            "data": "2026-11-05",
            "descricao": "Travessia Barco (Romário Alves)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "Travessia Barco (Gabriel Nogueira)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "Combustível (Posto Mega Verão)",
            "categoria": "Carro",
            "valor": 50,
            "status": "✅ Pago",
            "observacao": "Abastecimento"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "PIX Marketplace (Mercado Pago)",
            "categoria": "Aquisições Pessoais",
            "valor": 21.07,
            "status": "✅ Pago",
            "observacao": "Compra líquida (2ª tentativa foi estornada)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "Ajuda Familiar (Tia via Douglas Paulo)",
            "categoria": "Família",
            "valor": 100,
            "status": "✅ Pago",
            "observacao": "Enviado via Douglas em 06/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "Assaí Atacadista",
            "categoria": "Alimentação",
            "valor": 121.35,
            "status": "✅ Pago",
            "observacao": "Compras supermercado"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "Travessia Barco (Romeu Alves)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "MP *MiniMarketGig",
            "categoria": "Alimentação",
            "valor": 17.4,
            "status": "✅ Pago",
            "observacao": "Mercado Ilha da Gigóia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-06",
            "data": "2026-11-06",
            "descricao": "Adalberto Luiz Fiel da Silva (Pix)",
            "categoria": "Serviços",
            "valor": 130,
            "status": "✅ Pago",
            "observacao": "Pix enviado em 06/11 (Caixa)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Gift Cards (NuPay)",
            "categoria": "Lazer & Assinaturas",
            "valor": 147.84,
            "status": "✅ Pago",
            "observacao": "Gift Cards via NuPay PF"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Travessia Barco (Caroline Rodrigues)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PF"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Gás Residencial (Alto Gás RJ)",
            "categoria": "Moradia",
            "valor": 150,
            "status": "✅ Pago",
            "observacao": "Alto Gás RJ em 07/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Diarista / Limpeza - Maria Auxiliadora",
            "categoria": "Moradia",
            "valor": 220,
            "status": "✅ Pago",
            "observacao": "Diária limpeza em 07/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Travessia Barco (Damião Batista)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Casa do Biscoito Downtown",
            "categoria": "Alimentação",
            "valor": 9.98,
            "status": "✅ Pago",
            "observacao": "Alimentação"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Casa Nasi Materiais Elétricos",
            "categoria": "Moradia",
            "valor": 40.5,
            "status": "✅ Pago",
            "observacao": "Materiais elétricos casa"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-07",
            "data": "2026-11-07",
            "descricao": "Assaí Atacadista",
            "categoria": "Alimentação",
            "valor": 51.35,
            "status": "✅ Pago",
            "observacao": "Compras supermercado"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-08",
            "data": "2026-11-08",
            "descricao": "Travessia Barco (Damião Batista)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-08",
            "data": "2026-11-08",
            "descricao": "Travessia Barco (Julio Cesar R. Freitas)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-08",
            "data": "2026-11-08",
            "descricao": "Rogério Severino (Consumo)",
            "categoria": "Alimentação",
            "valor": 31.79,
            "status": "✅ Pago",
            "observacao": "Alimentação"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "Travessia Barco (Gabriel Nogueira)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "Metrô RJ (2 passagens)",
            "categoria": "Carro",
            "valor": 15.8,
            "status": "✅ Pago",
            "observacao": "7,90 + 7,90"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "MP *MarineideMari",
            "categoria": "Alimentação",
            "valor": 3,
            "status": "✅ Pago",
            "observacao": "Lanche"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "MP *PagueMenos",
            "categoria": "Alimentação",
            "valor": 14,
            "status": "✅ Pago",
            "observacao": "Consumo"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "Giraffas",
            "categoria": "Alimentação",
            "valor": 41.9,
            "status": "✅ Pago",
            "observacao": "Refeição"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "Drogaria Venâncio",
            "categoria": "Saúde",
            "valor": 6.99,
            "status": "✅ Pago",
            "observacao": "Farmácia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "Travessia Barco (Julio Cesar R. Freitas)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-09",
            "data": "2026-11-09",
            "descricao": "Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 20.17,
            "status": "✅ Pago",
            "observacao": "Hortifruti"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Aluguel Moradia e afins - Lucian Balin (1/2)",
            "categoria": "Moradia",
            "valor": 1450,
            "status": "✅ Pago",
            "observacao": "Aluguel residencial pago via PF em 10/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Aluguel Moradia e afins - Lucian Balin (2/2)",
            "categoria": "Moradia",
            "valor": 550,
            "status": "✅ Pago",
            "observacao": "Complemento aluguel residencial via PJ em 10/11 (Total R$ 2.000)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Travessia Barco (David Melo)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Combustível (Posto Mega Verão)",
            "categoria": "Carro",
            "valor": 50,
            "status": "✅ Pago",
            "observacao": "Abastecimento"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Restaurante",
            "categoria": "Alimentação",
            "valor": 18,
            "status": "✅ Pago",
            "observacao": "Refeição"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "CB Citta",
            "categoria": "Alimentação",
            "valor": 37.96,
            "status": "✅ Pago",
            "observacao": "31,97 + 5,99"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "011.S. Barra - RJ",
            "categoria": "Lazer & Assinaturas",
            "valor": 379.85,
            "status": "✅ Pago",
            "observacao": "Consumo 011 Barra em 10/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Combustível (Auto Posto Senna)",
            "categoria": "Carro",
            "valor": 50,
            "status": "✅ Pago",
            "observacao": "Abastecimento"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Travessia Barco (Claudio da Silva Souza)",
            "categoria": "Carro",
            "valor": 6,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-10",
            "data": "2026-11-10",
            "descricao": "Lavanderia E-Wash",
            "categoria": "Moradia",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "Lavanderia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "Travessia Barco (Wallaf + Romário)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "Metrô RJ (2 passagens) + Jaé Transporte",
            "categoria": "Carro",
            "valor": 25.8,
            "status": "✅ Pago",
            "observacao": "7,90 + 7,90 + 10,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "Mundo das Delícias",
            "categoria": "Alimentação",
            "valor": 13,
            "status": "✅ Pago",
            "observacao": "Alimentação"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "MP *Miscelania",
            "categoria": "Aquisições Pessoais",
            "valor": 21.9,
            "status": "✅ Pago",
            "observacao": "Compras avulsas"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-11",
            "data": "2026-11-11",
            "descricao": "Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 13,
            "status": "✅ Pago",
            "observacao": "Hortifruti"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-12",
            "data": "2026-11-12",
            "descricao": "Ajuda Familiar (Tia via Douglas Paulo)",
            "categoria": "Família",
            "valor": 100,
            "status": "✅ Pago",
            "observacao": "Enviado via Douglas em 12/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-12",
            "data": "2026-11-12",
            "descricao": "Travessia Barco (Kaio + Claudio)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "Combustível (Posto Mega Verão)",
            "categoria": "Carro",
            "valor": 50,
            "status": "✅ Pago",
            "observacao": "Abastecimento"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "Travessia / Transporte (Wellington + Romeu + Carlos)",
            "categoria": "Carro",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00 + 10,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "Árabe da Praia",
            "categoria": "Alimentação",
            "valor": 53.65,
            "status": "✅ Pago",
            "observacao": "Refeição"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "Good Food Natural Store",
            "categoria": "Alimentação",
            "valor": 33.5,
            "status": "✅ Pago",
            "observacao": "Produtos naturais"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "MP *MiniMarketGig",
            "categoria": "Alimentação",
            "valor": 17.4,
            "status": "✅ Pago",
            "observacao": "Mercado Ilha da Gigóia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-13",
            "data": "2026-11-13",
            "descricao": "63966411WanneDa (Consumo)",
            "categoria": "Alimentação",
            "valor": 50,
            "status": "✅ Pago",
            "observacao": "Consumo"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 31.18,
            "status": "✅ Pago",
            "observacao": "Hortifruti"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "Travessia / Transporte (Wellington + Gabriel + Carlos)",
            "categoria": "Carro",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00 + 10,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "Drogarias Carioca",
            "categoria": "Saúde",
            "valor": 17.97,
            "status": "✅ Pago",
            "observacao": "5,99 + 11,98"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "Árabe da Praia",
            "categoria": "Alimentação",
            "valor": 119.73,
            "status": "✅ Pago",
            "observacao": "Refeição"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "NLC Restaurante",
            "categoria": "Alimentação",
            "valor": 89.6,
            "status": "✅ Pago",
            "observacao": "Refeição"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-14",
            "data": "2026-11-14",
            "descricao": "MP *DonutsCarioca",
            "categoria": "Alimentação",
            "valor": 60,
            "status": "✅ Pago",
            "observacao": "Lanche"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Ajuda Familiar (Tia via Douglas Paulo)",
            "categoria": "Família",
            "valor": 70,
            "status": "✅ Pago",
            "observacao": "Enviado via Douglas em 15/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Gigóia Frutti & Gigóia Bakery",
            "categoria": "Alimentação",
            "valor": 96.8,
            "status": "✅ Pago",
            "observacao": "44,80 + 42,00 + 10,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "011.S. Barra - RJ",
            "categoria": "Lazer & Assinaturas",
            "valor": 200,
            "status": "✅ Pago",
            "observacao": "Consumo 011 Barra em 15/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Drogacap",
            "categoria": "Saúde",
            "valor": 18.98,
            "status": "✅ Pago",
            "observacao": "Farmácia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Travessia Barco (Caio + Julio Cesar)",
            "categoria": "Carro",
            "valor": 8,
            "status": "✅ Pago",
            "observacao": "2,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-15",
            "data": "2026-11-15",
            "descricao": "Lavanderia E-Wash",
            "categoria": "Moradia",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "Lavanderia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-16",
            "data": "2026-11-16",
            "descricao": "Gigóia Frutti + Simone Baptista",
            "categoria": "Alimentação",
            "valor": 38,
            "status": "✅ Pago",
            "observacao": "18,00 + 20,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-16",
            "data": "2026-11-16",
            "descricao": "RecargaPay *Nathalia Li",
            "categoria": "Serviços",
            "valor": 20.15,
            "status": "✅ Pago",
            "observacao": "Recarga / serviço"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-16",
            "data": "2026-11-16",
            "descricao": "Combustível (Auto Posto Senna)",
            "categoria": "Carro",
            "valor": 50,
            "status": "✅ Pago",
            "observacao": "Abastecimento"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-16",
            "data": "2026-11-16",
            "descricao": "Travessia Barco (Gabriel + Julio Cesar)",
            "categoria": "Carro",
            "valor": 10,
            "status": "✅ Pago",
            "observacao": "6,00 + 4,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-17",
            "data": "2026-11-17",
            "descricao": "Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 15.5,
            "status": "✅ Pago",
            "observacao": "Hortifruti"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-17",
            "data": "2026-11-17",
            "descricao": "Assaí Atacadista",
            "categoria": "Alimentação",
            "valor": 90.99,
            "status": "✅ Pago",
            "observacao": "Compras supermercado"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-17",
            "data": "2026-11-17",
            "descricao": "Combustível (Posto Mega Verão) + Uber + Barco",
            "categoria": "Carro",
            "valor": 38.58,
            "status": "✅ Pago",
            "observacao": "19,99 + 12,59 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-18",
            "data": "2026-11-18",
            "descricao": "Ajuda Familiar (Tia via Douglas Paulo)",
            "categoria": "Família",
            "valor": 80,
            "status": "✅ Pago",
            "observacao": "Enviado via Douglas em 18/11"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-18",
            "data": "2026-11-18",
            "descricao": "Assaí + Gigóia Frutti + Citta Doce",
            "categoria": "Alimentação",
            "valor": 96.85,
            "status": "✅ Pago",
            "observacao": "60,86 + 30,00 + 5,99"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-18",
            "data": "2026-11-18",
            "descricao": "Travessia Barco (Julio + Tatiana + Anderson)",
            "categoria": "Carro",
            "valor": 15,
            "status": "✅ Pago",
            "observacao": "6,00 (PF) + 3,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-19",
            "data": "2026-11-19",
            "descricao": "Farmácia (RD Saúde / Raia Drogasil)",
            "categoria": "Saúde",
            "valor": 55.18,
            "status": "✅ Pago",
            "observacao": "Medicamentos"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-19",
            "data": "2026-11-19",
            "descricao": "Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 9.23,
            "status": "✅ Pago",
            "observacao": "Hortifruti"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-19",
            "data": "2026-11-19",
            "descricao": "Travessia Barco (Wellington + Julio Cesar)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 (PF) + 6,00 (PJ)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-20",
            "data": "2026-11-20",
            "descricao": "Assaí + Rogério Severino + Casa do Biscoito",
            "categoria": "Alimentação",
            "valor": 145.09,
            "status": "✅ Pago",
            "observacao": "93,02 + 47,08 + 4,99"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-20",
            "data": "2026-11-20",
            "descricao": "Travessia Barco (Wellington + Marcelo)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-21",
            "data": "2026-11-21",
            "descricao": "Assaí + Casa do Biscoito + Gigóia Frutti + João Bastos",
            "categoria": "Alimentação",
            "valor": 90.51,
            "status": "✅ Pago",
            "observacao": "51,62 + 15,99 + 13,00 + 9,90"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-21",
            "data": "2026-11-21",
            "descricao": "Travessia Barco (Wellington + Thiago Venancio)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-22",
            "data": "2026-11-22",
            "descricao": "Lavanderia E-Wash",
            "categoria": "Moradia",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "Lavanderia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-22",
            "data": "2026-11-22",
            "descricao": "Drogacap",
            "categoria": "Saúde",
            "valor": 4.99,
            "status": "✅ Pago",
            "observacao": "Farmácia"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-22",
            "data": "2026-11-22",
            "descricao": "Travessia Barco (Kainã + Julio Cesar)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-23",
            "data": "2026-11-23",
            "descricao": "Assaí + Gigóia Frutti + CB Citta",
            "categoria": "Alimentação",
            "valor": 66.44,
            "status": "✅ Pago",
            "observacao": "45,45 + 15,00 + 5,99"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-23",
            "data": "2026-11-23",
            "descricao": "Travessia Barco (Kaua + Romeu)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 + 6,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-24",
            "data": "2026-11-24",
            "descricao": "Netflix",
            "categoria": "Lazer & Assinaturas",
            "valor": 25.9,
            "status": "✅ Pago",
            "observacao": "Assinatura Netflix"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-24",
            "data": "2026-11-24",
            "descricao": "Clube iFood",
            "categoria": "Alimentação",
            "valor": 5.95,
            "status": "✅ Pago",
            "observacao": "Assinatura Clube iFood"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-24",
            "data": "2026-11-24",
            "descricao": "Travessia Barco (Ícaro + Claudio)",
            "categoria": "Carro",
            "valor": 12,
            "status": "✅ Pago",
            "observacao": "6,00 (PF) + 6,00 (PJ)"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-30",
            "data": "2026-11-30",
            "descricao": "Assaí + Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 45.64,
            "status": "✅ Pago",
            "observacao": "40,64 + 5,00"
        },
        {
            "mes": "Novembro",
            "vencimento": "2026-11-30",
            "data": "2026-11-30",
            "descricao": "Travessia Barco (Guilherme + Laerte)",
            "categoria": "Carro",
            "valor": 4,
            "status": "✅ Pago",
            "observacao": "2,00 + 2,00"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-01",
            "data": "2026-12-01",
            "descricao": "Assaí Atacadista",
            "categoria": "Alimentação",
            "valor": 97.42,
            "status": "✅ Pago",
            "observacao": "Compras supermercado"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-01",
            "data": "2026-12-01",
            "descricao": "Citta Comércio de Doce",
            "categoria": "Alimentação",
            "valor": 4.99,
            "status": "✅ Pago",
            "observacao": "Lanche"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-01",
            "data": "2026-12-01",
            "descricao": "Lavanderia E-Wash",
            "categoria": "Moradia",
            "valor": 22,
            "status": "✅ Pago",
            "observacao": "Lavanderia"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-01",
            "data": "2026-12-01",
            "descricao": "Travessia Barco (Marcelo + José Francisco)",
            "categoria": "Carro",
            "valor": 5,
            "status": "✅ Pago",
            "observacao": "2,50 + 2,50"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-02",
            "data": "2026-12-02",
            "descricao": "Gigóia Frutti",
            "categoria": "Alimentação",
            "valor": 37,
            "status": "✅ Pago",
            "observacao": "Hortifruti"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-02",
            "data": "2026-12-02",
            "descricao": "Casa do Biscoito Downtown",
            "categoria": "Alimentação",
            "valor": 15.98,
            "status": "✅ Pago",
            "observacao": "Alimentação"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-02",
            "data": "2026-12-02",
            "descricao": "Travessia Barco (Raniere Pereira)",
            "categoria": "Carro",
            "valor": 2.5,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        },
        {
            "mes": "Dezembro",
            "vencimento": "2026-12-03",
            "data": "2026-12-03",
            "descricao": "Travessia Barco (Tatiana Bezerra)",
            "categoria": "Carro",
            "valor": 3.5,
            "status": "✅ Pago",
            "observacao": "Pix via PJ"
        }
    ],
    "clientes": [
        {
            "mesEntrada": "",
            "cliente": "Edson Faria Açai Gourmet",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Vídeos de vendas + tráfego",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        },
        {
            "mesEntrada": "",
            "cliente": "Rodrigo Soares",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Treinamento / curso",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        },
        {
            "mesEntrada": "",
            "cliente": "Juliana Isaías & Ricardo",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Cobertura de evento",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        },
        {
            "mesEntrada": "",
            "cliente": "Patrícia (Nortia)",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Treinamento / curso",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        },
        {
            "mesEntrada": "",
            "cliente": "Anderson (My Time)",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Gravação / vídeos de vendas",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        },
        {
            "mesEntrada": "",
            "cliente": "Maycon",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Pacote de Reels",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        },
        {
            "mesEntrada": "",
            "cliente": "Bruna Porcaro",
            "canal": "",
            "temperatura": "",
            "entrouNoFunil": "",
            "statusAtual": "",
            "proximaEtapa": "",
            "data": "",
            "produto": "Ensaio / foto",
            "valorTotal": 0,
            "valorPendente": 0,
            "status": "",
            "notaFiscal": "",
            "observacao": ""
        }
    ]
};

if (typeof module !== 'undefined') {
    module.exports = INITIAL_DATA;
}
