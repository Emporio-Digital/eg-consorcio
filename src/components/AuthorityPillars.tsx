import Link from "next/link";

export default function AuthorityPillars() {
  return (
    <section
      id="tese-autoridade"
      className="w-full max-w-7xl mx-auto pt-2 pb-10 px-4 md:px-6 relative z-10 text-left"
    >
      <details className="group w-full text-left">
        {/* HEADER CLICÁVEL DO ACORDEÃO */}
        <summary className="w-full cursor-pointer py-1 select-none list-none [&::-webkit-details-marker]:hidden block text-left">
          <div className="w-full flex flex-col items-start text-left">
            <span className="text-[10px] md:text-xs text-emerald-700 font-bold uppercase tracking-widest block mb-2 text-left">
              Metodologia Exclusiva • EG Consórcios
            </span>

            <div className="flex items-center gap-4 text-left">
              <h2 className="text-2xl md:text-4xl text-neutral-900 font-extrabold uppercase tracking-tight leading-tight text-left">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                  Consórcio Planejado no Brasil
                </span>
              </h2>

              <div className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center bg-white shadow-sm group-hover:border-emerald-500 transition-all shrink-0">
                <svg
                  className="w-5 h-5 text-emerald-600 transition-transform duration-500 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </summary>

        {/* CONTEÚDO EXPANDÍVEL (12 PILARES FAT CONTENT + LINK JUICE 4 HUBS) */}
        <div className="grid grid-rows-[0fr] group-open:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-in-out">
          <div className="overflow-hidden">
            <div className="py-8 text-neutral-700 text-sm md:text-base leading-relaxed text-justify font-normal border-t border-neutral-200 mt-4">
              <p className="mb-8 text-neutral-800">
                A <strong>EG Consórcios</strong> atua como consultoria estratégica em <strong>consórcio</strong> em todo o território nacional, estruturada para proteger o patrimônio de pessoas físicas e empresas contra juros bancários abusivos. Nossa metodologia compara taxas, fundos de reserva e histórico de lances entre as principais administradoras autorizadas pelo Banco Central em 12 pilares técnicos fundamentais:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                
                {/* PILAR 1 - LINK JUICE: IMÓVEIS */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    1. Consórcio de Imóveis: Construa Patrimônio Sem Juros Bancários
                  </h3>
                  <p className="text-neutral-600">
                    Adquirir casa própria, apartamento, terreno ou imóvel comercial pelo modelo tradicional de financiamento pode dobrar o valor final pago ao banco. Com o{" "}
                    <Link href="/consorcio-de-imoveis/" className="text-emerald-700 font-bold hover:underline">
                      consórcio de imóveis
                    </Link>
                    , você elimina os juros compostos, utiliza o saldo do FGTS para ofertar lances e conquista poder de negociação à vista junto a proprietários e construtoras.
                  </p>
                </div>

                {/* PILAR 2 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    2. Como Funciona o Consórcio do Planejamento à Contemplação
                  </h3>
                  <p className="text-neutral-600">
                    A dinâmica do <strong>consórcio</strong> reúne participantes com o mesmo objetivo em um fundo comum administrado sob regras claras do Banco Central. Todos os meses, as assembleias definem os contemplados por sorteio na Loteria Federal ou por lance, liberando a carta de crédito integral para compra do bem escolhido.
                  </p>
                </div>

                {/* PILAR 3 - LINK JUICE: CARRO */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    3. Consórcio de Carro: Troque de Veículo Sem Juros Abusivos
                  </h3>
                  <p className="text-neutral-600">
                    Quem deseja comprar ou trocar de automóvel sem descapitalizar encontra no{" "}
                    <Link href="/consorcio-de-carro/" className="text-emerald-700 font-bold hover:underline">
                      consórcio de carro
                    </Link>{" "}
                    parcelas muito inferiores às de um financiamento CDC. É possível adquirir carros zero quilômetro ou seminovos em concessionárias, lojas multimarcas ou diretamente com particulares.
                  </p>
                </div>

                {/* PILAR 4 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    4. Consórcio Regulado pelo Banco Central com Segurança Jurídica
                  </h3>
                  <p className="text-neutral-600">
                    Segurança financeira vem em primeiro lugar. Toda operação de <strong>consórcio</strong> intermediada pela EG Consórcios ocorre exclusivamente junto a administradoras consolidadas e fiscalizadas pelo Banco Central do Brasil (Lei nº 11.795/2008), garantindo proteção legal e transparência absoluta em cada contrato.
                  </p>
                </div>

                {/* PILAR 5 - LINK JUICE: MOTO */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    5. Consórcio de Moto para Mobilidade Urbana, Lazer ou Trabalho
                  </h3>
                  <p className="text-neutral-600">
                    Seja para economia no deslocamento diário, trabalho em entregas ou aquisição de modelos de alta cilindrada, o{" "}
                    <Link href="/consorcio-de-moto/" className="text-emerald-700 font-bold hover:underline">
                      consórcio de moto
                    </Link>{" "}
                    oferece planos acessíveis com parcelas reduzidas, prazos flexíveis e grupos com alta frequência de contemplação mensal.
                  </p>
                </div>

                {/* PILAR 6 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    6. Consórcio com Estratégia de Lance Livre, Fixo e Embutido
                  </h3>
                  <p className="text-neutral-600">
                    Entrar em um grupo sem analisar o histórico de assembleias é o erro mais comum do mercado. Na nossa consultoria de <strong>consórcio</strong>, mapeamos os percentuais médios de lances vencedores e estruturamos alternativas com lance livre, lance fixo ou lance embutido para acelerar sua contemplação.
                  </p>
                </div>

                {/* PILAR 7 - LINK JUICE: CAMINHÃO */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    7. Consórcio de Caminhão e Pesados para Frotas e Autônomos
                  </h3>
                  <p className="text-neutral-600">
                    Transportadoras, caminhoneiros autônomos e produtores rurais ampliam sua capacidade operacional usando o{" "}
                    <Link href="/consorcio-de-caminhao/" className="text-emerald-700 font-bold hover:underline">
                      consórcio de caminhão
                    </Link>{" "}
                    para renovar caminhões, cavalos mecânicos, implementos rodoviários e máquinas pesadas sem comprometer o fluxo de caixa com juros elevados.
                  </p>
                </div>

                {/* PILAR 8 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    8. Consórcio Versus Financiamento: Economia Real de até 50%
                  </h3>
                  <p className="text-neutral-600">
                    Ao colocar na ponta do lápis o Custo Efetivo Total, o <strong>consórcio</strong> vence com folga qualquer linha de crédito bancário tradicional. Enquanto financiamentos embutem juros elevados ao mês, a taxa de administração do consórcio é diluída em todo o prazo, preservando seu capital.
                  </p>
                </div>

                {/* PILAR 9 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    9. Consórcio com Uso Estratégico do FGTS na Compra de Imóveis
                  </h3>
                  <p className="text-neutral-600">
                    Trabalhadores com saldo no Fundo de Garantia podem potencializar seus resultados no <strong>consórcio</strong> imobiliário. Pelas normas vigentes, é possível usar o FGTS para ofertar lances, complementar o valor da carta contemplada ou amortizar parcelas após a aquisição do imóvel.
                  </p>
                </div>

                {/* PILAR 10 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    10. Consórcio como Ferramenta de Alavancagem Patrimonial e Renda
                  </h3>
                  <p className="text-neutral-600">
                    Investidores experientes utilizam o <strong>consórcio</strong> como mecanismo de multiplicação de patrimônio: adquirem imóveis para locação ou revenda onde o próprio aluguel ajuda a pagar as parcelas restantes, construindo ativos reais com custo financeiro mínimo.
                  </p>
                </div>

                {/* PILAR 11 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    11. Consórcio com Consultoria Imparcial e Governança EG Empório Digital
                  </h3>
                  <p className="text-neutral-600">
                    Não ficamos presos a uma única tabela. A estrutura de <strong>consórcio</strong> da EG Consórcios — operada sob governança técnica da <em>EG Empório Digital</em> — compara cenários reais entre diferentes administradoras de primeira linha, recomendando apenas grupos transparentes e alinhados ao seu perfil.
                  </p>
                </div>

                {/* PILAR 12 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                    12. Simulação de Consórcio Gratuita e Atendimento em Todo o Brasil
                  </h3>
                  <p className="text-neutral-600">
                    Seja qual for o seu estado ou cidade, você pode solicitar sua simulação de <strong>consórcio</strong> 100% online via WhatsApp com a <strong>EG Consórcios</strong>. Apresentamos prazos, parcelas reais e estratégias de contemplação em minutos para você decidir com total segurança.
                  </p>
                </div>

              </div>

              <p className="mt-8 border-l-4 border-emerald-500 pl-4 italic text-neutral-500 text-xs md:text-sm">
                Aviso de Transparência: A EG Consórcios atua sob governança técnica da EG Empório Digital, conectando clientes às principais administradoras de consórcios devidamente autorizadas pelo Banco Central do Brasil.
              </p>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}