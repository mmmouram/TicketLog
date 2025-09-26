import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import FuelDesbloqLoteLista from '../pages/FuelDesbloqLoteLista';
import * as api from '../api/fuelDesbloqLoteApi';

jest.mock('../api/fuelDesbloqLoteApi');

const mockLote = {
  id: 1,
  cdCliente: 1,
  cdTipoCartao: 1,
  dtCadastro: '2024-06-01T10:00:00',
  dtFinalizacao: null,
  nrQuantidadeCartao: 2,
  nrDesbloqueados: 0,
  nrCartUsuCanc: 0,
};

describe('FuelDesbloqLoteLista', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve exibir mensagem de carregando e depois renderizar a tabela de cartões', async () => {
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockResolvedValue(mockLote);

    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteLista />
      </MemoryRouter>
    );

    expect(screen.getByText(/Carregando/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Código Lote de cartões/i)).toBeInTheDocument();
    });

    expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    expect(screen.getByText('Cartão 1')).toBeInTheDocument();
    expect(screen.getByText('Cartão 2')).toBeInTheDocument();
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    expect(screen.getByRole('button', { name: /Continuar/i })).toBeInTheDocument();
  });

  it('deve exibir mensagem se não houver cartões no lote', async () => {
    const loteSemCartoes = { ...mockLote, nrQuantidadeCartao: 0 };
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockResolvedValue(loteSemCartoes);

    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteLista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Nenhum registro encontrado/i)).toBeInTheDocument();
    });
  });

  it('deve exibir mensagem de erro se a API falhar', async () => {
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockRejectedValue(new Error('Erro API'));

    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteLista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Erro ao carregar cartões do lote/i)).toBeInTheDocument();
    });
  });

  it('deve alertar se tentar continuar sem selecionar cartões', async () => {
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockResolvedValue(mockLote);

    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteLista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    });

    window.alert = jest.fn();

    const btn = screen.getByRole('button', { name: /Continuar/i });
    fireEvent.click(btn);

    expect(window.alert).toHaveBeenCalledWith('Selecione pelo menos um usuário para o desbloqueio.');
  });

  it('deve navegar para tela de sucesso ao confirmar desbloqueio dos selecionados', async () => {
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockResolvedValue(mockLote);

    const history = createMemoryHistory({
      initialEntries: ['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1'],
    });

    render(
      <Router location={history.location} navigator={history}>
        <FuelDesbloqLoteLista />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    });

    // Seleciona o primeiro cartão
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    window.confirm = jest.fn().mockReturnValue(true);

    const btn = screen.getByRole('button', { name: /Continuar/i });
    fireEvent.click(btn);

    expect(window.confirm).toHaveBeenCalledWith('Confirma desbloqueio dos usuários selecionados?');

    await waitFor(() => {
      expect(history.location.pathname).toBe('/fuel-desbloq-lote/ok');
      expect(history.location.search).toContain('cd_lote=1');
      expect(history.location.search).toContain('cdu=1000');
    });
  });

  it('deve selecionar todos, inverter e limpar seleção', async () => {
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockResolvedValue(mockLote);

    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteLista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    });

    const checkboxes = screen.getAllByRole('checkbox');
    // Nenhum selecionado inicialmente
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();

    // Seleciona todos
    fireEvent.click(screen.getByRole('button', { name: /Seleciona todos/i }));
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).toBeChecked();

    // Inverte seleção
    fireEvent.click(screen.getByRole('button', { name: /Inverte seleção/i }));
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();

    // Seleciona todos novamente
    fireEvent.click(screen.getByRole('button', { name: /Seleciona todos/i }));
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).toBeChecked();

    // Limpa seleção
    fireEvent.click(screen.getByRole('button', { name: /Limpa seleção/i }));
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
  });

  it('deve abrir detalhe do cartão ao clicar no link', async () => {
    (api.FuelDesbloqLoteApi.buscarPorId as jest.Mock).mockResolvedValue(mockLote);

    window.open = jest.fn();

    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/lista?cd_lote_embosse=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteLista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    });

    const link = screen.getByText('1234567890123456');
    fireEvent.click(link);

    expect(window.open).toHaveBeenCalledWith(
      '/detalhe-cartao?cd_usuario_cartao=1000&nr_cartao=1234567890123456',
      '_blank',
      'height=500,width=700,status=1,scrollbars=1,resizable=1'
    );
  });
});