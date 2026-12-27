// Constantes de link e marca, centralizadas.
// O repo raciocinio-br-mcp e PRIVADO na v0.1.0: a landing nao aponta para ele
// nem manda clonar. Se ele for aberto, voltar com o link aqui.
export const PROJECT = "raciocinio-br-mcp";
export const VERSAO = "0.1.0";
export const IAMED_URL = "https://iamed.cc";
export const LICENSE = "Apache-2.0";

// Familia de MCPs da IA.med. SELF_SLUG marca o atual (some do rodape).
export const SELF_SLUG = "raciocinio-br";
export const FAMILY = [
  { slug: "iamed", nome: "Base da IA.med", url: "https://iamed.cc/mcps/iamed", desc: "O que saiu de IA na medicina" },
  { slug: "anvisa", nome: "Anvisa", url: "https://iamed.cc/mcps/anvisa", desc: "Registro de medicamentos e dispositivos" },
  { slug: "radar-cfm", nome: "CFM", url: "https://iamed.cc/mcps/radar-cfm", desc: "Resoluções do CFM" },
  { slug: "pcdt", nome: "PCDTs do Ministério da Saúde", url: "https://iamed.cc/mcps/pcdt", desc: "Protocolos com a citação do trecho" },
  { slug: "ans", nome: "ANS", url: "https://iamed.cc/mcps/ans", desc: "TUSS e operadoras da ANS" },
  { slug: "raciocinio-br", nome: "Raciocínio clínico", url: "https://iamed.cc/mcps/raciocinio-br", desc: "Raciocínio clínico avaliado (experimento)" },
  { slug: "revisor-notas", nome: "Revisor de notas", url: "https://iamed.cc/mcps/revisor-notas", desc: "Revisão de notas SOAP" },
  { slug: "radar-papers", nome: "Radar de papers", url: "https://iamed.cc/mcps/radar-papers", desc: "Monitor de PubMed e medRxiv" },
];
