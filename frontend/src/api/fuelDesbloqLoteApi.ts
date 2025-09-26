import axios, { AxiosResponse } from 'axios';

// Interface que representa um lote de cartões para desbloqueio em massa
export interface FuelDesbloqLote {
  id?: number;
  cdCliente: number;
  cdTipoCartao: number;
  dtCadastro: string; // ISO string
  dtFinalizacao?: string | null; // ISO string ou null
  nrQuantidadeCartao: number;
  nrDesbloqueados: number;
  nrCartUsuCanc: number;
}

// API base URL (ajustado pelo proxy do Vite)
const API_BASE = '/api/fuel-desbloq-lotes';

export class FuelDesbloqLoteApi {
  /**
   * Lista todos os lotes de um cliente e tipo de cartão.
   * Se cdCliente e cdTipoCartao forem omitidos, retorna todos os lotes.
   */
  static async listar(
    cdCliente?: number,
    cdTipoCartao?: number
  ): Promise<FuelDesbloqLote[]> {
    const params: Record<string, any> = {};
    if (cdCliente !== undefined) params.cdCliente = cdCliente;
    if (cdTipoCartao !== undefined) params.cdTipoCartao = cdTipoCartao;
    const resp: AxiosResponse<FuelDesbloqLote[]> = await axios.get(API_BASE, { params });
    return resp.data;
  }

  /**
   * Busca um lote pelo ID.
   */
  static async buscarPorId(id: number): Promise<FuelDesbloqLote> {
    const resp: AxiosResponse<FuelDesbloqLote> = await axios.get(`${API_BASE}/${id}`);
    return resp.data;
  }

  /**
   * Cria um novo lote de cartões.
   */
  static async criar(lote: Omit<FuelDesbloqLote, 'id'>): Promise<FuelDesbloqLote> {
    const resp: AxiosResponse<FuelDesbloqLote> = await axios.post(API_BASE, lote);
    return resp.data;
  }

  /**
   * Atualiza um lote existente.
   */
  static async atualizar(id: number, lote: Omit<FuelDesbloqLote, 'id'>): Promise<FuelDesbloqLote> {
    const resp: AxiosResponse<FuelDesbloqLote> = await axios.put(`${API_BASE}/${id}`, lote);
    return resp.data;
  }

  /**
   * Remove um lote pelo ID.
   */
  static async remover(id: number): Promise<void> {
    await axios.delete(`${API_BASE}/${id}`);
  }
}

export default FuelDesbloqLoteApi;