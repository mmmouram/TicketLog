import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import FuelDesbloqLoteOk from '../pages/FuelDesbloqLoteOk';

describe('FuelDesbloqLoteOk', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve exibir mensagem de processamento e depois mostrar cartões desbloqueados (total)', async () => {
    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/ok?cd_lote=1&cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteOk />
      </MemoryRouter>
    );

    expect(screen.getByText(/Processando desbloqueio/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Cartões desbloqueados com sucesso/i)).toBeInTheDocument();
    });

    expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    expect(screen.getByText('6543210987654321')).toBeInTheDocument();
    expect(screen.getByText('Cartão 1')).toBeInTheDocument();
    expect(screen.getByText('Cartão 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Voltar para Lotes/i })).toBeInTheDocument();
  });

  it('deve exibir cartões desbloqueados (parcial, via cdu)', async () => {
    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/ok?cd_lote=1&cd_motivo_bloqueio=1&cdu=1000,1001']}>
        <FuelDesbloqLoteOk />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Cartões desbloqueados com sucesso/i)).toBeInTheDocument();
    });

    expect(screen.getByText('1234567890123456')).toBeInTheDocument();
    expect(screen.getByText('Cartão 1000')).toBeInTheDocument();
    expect(screen.getByText('1234567890123457')).toBeInTheDocument();
    expect(screen.getByText('Cartão 1001')).toBeInTheDocument();
  });

  it('deve exibir mensagem se não houver cartões para desbloqueio', async () => {
    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/ok?cd_lote=1&cd_motivo_bloqueio=1&cdu=']}>
        <FuelDesbloqLoteOk />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Não havia cartões para desbloqueio/i)).toBeInTheDocument();
    });
  });

  it('deve exibir erro se não houver cd_lote', async () => {
    render(
      <MemoryRouter initialEntries={['/fuel-desbloq-lote/ok?cd_motivo_bloqueio=1']}>
        <FuelDesbloqLoteOk />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Lote não informado/i)).toBeInTheDocument();
    });
  });

  it('deve navegar para tela de lotes ao clicar em Voltar', async () => {
    const history = createMemoryHistory({
      initialEntries: ['/fuel-desbloq-lote/ok?cd_lote=1&cd_motivo_bloqueio=1'],
    });

    render(
      <Router location={history.location} navigator={history}>
        <FuelDesbloqLoteOk />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/Cartões desbloqueados com sucesso/i)).toBeInTheDocument();
    });

    const btn = screen.getByRole('button', { name: /Voltar para Lotes/i });
    fireEvent.click(btn);

    await waitFor(() => {
      expect(history.location.pathname).toBe('/fuel-desbloq-lote');
    });
  });
});