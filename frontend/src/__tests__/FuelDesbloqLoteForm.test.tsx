import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import FuelDesbloqLoteForm from '../pages/FuelDesbloqLoteForm';
import * as api from '../api/fuelDesbloqLoteApi';

jest.mock('../api/fuelDesbloqLoteApi');

const mockLotes = [
  {
    id: 1,
    cdCliente: 1,
    cdTipoCartao: 1,
    dtCadastro: '2024-06-01T10:00:00',
    dtFinalizacao: null,
    nrQuantidadeCartao: 2,
    nrDesbloqueados: 0,
    nrCartUsuCanc: 0,
  },
  {
    id: 2,
    cdCliente: 1,
    cdTipoCartao: 1,
    dtCadastro: '2024-06-02T11:00:00',
    dtFinalizacao: null,
    nrQuantidadeCartao: 3,
    nrDesbloqueados: 1,
    nrCartUsuCanc: 0,
  },
  {
    id: 3,
    cdCliente: 1,
    cdTipoCartao: 1,
    dtCadastro: '2024-06-03T12:00:00',
    dtFinalizacao: null,
    nrQuantidadeCartao: 1,
    nrDesbloqueados: 1,
    nrCartUsuCanc: 0,
  },
];

describe('FuelDesbloqLoteForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve exibir mensagem de carregando e depois renderizar a tabela de lotes', async () => {
    (api.FuelDesbloqLoteApi.listar as jest.Mock).mockResolvedValue(mockLotes);

    render(
      <MemoryRouter>
        <FuelDesbloqLoteForm />
      </MemoryRouter>
    );

    expect(screen.getByText(/Carregando/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Desbloqueio de Lote de Cartões/i)).toBeInTheDocument();
    });

    // Só lotes com cartões bloqueados e ver > 0 aparecem
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    // Lote 3 não aparece (todos desbloqueados)
    expect(screen.queryByText('3')).not.toBeInTheDocument();

    expect(screen.getAllByRole('button', { name: /Desbloquear/i })).toHaveLength(2);
  });

  it('deve exibir mensagem se não houver lotes para desbloqueio', async () => {
    (api.FuelDesbloqLoteApi.listar as jest.Mock).mockResolvedValue([]);

    render(
      <MemoryRouter>
        <FuelDesbloqLoteForm />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Não há cartões para desbloqueio/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Nenhum registro encontrado/i)).toBeInTheDocument();
  });

  it('deve exibir mensagem de erro se a API falhar', async () => {
    (api.FuelDesbloqLoteApi.listar as jest.Mock).mockRejectedValue(new Error('Erro API'));

    render(
      <MemoryRouter>
        <FuelDesbloqLoteForm />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Erro ao carregar lotes para desbloqueio/i)).toBeInTheDocument();
    });
  });

  it('deve navegar para tela de sucesso ao confirmar desbloqueio', async () => {
    (api.FuelDesbloqLoteApi.listar as jest.Mock).mockResolvedValue(mockLotes);

    const history = createMemoryHistory({ initialEntries: ['/fuel-desbloq-lote'] });

    render(
      <Router location={history.location} navigator={history}>
        <FuelDesbloqLoteForm />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    // Simula confirmação dos dois dialogs
    window.confirm = jest.fn()
      .mockReturnValueOnce(true) // primeira confirmação
      .mockReturnValueOnce(true); // segunda confirmação

    const btns = screen.getAllByRole('button', { name: /Desbloquear/i });
    fireEvent.click(btns[0]);

    expect(window.confirm).toHaveBeenCalledTimes(2);

    await waitFor(() => {
      expect(history.location.pathname).toBe('/fuel-desbloq-lote/ok');
      expect(history.location.search).toContain('cd_lote=1');
    });
  });

  it('deve navegar para tela de lista ao confirmar visualização de cartões', async () => {
    (api.FuelDesbloqLoteApi.listar as jest.Mock).mockResolvedValue(mockLotes);

    const history = createMemoryHistory({ initialEntries: ['/fuel-desbloq-lote'] });

    render(
      <Router location={history.location} navigator={history}>
        <FuelDesbloqLoteForm />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    window.confirm = jest.fn().mockReturnValue(true);

    const link = screen.getByText('1');
    fireEvent.click(link);

    expect(window.confirm).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(history.location.pathname).toBe('/fuel-desbloq-lote/lista');
      expect(history.location.search).toContain('cd_lote_embosse=1');
    });
  });
});