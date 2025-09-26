import React, { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FuelDesbloqLoteApi, { FuelDesbloqLote } from '../api/fuelDesbloqLoteApi';

// Interface para um cartão/usuário do lote
interface LoteCartao {
  id: number;
  cdUsuarioCartao: number;
  nrCartao: string;
  identificadorCartao: string;
  dtCadastro: string;
  selecionado: boolean;
}

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const cdClientePadrao = 1; // Pode ser obtido do contexto de autenticação/session no futuro
const cdTipoCartaoPadrao = 1; // Pode ser obtido do contexto de autenticação/session no futuro

const FuelDesbloqLoteLista: React.FC = () => {
  const query = useQuery();
  const navigate = useNavigate();

  const cdLoteEmbosse = Number(query.get('cd_lote_embosse'));
  const cdMotivoBloqueio = Number(query.get('cd_motivo_bloqueio'));

  const [cartoes, setCartoes] = useState<LoteCartao[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  // Simula busca dos cartões do lote (no legado, query complexa; aqui, mock ou endpoint futuro)
  const fetchCartoes = useCallback(async () => {
    setLoading(true);
    setErro(null);
    try {
      // No futuro, endpoint: /api/lotes/{id}/cartoes?cdMotivoBloqueio=...
      // Aqui, mock: busca lote e gera cartões fake
      const lote: FuelDesbloqLote = await FuelDesbloqLoteApi.buscarPorId(cdLoteEmbosse);
      // Simula 2 cartões por lote (mock, pois não há endpoint real)
      const mockCartoes: LoteCartao[] = Array.from({ length: lote.nrQuantidadeCartao }).map((_, idx) => ({
        id: idx + 1,
        cdUsuarioCartao: 1000 + idx,
        nrCartao: String(1234567890123456 + idx),
        identificadorCartao: `Cartão ${idx + 1}`,
        dtCadastro: lote.dtCadastro,
        selecionado: false,
      }));
      setCartoes(mockCartoes);
    } catch (e: any) {
      setErro('Erro ao carregar cartões do lote.');
    } finally {
      setLoading(false);
    }
  }, [cdLoteEmbosse]);

  useEffect(() => {
    if (cdLoteEmbosse) {
      fetchCartoes();
    }
  }, [cdLoteEmbosse, fetchCartoes]);

  // Seleção de cartões
  const handleSelect = (idx: number) => {
    setCartoes((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, selecionado: !c.selecionado } : c))
    );
  };

  const handleSelectAll = () => {
    setCartoes((prev) => prev.map((c) => ({ ...c, selecionado: true })));
  };

  const handleSelectNone = () => {
    setCartoes((prev) => prev.map((c) => ({ ...c, selecionado: false })));
  };

  const handleInvertSelect = () => {
    setCartoes((prev) => prev.map((c) => ({ ...c, selecionado: !c.selecionado })));
  };

  // Visualização detalhada do cartão (mock)
  const handleDetail = (cdUsuarioCartao: number, nrCartao: string) => {
    window.open(
      `/detalhe-cartao?cd_usuario_cartao=${cdUsuarioCartao}&nr_cartao=${nrCartao}`,
      '_blank',
      'height=500,width=700,status=1,scrollbars=1,resizable=1'
    );
  };

  // Submissão do formulário (desbloqueio dos selecionados)
  const handleSubmit = () => {
    const selecionados = cartoes.filter((c) => c.selecionado);
    if (selecionados.length === 0) {
      window.alert('Selecione pelo menos um usuário para o desbloqueio.');
      return;
    }
    if (
      window.confirm('Confirma desbloqueio dos usuários selecionados?')
    ) {
      // Redireciona para tela de sucesso, passando o lote e motivo
      // (No legado, POST com lista de usuários; aqui, simula via query)
      const cdu = selecionados.map((c) => c.cdUsuarioCartao).join(',');
      navigate(
        `/fuel-desbloq-lote/ok?cd_lote=${cdLoteEmbosse}&cd_motivo_bloqueio=${cdMotivoBloqueio}&cdu=${encodeURIComponent(
          cdu
        )}`
      );
    }
  };

  return (
    <main className="wrap gm_form" id="main">
      <h1>
        <a href="/fuel-desbloq-lote">Desbloqueio de Lote de Cartões</a>
      </h1>
      {loading && <p>Carregando...</p>}
      {erro && <div className="alert alert-danger">{erro}</div>}
      {!loading && !erro && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <table
            className="gm_rel"
            style={{ width: '100%', marginTop: 16, borderCollapse: 'collapse' }}
          >
            <thead>
              <tr>
                <th colSpan={4}>&nbsp;</th>
              </tr>
              <tr>
                <td className="quebra" colSpan={4}>
                  Código Lote de cartões: <strong>{cdLoteEmbosse}</strong>
                  <input type="hidden" name="cd_lote" value={cdLoteEmbosse} />
                  <input type="hidden" name="cd_motivo_bloqueio" value={cdMotivoBloqueio} />
                  <input type="hidden" name="nr_quantidade_cartao" value={cartoes.length} />
                </td>
              </tr>
              <tr>
                <td className="SubTotal" colSpan={4} align="right">
                  Quantidade de Cartões: <strong>{cartoes.length}</strong>
                </td>
              </tr>
              <tr>
                <th>Selecione</th>
                <th>Data de geração</th>
                <th>Cartão</th>
                <th>Identificação</th>
              </tr>
            </thead>
            <tbody>
              {cartoes.length === 0 ? (
                <tr>
                  <td className="LinhaBranca" colSpan={4}>
                    Nenhum registro encontrado.
                  </td>
                </tr>
              ) : (
                cartoes.map((cartao, idx) => (
                  <tr key={cartao.id}>
                    <td align="center">
                      <input
                        type="checkbox"
                        checked={cartao.selecionado}
                        onChange={() => handleSelect(idx)}
                        name="cdu"
                        value={cartao.cdUsuarioCartao}
                      />
                    </td>
                    <td align="center">
                      {new Date(cartao.dtCadastro).toLocaleDateString('pt-BR')}
                    </td>
                    <td align="center">
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDetail(cartao.cdUsuarioCartao, cartao.nrCartao);
                        }}
                        style={{
                          textDecoration: 'underline',
                          color: '#007bff',
                          cursor: 'pointer',
                        }}
                        title="Visualizar detalhes do cartão"
                      >
                        {cartao.nrCartao}
                      </a>
                    </td>
                    <td>{cartao.identificadorCartao}</td>
                  </tr>
                ))
              )}
              <tr>
                <td colSpan={4} className="FormBotao">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ minWidth: 120 }}
                  >
                    Continuar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      )}
      {!loading && cartoes.length > 0 && (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <button
            type="button"
            className="btn btn-link"
            onClick={handleSelectAll}
            style={{ marginRight: 8 }}
          >
            Seleciona todos
          </button>
          <button
            type="button"
            className="btn btn-link"
            onClick={handleInvertSelect}
            style={{ marginRight: 8 }}
          >
            Inverte seleção
          </button>
          <button
            type="button"
            className="btn btn-link"
            onClick={handleSelectNone}
          >
            Limpa seleção
          </button>
        </div>
      )}
      {!loading && cartoes.length > 0 && (
        <ul style={{ marginTop: 16 }}>
          <small>
            Para realizar o desbloqueio do Usuário clique sob o <b>[ Cartão ]</b> ou selecione os usuários e clique em <b>[continuar]</b>.<br />
          </small>
        </ul>
      )}
    </main>
  );
};

export default FuelDesbloqLoteLista;