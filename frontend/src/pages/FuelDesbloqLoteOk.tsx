import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Interface para um cartão desbloqueado (mock, pois não há endpoint real)
interface CartaoDesbloqueado {
  nrCartao: string;
  identificadorCartao: string;
}

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const FuelDesbloqLoteOk: React.FC = () => {
  const query = useQuery();
  const navigate = useNavigate();

  const cdLote = Number(query.get('cd_lote'));
  const cdMotivoBloqueio = Number(query.get('cd_motivo_bloqueio'));
  const cdu = query.get('cdu'); // lista de usuários selecionados (opcional)

  const [cartoes, setCartoes] = useState<CartaoDesbloqueado[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  // Simula desbloqueio e exibição dos cartões desbloqueados
  useEffect(() => {
    setLoading(true);
    setErro(null);
    // No legado, executava procedure e mostrava resultado
    // Aqui, simula desbloqueio e exibe cartões desbloqueados (mock)
    setTimeout(() => {
      // Se não há lote, erro
      if (!cdLote) {
        setErro('Lote não informado.');
        setLoading(false);
        return;
      }
      // Simula cartões desbloqueados (mock)
      let mockCartoes: CartaoDesbloqueado[] = [];
      if (cdu) {
        // Se veio lista de usuários, desbloqueio parcial
        const ids = cdu.split(',').map((id) => id.trim());
        mockCartoes = ids.map((id, idx) => ({
          nrCartao: String(1234567890123456 + idx),
          identificadorCartao: `Cartão ${id}`,
        }));
      } else {
        // Desbloqueio total do lote (simula 2 cartões)
        mockCartoes = [
          { nrCartao: '1234567890123456', identificadorCartao: 'Cartão 1' },
          { nrCartao: '6543210987654321', identificadorCartao: 'Cartão 2' },
        ];
      }
      setCartoes(mockCartoes);
      setLoading(false);
    }, 600);
  }, [cdLote, cdu]);

  return (
    <main className="wrap gm_form" id="main">
      <h1>
        <a href="/fuel-desbloq-lote">Desbloqueio de Lote de Cartões</a>
      </h1>
      {loading && <p>Processando desbloqueio...</p>}
      {erro && <div className="alert alert-danger">{erro}</div>}
      {!loading && !erro && (
        <>
          {cartoes.length === 0 ? (
            <div className="alert alert-info">
              Não havia cartões para desbloqueio.
            </div>
          ) : (
            <>
              <ul>
                <b>Cartões desbloqueados com sucesso.</b>
              </ul>
              <table
                className="gm_rel"
                style={{ width: '100%', marginTop: 16, borderCollapse: 'collapse' }}
              >
                <thead>
                  <tr>
                    <td className="Titulo" colSpan={2}>
                      Desbloqueio de Lote de Cartões
                    </td>
                  </tr>
                  <tr>
                    <td className="SubTotal" colSpan={2} align="right">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <th>Cartão</th>
                    <th>Identificação</th>
                  </tr>
                </thead>
                <tbody>
                  {cartoes.map((cartao, idx) => (
                    <tr key={idx}>
                      <td align="center">{cartao.nrCartao}</td>
                      <td>{cartao.identificadorCartao}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={2} className="FormBotao">
                      &nbsp;
                    </td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
          <div style={{ marginTop: 24 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/fuel-desbloq-lote')}
            >
              Voltar para Lotes
            </button>
          </div>
        </>
      )}
    </main>
  );
};

export default FuelDesbloqLoteOk;