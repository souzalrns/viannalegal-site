"use client";

import { Icon } from "@/components/icons";
import { useState } from "react";
import styles from "./calculadora-documentos.module.css";

const referencias = [
  {
    uf: "MG",
    nome: "Minas Gerais",
    centavos: 18291,
    fonte: "TJMG · Portaria 8.664/CGJ/2025, Tabela 8, item 13",
    url: "https://www8.tjmg.jus.br/institucional/at/pdf/cpo86642025.pdf",
    vigencia: "Tabela de 2026, desde 01/01/2026",
    alcance: "Soma dos emolumentos e da taxa de fiscalização. Confirme se há ISS municipal.",
  },
  {
    uf: "RJ",
    nome: "Rio de Janeiro",
    centavos: 15692,
    fonte: "TJRJ · Portaria CGJ 516/2026, Tabela 01, item 4, arts. 5.º e 20",
    url: "https://www.tjrj.jus.br/documents/d/cgj/portaria_n_516-26_cgj",
    vigencia: "Tabela de 2026, desde 09/03/2026",
    alcance: "Estimativa com emolumentos, fundos e selo. Confirme o total com ISS no cartório.",
  },
];

const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function centavos(valor: string) {
  const texto = valor.trim();
  if (!/^\d{1,7}(?:[.,]\d{1,2})?$/.test(texto)) return null;
  const [inteiro, decimal = ""] = texto.split(/[.,]/);
  return Number(inteiro) * 100 + Number(decimal.padEnd(2, "0"));
}

export function CalculadoraDocumentos() {
  const [uf, setUf] = useState("");
  const [quantidade, setQuantidade] = useState("1");
  const [valorApostila, setValorApostila] = useState("");
  const [valorCertidoes, setValorCertidoes] = useState("");
  const referencia = referencias.find((item) => item.uf === uf);
  const ano = Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "America/Sao_Paulo" }).format());
  const tabelaAtual = ano === 2026 ? referencia : undefined;
  const temValorDoCartorio = valorApostila.trim() !== "";
  const unitario = temValorDoCartorio ? centavos(valorApostila) : tabelaAtual?.centavos ?? null;
  const numeroApostilas = /^\d{1,3}$/.test(quantidade) ? Number(quantidade) : null;
  const certidoes = valorCertidoes.trim() === "" ? 0 : centavos(valorCertidoes);
  const apostilas = numeroApostilas === 0
    ? 0
    : numeroApostilas !== null && unitario !== null
      ? numeroApostilas * unitario
      : null;
  const total = apostilas !== null && certidoes !== null ? apostilas + certidoes : null;

  return (
    <section className={styles.calculadora} id="calculadora-documentos" aria-labelledby="calculadora-titulo">
      <h2 id="calculadora-titulo">Calculadora de certidões e apostilas</h2>
      <p>Selecione o estado do cartório que vai apostilar ou use o preço que ele informou. Insira o total das certidões numa linha separada.</p>

      <div className={styles.paineis}>
      <div>
      <div className={styles.campos}>
        <label>
          Estado do apostilamento
          <select value={uf} onChange={(event) => {
            setUf(event.target.value);
            setValorApostila("");
          }}>
            <option value="">Usar orçamento do cartório</option>
            {referencias.map((item) => <option key={item.uf} value={item.uf}>{item.nome}</option>)}
          </select>
        </label>
        <label>
          Número de apostilas
          <input type="text" inputMode="numeric" value={quantidade} maxLength={3}
            aria-invalid={numeroApostilas === null}
            onChange={(event) => setQuantidade(event.target.value)} />
        </label>
        <label>
          Preço por apostila informado pelo cartório (R$)
          <input type="text" inputMode="decimal" placeholder={tabelaAtual ? real.format(tabelaAtual.centavos / 100) : "Ex.: 150,00"}
            value={valorApostila} maxLength={10} aria-describedby="calculadora-decimais"
            aria-invalid={temValorDoCartorio && unitario === null}
            onChange={(event) => setValorApostila(event.target.value)} />
        </label>
        <label>
          Total das certidões (R$)
          <input type="text" inputMode="decimal" placeholder="Opcional" value={valorCertidoes} maxLength={10}
            aria-describedby="calculadora-decimais" aria-invalid={certidoes === null}
            onChange={(event) => setValorCertidoes(event.target.value)} />
        </label>
      </div>
      <small id="calculadora-decimais">Use apenas números e vírgula ou ponto para os centavos, sem separador de milhar.</small>

      {referencia && (
        <p className={styles.fonte}>
          <a href={referencia.url}>{referencia.fonte}</a>
          {" · "}{referencia.vigencia}. {referencia.alcance}
          {!tabelaAtual && " Para o ano atual, insira o preço informado pelo cartório."}
        </p>
      )}

      </div>
      <div className={styles.resultado}>
        <h3><Icon name="custos" size={26} /> Resultado da estimativa</h3>
        <div aria-live="polite">
        {numeroApostilas === null || (temValorDoCartorio && unitario === null) || certidoes === null ? (
          <p>Confira a quantidade e os valores informados.</p>
        ) : total === null ? (
          <p>Selecione uma referência de 2026 ou informe o preço por apostila para calcular.</p>
        ) : (
          <>
            <p>Apostilas: {real.format((apostilas ?? 0) / 100)}. Certidões informadas: {real.format((certidoes ?? 0) / 100)}.</p>
            <p><strong>Subtotal em reais: {real.format(total / 100)}</strong></p>
            {numeroApostilas > 0 && !temValorDoCartorio && <small>Estimativa a partir da tabela estadual. Confirme o valor final no cartório.</small>}
          </>
        )}
        </div>
      </div>
      </div>
      <small>Acrescente separadamente a taxa portuguesa, o envio e outros atos aplicáveis.</small>
    </section>
  );
}
