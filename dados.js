/* =====================================================================
   DADOS DO PAINEL – DJ Serviços
   ---------------------------------------------------------------------
   Para atualizar o painel, mexa só neste arquivo.

   • Datas sempre no formato AAAA-MM-DD (ex.: 2026-05-12).
   • "arquivo" é o caminho do PDF dentro da pasta do site
     (ex.: "documentos/gabryel/aso.pdf"). Use null se ainda não houver.
   • "foto" é o caminho da foto do rosto. Com null, aparecem as iniciais.
   ===================================================================== */

// Data em que estes dados foram conferidos pela última vez.
const ATUALIZADO_EM = '2026-12-17';

// Validade, em meses.
const VALIDADE_MESES = {
  aso: 12,          // ASO: 1 ano a partir da emissão
  certificado: 24,  // certificados de treinamento: 2 anos a partir do fim do curso
};

// A partir de quantos dias antes do vencimento o item fica "a vencer".
const AVISO_DIAS = 60;

const EXAMES_PADRAO = ['Audiometria', 'Espirometria', 'Hemograma completo', 'Eletroencefalograma', 'Exame clínico'];

const COLABORADORES = [
  {
    id: 'gabryel',
    nome: 'Gabryel Lopes Ribeiro',
    funcao: 'Ajudante prático',
    foto: 'fotos/gabryel.jpg',
    aso: {
      tipo: 'Mudança de risco ocupacional',
      emissao: '2026-01-07',
      examesEm: '2026-01-05',
      exames: EXAMES_PADRAO,
      arquivo: 'documentos/gabryel/aso.pdf',
    },
    treinamentos: [
      { normas: ['NR-35'], nome: 'Trabalho em altura', periodo: '29 e 30/01/2026', data: '2026-01-30', arquivo: 'documentos/gabryel/nr35-trabalho-em-altura.pdf' },
      { normas: ['NR-11', 'NR-12', 'NR-18'], nome: 'Operador de plataforma elevatória', periodo: '27 a 30/01/2026', data: '2026-01-30', arquivo: 'documentos/gabryel/nr11-plataforma-elevatoria.pdf' },
    ],
    documentos: [
      { nome: 'Carteira de identidade', detalhe: 'Válida até 05/03/2036', arquivo: 'documentos/gabryel/carteira-de-identidade.pdf' },
    ],
  },
  {
    id: 'domingos',
    nome: 'Domingos Gomes Ribeiro',
    funcao: 'Manutenção em geral',
    foto: 'fotos/domingos.jpg',
    aso: {
      tipo: 'Periódico',
      emissao: '2026-05-14',
      examesEm: '2026-05-12',
      exames: EXAMES_PADRAO,
      arquivo: 'documentos/domingos/aso.pdf',
    },
    treinamentos: [
      { normas: ['NR-35'], nome: 'Trabalho em altura', periodo: '16/07/2025', data: '2025-07-16', arquivo: 'documentos/domingos/nr35-trabalho-em-altura.pdf' },
      { normas: ['NR-11', 'NR-12', 'NR-18'], nome: 'Operador de plataforma elevatória', periodo: '12 e 13/06/2025', data: '2025-06-13', arquivo: 'documentos/domingos/nr11-plataforma-elevatoria.pdf' },
    ],
    documentos: [
      { nome: 'Carteira de identidade', detalhe: 'Expedida em 12/12/2013', arquivo: 'documentos/domingos/carteira-de-identidade.pdf' },
    ],
  },
  {
    id: 'emerson',
    nome: 'Emerson Santos Macedo',
    funcao: 'Serralheiro',
    foto: 'fotos/emerson.jpg',
    aso: {
      tipo: 'Periódico',
      emissao: '2026-12-04',
      examesEm: '2026-11-30',
      examesPeriodo: '30/11 e 04/12/2026',
      exames: ['Audiometria', 'Espirometria', 'Hemograma completo', 'Eletroencefalograma', 'Eletrocardiograma', 'Glicemia', 'Raio-X da coluna lombar', 'Teste de Romberg', 'Exame clínico'],
      arquivo: 'documentos/emerson/aso.pdf',
    },
    treinamentos: [
      { normas: ['NR-35'], nome: 'Trabalho em altura', periodo: '16/07/2025', data: '2025-07-16', arquivo: 'documentos/emerson/nr35-trabalho-em-altura.pdf' },
      { normas: ['NR-11', 'NR-12', 'NR-18'], nome: 'Operador de plataforma elevatória', periodo: '12 e 13/06/2025', data: '2025-06-13', arquivo: 'documentos/emerson/nr11-plataforma-elevatoria.pdf' },
    ],
    documentos: [
      { nome: 'Carteira de identidade', detalhe: 'Válida até 29/01/2036', arquivo: 'documentos/emerson/carteira-de-identidade.pdf' },
      { nome: 'Carteira de trabalho digital', detalhe: 'Extrato de 12/08/2026', arquivo: 'documentos/emerson/carteira-de-trabalho.pdf' },
    ],
  },
];
