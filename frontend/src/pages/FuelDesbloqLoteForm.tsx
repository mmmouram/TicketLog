import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import FuelDesbloqLoteApi, { FuelDesbloqLote } from '../api/fuelDesbloqLoteApi';

interface LoteTableRow extends FuelDesbloqLote {
  nrBloqueados: number;
  ver: number;
}

const cdClientePadrao = 1; // Pode ser obtido do contexto de autenticação/session no futuro
const cdTipoCartaoPadrao = 1; // Pode ser obtido do contexto de autenticação/session no futuro

const FuelDesbloqLoteForm: React.FC = () => {
  const [lotes, setLotes] = useState<LoteTableRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);
  const [mensagem, setMensagem] = useState<string | null>(null);

  const navigate = useNavigate();

  const fetchLotes = useCallback(async () => {
    setLoading(true);
    setErro(null);
    try {
      const data = await FuelDesbloqLoteApi.listar(cdClientePadrao, cdTipoCartaoPadrao);
      // Calcula campos auxiliares para exibição
      const lotesAux: LoteTableRow[] = data.map((lote) => {
        const nrBloqueados = lote.nrQuantidadeCartao - lote.nrDesbloqueados - lote.nrCartUsuCanc;
        const ver = lote.nrQuantidadeCartao - lote.nrCartUsuCanc;
        return { ...lote, nrBloqueados, ver };
      });
      setLotes(lotesAux);
      if (lotesAux.length === 0) {
        setMensagem('Não há cartões para desbloqueio.');
      } else {
        setMensagem(null);
      }
    } catch (e: any) {
      setErro('Erro ao carregar lotes para desbloqueio.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLotes();
  }, [fetchLotes]);

  // Confirmação de desbloqueio de todos os cartões do lote
  const handleDesbloquearTodos = (lote: LoteTableRow) => {
    if (window.confirm('Confirma o desbloqueio imediato de todos os cartões deste bloqueio?')) {
      if (
        window.confirm(
          'O desbloqueio será imediato e não poderá ser desfeito. Confirma?'
        )
      ) {
        // Redireciona para a tela de sucesso, passando o id do lote e motivo (mock: 1)
        navigate(`/fuel-desbloq-lote/ok?cd_lote=${lote.id}&cd_motivo_bloqueio=1`);
      }
    }
  };

  // Visualização dos cartões do lote
  const handleVisualizacaoCartao = (lote: LoteTableRow) => {
    if (
      window.confirm(
        'Confirma a visualização de todos os cartões contidos no Lote?'
      )
    ) {
      navigate(
        `/fuel-desbloq-lote/lista?cd_lote_embosse=${lote.id}&cd_motivo_bloqueio=1`
      );
    }
  };

  return (
    <main className="wrap gm_form" id="main">
      <h1>Desbloqueio de Lote de Cartões</h1>
      {loading && <p>Carregando...</p>}
      {erro && <div className="alert alert-danger">{erro}</div>}
      {mensagem && <div className="alert alert-info">{mensagem}</div>}
      {!loading && !erro && (
        <table className="boxedBody cellpadding3 cellspacing2 gm_rel" style={{ width: '100%', marginTop: 16 }}>
          <thead>
            <tr>
              <th>Lote Cartões</th>
              <th>Qtde Cartões</th>
              <th>Usuário/Cartão Cancelado</th>
              <th>Cartões Bloqueados</th>
              <th>Cartões Desbloqueados</th>
              <th>Motivo Bloqueio</th>
              <th>Status Entrega</th>
              <th>Data Cadastro</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {lotes.length === 0 ? (
              <tr>
                <td className="LinhaBranca" colSpan={9}>
                  Nenhum registro encontrado.
                </td>
              </tr>
            ) : (
              lotes.map((lote) => {
                // Exibe apenas lotes com cartões bloqueados e "ver" > 0
                if (lote.nrBloqueados === 0 || lote.ver === 0) {
                  return null;
                }
                return (
                  <tr key={lote.id}>
                    <td align="right">
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleVisualizacaoCartao(lote);
                        }}
                        style={{ textDecoration: 'underline', color: '#007bff', cursor: 'pointer' }}
                        title="Visualizar cartões do lote"
                      >
                        {lote.id}
                      </a>
                    </td>
                    <td align="right">{lote.nrQuantidadeCartao}</td>
                    <td align="right">{lote.nrCartUsuCanc}</td>
                    <td align="right">{lote.nrBloqueados}</td>
                    <td align="right">{lote.nrDesbloqueados}</td>
                    <td align="left">Motivo Bloqueio</td>
                    <td align="center">-</td>
                    <td align="left">
                      {new Date(lote.dtCadastro).toLocaleDateString('pt-BR')}
                    </td>
                    <td align="center">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleDesbloquearTodos(lote)}
                      >
                        Desbloquear
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      )}
      {!loading && lotes.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <div
            className="alert alert-info"
            style={{ width: '100%', fontSize: 15 }}
            role="alert"
          >
            Para realizar o desbloqueio do Lote de Cartões clique em <strong>[ Desbloquear ]</strong>.<br />
            Para visualizar os usuários contidos no Lote de Cartões clique sobre <strong>[ Código ]</strong>.
          </div>
        </div>
      )}
    </main>
  );
};

export default FuelDesbloqLoteForm;